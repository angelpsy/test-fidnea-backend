import { z } from 'zod';

export const TaskStatusSchema = z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'ARCHIVED']);

export const CreateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().max(1000).optional(),
  status: TaskStatusSchema.default('OPEN'),
});

export const UpdateTaskSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().max(1000).optional(),
  status: TaskStatusSchema.optional(),
});

export const TasksFilterSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  status: TaskStatusSchema.optional(),
  sortBy: z.enum(['title', 'status', 'createdAt', 'updatedAt']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export type TasksFilter = z.infer<typeof TasksFilterSchema>;
