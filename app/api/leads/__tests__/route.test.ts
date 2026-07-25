/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET } from "../route";
import prisma from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-guard";

vi.mock("@/lib/prisma", () => ({
  default: {
    lead: {
      count: vi.fn(),
      findMany: vi.fn(),
    },
  },
}));

vi.mock("@/lib/auth-guard", () => ({
  requireAuth: vi.fn(),
}));

describe("GET /api/leads", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 Unauthorized when not authenticated", async () => {
    vi.mocked(requireAuth).mockRejectedValueOnce(new Error("Unauthorized"));

    const req = new Request("http://localhost:3000/api/leads");
    const response = await GET(req);

    expect(response.status).toBe(401);
    const body = await response.json();
    expect(body.error).toBe("Unauthorized");
  });

  it("allows Admin to view all leads with pagination", async () => {
    const mockUser = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLeads = [
      { id: "lead-1", name: "Alice", email: "alice@demo.com", status: "NEW", assigneeId: null },
      { id: "lead-2", name: "Bob", email: "bob@demo.com", status: "CONTACTED", assigneeId: "member-1" },
    ];

    vi.mocked(prisma.lead.count).mockResolvedValueOnce(2);
    vi.mocked(prisma.lead.findMany).mockResolvedValueOnce(mockLeads as any);

    const req = new Request("http://localhost:3000/api/leads?page=1&limit=10");
    const response = await GET(req);

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data).toEqual(mockLeads);
    expect(body.pagination).toEqual({
      total: 2,
      page: 1,
      limit: 10,
      totalPages: 1,
    });

    expect(prisma.lead.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {},
        skip: 0,
        take: 10,
      })
    );
  });

  it("forces Member to only view their assigned leads", async () => {
    const mockUser = { id: "member-1", email: "member@demo.com", role: "MEMBER" as const };
    vi.mocked(requireAuth).mockResolvedValueOnce(mockUser);

    const mockLeads = [
      { id: "lead-2", name: "Bob", email: "bob@demo.com", status: "CONTACTED", assigneeId: "member-1" },
    ];

    vi.mocked(prisma.lead.count).mockResolvedValueOnce(1);
    vi.mocked(prisma.lead.findMany).mockResolvedValueOnce(mockLeads as any);

    const req = new Request("http://localhost:3000/api/leads");
    const response = await GET(req);

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data).toEqual(mockLeads);

    expect(prisma.lead.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { assigneeId: "member-1" },
      })
    );
  });
});
