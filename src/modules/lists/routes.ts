import { Router } from 'express';
import { ListController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { CreateListSchema, UpdateListSchema } from '../../schemas';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';

const router = Router();

router.post('/', verifyToken, restrictToBoard, ListController.createList);
router.patch('/:id', verifyToken, restrictToBoard, ListController.updateList);
router.delete('/:id', verifyToken, restrictToBoard, ListController.deleteList);

export default router;