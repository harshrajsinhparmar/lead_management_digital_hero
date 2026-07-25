import { describe, it, expect, vi, beforeEach } from "vitest";
import { requireAuth, requireAdmin } from "../auth-guard";

const mockFindUnique = vi.hoisted(() => vi.fn());
const mockAuth = vi.hoisted(() => vi.fn());

vi.mock("@/auth", () => ({
  auth: mockAuth,
}));

vi.mock("@/lib/prisma", () => ({
  default: {
    user: {
      findUnique: mockFindUnique,
    },
  },
}));

describe("Auth Guard Helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("requireAuth", () => {
    it("returns DB-resolved user when authenticated and user exists in DB", async () => {
      const sessionUser = { id: "stale-jwt-id", email: "member@demo.com", role: "MEMBER" as const };
      mockAuth.mockResolvedValueOnce({
        user: sessionUser,
        expires: "2099-01-01",
      });

      const dbUser = { id: "fresh-db-id", name: "Member", email: "member@demo.com", role: "MEMBER" as const };
      mockFindUnique.mockResolvedValueOnce(dbUser);

      const user = await requireAuth();
      expect(user).toEqual(dbUser);
      expect(mockFindUnique).toHaveBeenCalledWith({
        where: { email: "member@demo.com" },
        select: { id: true, name: true, email: true, role: true },
      });
    });

    it("throws Unauthorized when session has no user", async () => {
      mockAuth.mockResolvedValueOnce(null);

      await expect(requireAuth()).rejects.toThrow("Unauthorized");
    });

    it("throws Unauthorized when session has no email", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: "user-1", role: "MEMBER" },
        expires: "2099-01-01",
      });

      await expect(requireAuth()).rejects.toThrow("Unauthorized");
    });

    it("throws Unauthorized when user is deleted from DB", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: "deleted-user-id", email: "deleted@demo.com", role: "MEMBER" },
        expires: "2099-01-01",
      });

      mockFindUnique.mockResolvedValueOnce(null);

      await expect(requireAuth()).rejects.toThrow("Unauthorized");
    });
  });

  describe("requireAdmin", () => {
    it("returns DB-resolved user when user is ADMIN", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: "stale-admin-id", email: "admin@demo.com", role: "ADMIN" },
        expires: "2099-01-01",
      });

      const dbAdmin = { id: "fresh-admin-db-id", name: "Admin", email: "admin@demo.com", role: "ADMIN" as const };
      mockFindUnique.mockResolvedValueOnce(dbAdmin);

      const user = await requireAdmin();
      expect(user).toEqual(dbAdmin);
    });

    it("throws Forbidden when user is MEMBER", async () => {
      mockAuth.mockResolvedValueOnce({
        user: { id: "member-1", email: "member@demo.com", role: "MEMBER" },
        expires: "2099-01-01",
      });

      mockFindUnique.mockResolvedValueOnce({ id: "member-1", name: null, email: "member@demo.com", role: "MEMBER" });

      await expect(requireAdmin()).rejects.toThrow("Forbidden: Admin access required");
    });

    it("throws Unauthorized when user is unauthenticated", async () => {
      mockAuth.mockResolvedValueOnce(null);

      await expect(requireAdmin()).rejects.toThrow("Unauthorized");
    });
  });
});
