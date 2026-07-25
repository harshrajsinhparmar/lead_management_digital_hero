/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST } from "../route";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-guard";

vi.mock("@/lib/prisma", () => ({
  default: {
    lead: {
      findUnique: vi.fn(),
    },
    $transaction: vi.fn(),
  },
}));

vi.mock("@/lib/auth-guard", () => ({
  requireAuth: vi.fn(),
}));

describe("POST /api/leads/[id]/notes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a note and activity log entry", async () => {
    const mockUser = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLead = {
      id: "lead-1",
      name: "Alice",
      email: "alice@company.com",
      status: "NEW",
      assigneeId: null,
    };
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(mockLead as any);

    const mockNote = {
      id: "note-1",
      content: "This is a test comment note",
      leadId: "lead-1",
      authorId: "admin-1",
      author: {
        id: "admin-1",
        name: "Admin User",
        email: "admin@demo.com",
        role: "ADMIN",
      },
    };

    vi.mocked(prisma.$transaction).mockImplementationOnce(async (callback) => {
      const mockTx = {
        note: {
          create: vi.fn().mockResolvedValue(mockNote),
        },
        activityLog: {
          create: vi.fn().mockResolvedValue({ id: "act-2" }),
        },
      };
      return callback(mockTx as any);
    });

    const req = new Request("http://localhost:3000/api/leads/lead-1/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: "This is a test comment note",
      }),
    });

    const response = await POST(req, { params: { id: "lead-1" } });
    expect(response.status).toBe(201);

    const body = await response.json();
    expect(body.data).toEqual(mockNote);
  });

  it("returns 403 Forbidden if Member comments on a lead not assigned to them", async () => {
    const mockUser = { id: "member-1", email: "member@demo.com", role: "MEMBER" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLead = {
      id: "lead-1",
      name: "Alice",
      email: "alice@company.com",
      status: "NEW",
      assigneeId: "member-2", // Assigned to Member 2
    };
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(mockLead as any);

    const req = new Request("http://localhost:3000/api/leads/lead-1/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: "Member comment",
      }),
    });

    const response = await POST(req, { params: { id: "lead-1" } });
    expect(response.status).toBe(403);

    const body = await response.json();
    expect(body.error).toContain("Forbidden");
  });
});
