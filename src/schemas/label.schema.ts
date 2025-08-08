import { z } from 'zod';

export const CreateLabelSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  color: z.string().regex(/^#([0-9A-F]{6})$/i, 'Invalid hex color code'),
  boardId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid boardId'),
});

export const UpdateLabelSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  color: z.string().regex(/^#([0-9A-F]{6})$/i, 'Invalid hex color code').optional(),
});

export type CreateLabelSchemaType = z.infer<typeof CreateLabelSchema>;
export type UpdateLabelSchemaType = z.infer<typeof UpdateLabelSchema>;