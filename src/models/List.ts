import { Schema, model, Document } from 'mongoose';

export interface IList extends Document {
  title: string;
  boardId: Schema.Types.ObjectId;
  position: number;
  createdAt: Date;
}

export const listSchema = new Schema<IList>({
  title: { type: String, required: true },
  boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
  position: { type: Number, required: true, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default model<IList>('List', listSchema);