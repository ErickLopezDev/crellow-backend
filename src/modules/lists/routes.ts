import { Router } from 'express';
import { ListController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';
import { CreateListSchema, UpdateListSchema } from '../../schemas';

const router = Router();

router.post('/', verifyToken, restrictToBoard, validateRequest(CreateListSchema), ListController.createList);
router.patch('/:id', verifyToken, restrictToBoard, validateRequest(UpdateListSchema), ListController.updateList);
router.delete('/:id', verifyToken, restrictToBoard, ListController.deleteList);

export default router;