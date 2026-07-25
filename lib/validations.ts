import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const leadStatusEnum = z.enum([
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
]);

export const createLeadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name cannot exceed 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().max(30, "Phone number cannot exceed 30 characters").optional().or(z.literal("")),
  company: z.string().max(100, "Company name cannot exceed 100 characters").optional().or(z.literal("")),
  message: z.string().max(1000, "Message cannot exceed 1000 characters").optional().or(z.literal("")),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;

export const updateLeadStatusSchema = z.object({
  status: leadStatusEnum,
});

export type UpdateLeadStatusInput = z.infer<typeof updateLeadStatusSchema>;

export const assignLeadSchema = z.object({
  assigneeId: z.string().nullable(),
});

export type AssignLeadInput = z.infer<typeof assignLeadSchema>;

export const createNoteSchema = z.object({
  content: z.string().min(1, "Note cannot be empty").max(2000, "Note cannot exceed 2000 characters"),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;

export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

