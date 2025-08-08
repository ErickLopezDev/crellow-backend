import { Schema, model, Document } from 'mongoose';

interface ILabel extends Document {
  name: string;
  color: string;
  boardId: Schema.Types.ObjectId;
  createdAt: Date;
}

const labelSchema = new Schema<ILabel>({
  name: { type: String, required: true },
  color: { type: String, required: true, match: [/^#([0-9A-F]{6})$/i, 'Invalid hex color code'] },
  boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
  createdAt: { type: Date, default: Date.now },
});

export default model<ILabel>('Label', labelSchema);