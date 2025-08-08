import { z } from 'zod';

export const CreateInvitationSchema = z.object({
  boardId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid boardId'),
  invitedUserEmail: z.string().email('Invalid email format'),
});

export const UpdateInvitationSchema = z.object({
  status: z.enum(['accepted', 'rejected']),
});

export type CreateInvitationSchemaType = z.infer<typeof CreateInvitationSchema>;
export type UpdateInvitationSchemaType = z.infer<typeof UpdateInvitationSchema>;