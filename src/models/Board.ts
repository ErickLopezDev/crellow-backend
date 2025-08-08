import { Schema, model, Document, Types } from 'mongoose';

export interface IBoardMember {
  userId: Types.ObjectId;
}

export interface IBoard extends Document {
  _id: Types.ObjectId;
  title: string;
  description?: string;
  owner: Types.ObjectId;
  members: IBoardMember[];
  createdAt: Date;
}

const boardMemberSchema = new Schema<IBoardMember>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
});

const boardSchema = new Schema<IBoard>({
  title: { type: String, required: true },
  description: { type: String },
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  members: [boardMemberSchema],
  createdAt: { type: Date, default: Date.now },
});

export default model<IBoard>('Board', boardSchema);