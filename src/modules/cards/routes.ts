import { Router } from 'express';
import { CardController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';
import { CreateCardSchema, UpdateCardSchema } from '../../schemas';

const router = Router();

router.post('/', verifyToken, restrictToBoard, validateRequest(CreateCardSchema), CardController.createCard);
router.patch('/:id', verifyToken, restrictToBoard, validateRequest(UpdateCardSchema), CardController.updateCard);
router.delete('/:id', verifyToken, restrictToBoard, CardController.deleteCard);

export default router;