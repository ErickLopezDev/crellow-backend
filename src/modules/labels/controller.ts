import { Request, Response } from 'express';
import { LabelService } from './service';
import { CreateLabelSchemaType, UpdateLabelSchemaType } from '../../schemas';

export class LabelController {
  static async createLabel(req: Request, res: Response) {
    try {
      const data = req.body as CreateLabelSchemaType;
      const label = await LabelService.createLabel(data);
      return res.status(201).json(label);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getLabels(req: Request, res: Response) {
    try {
      const labels = await LabelService.getLabels(req.params.boardId);
      return res.status(200).json(labels);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async updateLabel(req: Request, res: Response) {
    try {
      const data = req.body as UpdateLabelSchemaType;
      const label = await LabelService.updateLabel(req.params.id, data);
      return res.status(200).json(label);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async deleteLabel(req: Request, res: Response) {
    try {
      const result = await LabelService.deleteLabel(req.params.id);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }
}