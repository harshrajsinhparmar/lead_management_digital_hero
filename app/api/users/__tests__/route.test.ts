/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET, POST, DELETE } from "../route";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import bcrypt from "bcryptjs";

vi.mock("@/lib/prisma", () => ({
  default: {
    user: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

vi.mock("@/lib/auth-guard", () => ({
  requireAdmin: vi.fn(),
}));

vi.mock("bcryptjs", () => ({
  default: {
    hash: vi.fn().mockResolvedValue("hashed_password_abc"),
  },
}));

describe("API User Management Endpoints", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET /api/users", () => {
    it("returns list of users for Admins", async () => {
      const mockAdmin = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
      vi.mocked(requireAdmin).mockResolvedValueOnce(mockAdmin);

      const mockUsers = [
        { id: "admin-1", name: "Admin", email: "admin@demo.com", role: "ADMIN" },
        { id: "member-1", name: "Member", email: "member@demo.com", role: "MEMBER" },
      ];
      vi.mocked(prisma.user.findMany).mockResolvedValueOnce(mockUsers as any);

      const response = await GET();
      expect(response.status).toBe(200);

      const body = await response.json();
      expect(body.data).toEqual(mockUsers);
    });

    it("returns 403 Forbidden for non-Admins", async () => {
      vi.mocked(requireAdmin).mockRejectedValueOnce(new Error("Forbidden"));

      const response = await GET();
      expect(response.status).toBe(403);
    });
  });

  describe("POST /api/users", () => {
    it("creates a new user and hashes password", async () => {
      const mockAdmin = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
      vi.mocked(requireAdmin).mockResolvedValueOnce(mockAdmin);
      vi.mocked(prisma.user.findUnique).mockResolvedValueOnce(null);

      const createdUser = {
        id: "new-user-1",
        name: "Jane Representative",
        email: "jane@company.com",
        role: "MEMBER",
        createdAt: new Date(),
      };
      vi.mocked(prisma.user.create).mockResolvedValueOnce(createdUser as any);

      const req = new Request("http://localhost:3000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Jane Representative",
          email: "jane@company.com",
          password: "password123",
          role: "MEMBER",
        }),
      });

      const response = await POST(req);
      expect(response.status).toBe(201);

      const body = await response.json();
      expect(body.data.id).toBe("new-user-1");
      expect(bcrypt.hash).toHaveBeenCalledWith("password123", 10);
    });
  });

  describe("DELETE /api/users", () => {
    it("deletes user if not self", async () => {
      const mockAdmin = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
      vi.mocked(requireAdmin).mockResolvedValueOnce(mockAdmin);

      const req = new Request("http://localhost:3000/api/users?id=member-1");
      const response = await DELETE(req);

      expect(response.status).toBe(200);
      expect(prisma.user.delete).toHaveBeenCalledWith({
        where: { id: "member-1" },
      });
    });

    it("returns 400 if admin tries to delete self", async () => {
      const mockAdmin = { id: "admin-1", email: "admin@demo.com", role: "ADMIN" as const };
      vi.mocked(requireAdmin).mockResolvedValueOnce(mockAdmin);

      const req = new Request("http://localhost:3000/api/users?id=admin-1");
      const response = await DELETE(req);

      expect(response.status).toBe(400);
      const body = await response.json();
      expect(body.error).toContain("cannot delete yourself");
    });
  });
});
