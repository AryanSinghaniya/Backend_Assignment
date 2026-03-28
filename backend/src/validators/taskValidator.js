import { z } from "zod";

const uuidParam = z.object({
  id: z.string().uuid("Task id must be a valid UUID")
});

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().trim().min(3, "Title must be at least 3 characters"),
    description: z.string().trim().max(500).optional()
  })
});

export const updateTaskSchema = z.object({
  params: uuidParam,
  body: z
    .object({
      title: z.string().trim().min(3).optional(),
      description: z.string().trim().max(500).nullable().optional(),
      completed: z.boolean().optional()
    })
    .refine((body) => Object.keys(body).length > 0, {
      message: "Provide at least one field to update"
    })
});

export const taskIdParamSchema = z.object({
  params: uuidParam
});
