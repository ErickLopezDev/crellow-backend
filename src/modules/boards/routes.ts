import { Router } from 'express';
import { BoardController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';
import { CreateBoardSchema, UpdateBoardSchema } from '../../schemas';

const router = Router();

router.post('/', verifyToken, BoardController.createBoard);
router.get('/', verifyToken, BoardController.getUserBoards);
router.get('/:id', verifyToken, restrictToBoard, BoardController.getBoard);
router.patch('/:id', verifyToken, restrictToBoard, BoardController.updateBoard);
router.delete('/:id', verifyToken, restrictToBoard, BoardController.deleteBoard);
router.get('/:id/full', verifyToken, restrictToBoard, BoardController.getFullBoard);

router.patch('/:id/list-order', verifyToken, restrictToBoard, BoardController.updateListOrder);
router.patch('/:id/card-order', verifyToken, restrictToBoard, BoardController.updateCardOrder);

export default router;