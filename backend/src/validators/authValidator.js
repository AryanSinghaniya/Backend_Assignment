import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Valid email is required").transform((v) => v.toLowerCase()),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must include one uppercase letter")
      .regex(/[a-z]/, "Password must include one lowercase letter")
      .regex(/[0-9]/, "Password must include one number"),
    adminCode: z.string().optional()
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Valid email is required").transform((v) => v.toLowerCase()),
    password: z.string().min(1, "Password is required")
  })
});
