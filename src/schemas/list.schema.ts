import { z } from 'zod';

export const CreateListSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  boardId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid boardId'),
  position: z.number().optional(),
});

export const UpdateListSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  position: z.number().optional(),
});

export type CreateListSchemaType = z.infer<typeof CreateListSchema>;
export type UpdateListSchemaType = z.infer<typeof UpdateListSchema>;