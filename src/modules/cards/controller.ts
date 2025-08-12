import { Request, Response } from 'express';
import { CardService } from './service';
import { CreateCardSchemaType, UpdateCardSchemaType } from '../../schemas';

export class CardController {
  static async createCard(req: Request, res: Response) {
    try {
      const data = req.body as CreateCardSchemaType;
      const card = await CardService.createCard(data);
      return res.status(201).json(card);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async updateCard(req: Request, res: Response) {
    console.log('UPDATECARDD ====== ' , req.params.id)
    try {
      const data = req.body as UpdateCardSchemaType;
      const card = await CardService.updateCard(req.params.id, data);
      return res.status(200).json(card);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async deleteCard(req: Request, res: Response) {
    try {
      const result = await CardService.deleteCard(req.params.id);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }
}