/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { PATCH } from "../route";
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

describe("PATCH /api/leads/[id]", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows Admin to update status and assignee", async () => {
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

    const mockUpdatedLead = {
      ...mockLead,
      status: "CONTACTED",
      assigneeId: "member-1",
    };

    vi.mocked(prisma.$transaction).mockImplementationOnce(async (callback) => {
      const mockTx = {
        lead: {
          update: vi.fn().mockResolvedValue(mockUpdatedLead),
        },
        activityLog: {
          create: vi.fn().mockResolvedValue({ id: "act-1" }),
        },
        user: {
          findUnique: vi.fn().mockResolvedValue({ id: "member-1", name: "Jane Member", email: "jane@demo.com" }),
        },
      };
      return callback(mockTx as any);
    });

    const req = new Request("http://localhost:3000/api/leads/lead-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: "CONTACTED",
        assigneeId: "member-1",
      }),
    });

    const response = await PATCH(req, { params: { id: "lead-1" } });
    expect(response.status).toBe(200);

    const body = await response.json();
    expect(body.data.status).toBe("CONTACTED");
    expect(body.data.assigneeId).toBe("member-1");
  });

  it("returns 403 Forbidden if a Member tries to reassign the lead", async () => {
    const mockUser = { id: "member-1", email: "member@demo.com", role: "MEMBER" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLead = {
      id: "lead-1",
      name: "Alice",
      email: "alice@company.com",
      status: "NEW",
      assigneeId: "member-1",
    };
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(mockLead as any);

    const req = new Request("http://localhost:3000/api/leads/lead-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        assigneeId: "member-2",
      }),
    });

    const response = await PATCH(req, { params: { id: "lead-1" } });
    expect(response.status).toBe(403);

    const body = await response.json();
    expect(body.error).toContain("Forbidden");
  });
});
