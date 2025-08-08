import { z } from 'zod';

export const CreateBoardSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

export const UpdateBoardSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().optional(),
});

export type CreateBoardSchemaType = z.infer<typeof CreateBoardSchema>;
export type UpdateBoardSchemaType = z.infer<typeof UpdateBoardSchema>;