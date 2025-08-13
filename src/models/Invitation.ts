// Updated model: invitation.model.ts
import { Types, Schema, model, Document } from 'mongoose';

interface IInvitation extends Document {
  boardId: Types.ObjectId;
  invitedUserId: Types.ObjectId;
  invitedBy: Types.ObjectId;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

const invitationSchema = new Schema<IInvitation>({
  boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
  invitedUserId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  invitedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default model<IInvitation>('Invitation', invitationSchema);