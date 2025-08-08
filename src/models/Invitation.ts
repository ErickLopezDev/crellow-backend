import { Schema, model, Document } from 'mongoose';

interface IInvitation extends Document {
  boardId: Schema.Types.ObjectId;
  invitedUserEmail: string;
  invitedBy: Schema.Types.ObjectId;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

const invitationSchema = new Schema<IInvitation>({
  boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
  invitedUserEmail: { type: String, required: true, match: [/.+\@.+\..+/, 'Please fill a valid email address'] },
  invitedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default model<IInvitation>('Invitation', invitationSchema);