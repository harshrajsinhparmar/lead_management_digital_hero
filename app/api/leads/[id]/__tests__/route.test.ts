/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET } from "../route";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-guard";

vi.mock("@/lib/prisma", () => ({
  default: {
    lead: {
      findUnique: vi.fn(),
    },
  },
}));

vi.mock("@/lib/auth-guard", () => ({
  requireAuth: vi.fn(),
}));

describe("GET /api/leads/[id]", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 404 if lead is not found", async () => {
    const mockUser = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(null);

    const req = new Request("http://localhost:3000/api/leads/lead-not-exist");
    const response = await GET(req, { params: { id: "lead-not-exist" } });

    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error).toBe("Lead not found");
  });

  it("allows Member to view lead if assigned to them", async () => {
    const mockUser = { id: "member-1", email: "member@demo.com", role: "MEMBER" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLead = {
      id: "lead-1",
      name: "Bob",
      email: "bob@demo.com",
      status: "CONTACTED",
      assigneeId: "member-1",
      notes: [],
      activities: [],
    };
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(mockLead as any);

    const req = new Request("http://localhost:3000/api/leads/lead-1");
    const response = await GET(req, { params: { id: "lead-1" } });

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data).toEqual(mockLead);
  });

  it("returns 403 Forbidden if Member tries to view an unassigned lead or lead assigned to someone else", async () => {
    const mockUser = { id: "member-1", email: "member@demo.com", role: "MEMBER" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLead = {
      id: "lead-2",
      name: "Alice",
      email: "alice@demo.com",
      status: "NEW",
      assigneeId: "member-2",
    };
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(mockLead as any);

    const req = new Request("http://localhost:3000/api/leads/lead-2");
    const response = await GET(req, { params: { id: "lead-2" } });

    expect(response.status).toBe(403);
    const body = await response.json();
    expect(body.error).toContain("Forbidden");
  });

  it("allows Admin to view any lead, regardless of assignee", async () => {
    const mockUser = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLead = {
      id: "lead-2",
      name: "Alice",
      email: "alice@demo.com",
      status: "NEW",
      assigneeId: "member-2",
      notes: [],
      activities: [],
    };
    vi.mocked(prisma.lead.findUnique).mockResolvedValueOnce(mockLead as any);

    const req = new Request("http://localhost:3000/api/leads/lead-2");
    const response = await GET(req, { params: { id: "lead-2" } });

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data).toEqual(mockLead);
  });
});
