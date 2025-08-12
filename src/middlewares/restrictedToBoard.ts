import { Request, Response, NextFunction } from 'express';
import Board from '../models/Board';

interface AuthRequest extends Request {
  user?: any;
  board?: any;
}

export const restrictToBoard = async (req: AuthRequest, res: Response, next: NextFunction) => {
  console.log('ESTAMOS EN RESTRICT *********')
  const boardId = req.params.boardId || req.query.boardId || req.body.boardId ;
  if (!boardId) {
      console.log('UNDIFAIN=========', req)
  }
  console.log('======= RESTRICT TO BOARD =====', boardId)
  try {
    const board = await Board.findById(boardId);
    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }
    const isMember = board.members.some(
      (member: any) => member.userId.toString() === req.user.id || board.owner.toString() === req.user.id
    );
    if (!isMember) {
      return res.status(403).json({ message: 'Access denied to this board' });
    }
    req.board = board;
    next();
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};