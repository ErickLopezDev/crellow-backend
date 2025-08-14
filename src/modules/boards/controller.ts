import { Request, Response } from 'express';
import { BoardService } from './service';
import { CreateBoardSchemaType, UpdateBoardSchemaType } from '../../schemas';

interface AuthRequest extends Request {
  user?: any;
}

export class BoardController {
  static async createBoard(req: AuthRequest, res: Response) {
    try {
      const data = req.body as CreateBoardSchemaType;
      const board = await BoardService.createBoard(data, req.user.id);
      return res.status(201).json(board);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });


    }
  }
  static async getUserBoards(req: AuthRequest, res: Response) {
    try {
      const boards = await BoardService.getUserBoards(req.user.id);
      return res.status(200).json(boards);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getBoard(req: Request, res: Response) {
    try {
      const board = await BoardService.getBoard(req.params.id);
      return res.status(200).json(board);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }

  static async updateBoard(req: Request, res: Response) {
    try {
      const data = req.body as UpdateBoardSchemaType;
      const board = await BoardService.updateBoard(req.params.id, data);
      return res.status(200).json(board);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async deleteBoard(req: Request, res: Response) {
    try {
      const result = await BoardService.deleteBoard(req.params.id);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }
  static async getFullBoard(req: Request, res: Response) {
    try {
      const board = await BoardService.getFullBoard(req.params.id);
      return res.status(200).json(board);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }
  static async updateListOrder(req: Request, res: Response){
    try{
      const { orders } = req.body;
      await BoardService.updateListOrder(req.params.id, orders);
      return res.status(200).json({message: 'list position udpated succesfully'});
    }catch(error: any){
      return res.status(400)
    }
  }
  static async updateCardOrder(req: Request, res: Response) {
    try {
      const { orders } = req.body;
      await BoardService.updateCardOrder(req.params.id, orders);
      return res.status(200).json({ message: 'Card positions updated successfully' });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}