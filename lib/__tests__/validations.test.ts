import { describe, it, expect } from "vitest";
import {
  loginSchema,
  createLeadSchema,
  updateLeadStatusSchema,
  createNoteSchema,
  createUserSchema,
} from "../validations";

describe("Validation Schemas", () => {
  describe("loginSchema", () => {
    it("validates correct email and password", () => {
      const result = loginSchema.safeParse({
        email: "admin@demo.com",
        password: "password123",
      });
      expect(result.success).toBe(true);
    });

    it("rejects invalid email format", () => {
      const result = loginSchema.safeParse({
        email: "not-an-email",
        password: "password123",
      });
      expect(result.success).toBe(false);
    });

    it("rejects short password (< 6 chars)", () => {
      const result = loginSchema.safeParse({
        email: "user@demo.com",
        password: "123",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("createLeadSchema", () => {
    it("validates full valid lead input", () => {
      const result = createLeadSchema.safeParse({
        name: "John Smith",
        email: "john@acme.com",
        phone: "+15551234567",
        company: "Acme Inc",
        message: "Interested in your product",
      });
      expect(result.success).toBe(true);
    });

    it("validates minimal lead input (name + email only)", () => {
      const result = createLeadSchema.safeParse({
        name: "Jane Smith",
        email: "jane@company.com",
      });
      expect(result.success).toBe(true);
    });

    it("rejects missing name or short name (< 2 chars)", () => {
      const result = createLeadSchema.safeParse({
        name: "J",
        email: "jane@company.com",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("updateLeadStatusSchema", () => {
    it("accepts valid LeadStatus values", () => {
      const validStatuses = [
        "NEW",
        "CONTACTED",
        "QUALIFIED",
        "PROPOSAL",
        "NEGOTIATION",
        "WON",
        "LOST",
      ];

      validStatuses.forEach((status) => {
        const result = updateLeadStatusSchema.safeParse({ status });
        expect(result.success).toBe(true);
      });
    });

    it("rejects invalid status strings", () => {
      const result = updateLeadStatusSchema.safeParse({ status: "INVALID_STATUS" });
      expect(result.success).toBe(false);
    });
  });

  describe("createNoteSchema", () => {
    it("validates note content", () => {
      const result = createNoteSchema.safeParse({ content: "Followed up via call" });
      expect(result.success).toBe(true);
    });

    it("rejects empty note content", () => {
      const result = createNoteSchema.safeParse({ content: "" });
      expect(result.success).toBe(false);
    });
  });

  describe("createUserSchema", () => {
    it("validates user creation payload", () => {
      const result = createUserSchema.safeParse({
        name: "Sales Member",
        email: "member@demo.com",
        password: "password123",
        role: "MEMBER",
      });
      expect(result.success).toBe(true);
    });

    it("rejects invalid user role", () => {
      const result = createUserSchema.safeParse({
        name: "Super Admin",
        email: "super@demo.com",
        password: "password123",
        role: "SUPER_ADMIN",
      });
      expect(result.success).toBe(false);
    });
  });
});
