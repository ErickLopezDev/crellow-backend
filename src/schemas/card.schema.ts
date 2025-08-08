import { z } from 'zod';

export const CreateCardSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  listId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid listId'),
  members: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid memberId')).optional(),
  labelIds: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid labelId')).optional(),
  dueDate: z.string().optional(),
  position: z.number().optional(),
});

export const UpdateCardSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().optional(),
  listId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid listId').optional(),
  members: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid memberId')).optional(),
  labelIds: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid labelId')).optional(),
  dueDate: z.string().optional(),
  position: z.number().optional(),
});

export type CreateCardSchemaType = z.infer<typeof CreateCardSchema>;
export type UpdateCardSchemaType = z.infer<typeof UpdateCardSchema>;