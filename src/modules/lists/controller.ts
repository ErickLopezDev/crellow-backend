import { Request, Response } from 'express';
import { ListService } from './service';
import { CreateListSchemaType, UpdateListSchemaType } from '../../schemas';

export class ListController {
  static async createList(req: Request, res: Response) {
    try {
      const data = req.body as CreateListSchemaType;
      const list = await ListService.createList(data);
      return res.status(201).json(list);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async updateList(req: Request, res: Response) {
    console.log('CONTROLLER: updateList -> ', req)
    try {
      const data = req.body as UpdateListSchemaType;
      const list = await ListService.updateList(req.params.id, data);
      return res.status(200).json(list);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async deleteList(req: Request, res: Response) {
    try {
      const result = await ListService.deleteList(req.params.id);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }
}