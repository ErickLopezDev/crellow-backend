import { Schema, model, Document } from 'mongoose';

interface ICard extends Document {
  title: string;
  description?: string;
  listId: Schema.Types.ObjectId;
  members: Schema.Types.ObjectId[];
  labelIds: Schema.Types.ObjectId[];
  dueDate?: Date;
  position: number;
  createdAt: Date;
}

const cardSchema = new Schema<ICard>({
  title: { type: String, required: true },
  description: { type: String },
  listId: { type: Schema.Types.ObjectId, ref: 'List', required: true },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  labelIds: [{ type: Schema.Types.ObjectId, ref: 'Label' }],
  dueDate: { type: Date },
  position: { type: Number, required: true, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default model<ICard>('Card', cardSchema);