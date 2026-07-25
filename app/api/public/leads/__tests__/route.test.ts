/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST } from "../route";
import prisma from "@/lib/prisma";

vi.mock("@/lib/prisma", () => ({
  default: {
    $transaction: vi.fn(),
  },
}));

describe("POST /api/public/leads", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a lead and activity log when valid payload is submitted", async () => {
    const mockLead = {
      id: "lead-123",
      name: "Alice Johnson",
      email: "alice@company.com",
      phone: "+15550001111",
      company: "Innovate LLC",
      message: "Looking for sales software",
      status: "NEW",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(prisma.$transaction).mockImplementationOnce(async (callback) => {
      const mockTx = {
        lead: {
          create: vi.fn().mockResolvedValue(mockLead),
        },
        activityLog: {
          create: vi.fn().mockResolvedValue({ id: "act-1", action: "CREATED" }),
        },
      };
      return callback(mockTx as any);
    });

    const req = new Request("http://localhost:3000/api/public/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Alice Johnson",
        email: "alice@company.com",
        phone: "+15550001111",
        company: "Innovate LLC",
        message: "Looking for sales software",
      }),
    });

    const response = await POST(req);
    expect(response.status).toBe(201);

    const body = await response.json();
    expect(body.data).toEqual({
      ...mockLead,
      createdAt: mockLead.createdAt.toISOString(),
      updatedAt: mockLead.updatedAt.toISOString(),
    });
  });

  it("returns 400 when name or email is invalid", async () => {
    const req = new Request("http://localhost:3000/api/public/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "",
        email: "invalid-email",
      }),
    });

    const response = await POST(req);
    expect(response.status).toBe(400);

    const body = await response.json();
    expect(body.error).toBe("Invalid input");
  });
});
