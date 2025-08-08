import Label from '../../models/Label';
import { CreateLabelSchemaType, UpdateLabelSchemaType } from '../../schemas';

export class LabelService {
  static async createLabel(data: CreateLabelSchemaType) {
    const { name, color, boardId } = data;
    const label = new Label({
      name,
      color,
      boardId,
    });
    await label.save();
    return {
      id: label._id,
      name: label.name,
      color: label.color,
      boardId: label.boardId,
      createdAt: label.createdAt,
    };
  }

  static async getLabels(boardId: string) {
    const labels = await Label.find({ boardId });
    return labels.map(label => ({
      id: label._id,
      name: label.name,
      color: label.color,
      boardId: label.boardId,
      createdAt: label.createdAt,
    }));
  }

  static async updateLabel(labelId: string, data: UpdateLabelSchemaType) {
    const label = await Label.findById(labelId);
    if (!label) {
      throw new Error('Label not found');
    }
    if (data.name) label.name = data.name;
    if (data.color) label.color = data.color;
    await label.save();
    return {
      id: label._id,
      name: label.name,
      color: label.color,
      boardId: label.boardId,
      createdAt: label.createdAt,
    };
  }

  static async deleteLabel(labelId: string) {
    const label = await Label.findByIdAndDelete(labelId);
    if (!label) {
      throw new Error('Label not found');
    }
    return { message: 'Label eliminado' };
  }
}