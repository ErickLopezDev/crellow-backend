import { Router } from 'express';
import { LabelController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';
import { CreateLabelSchema, UpdateLabelSchema } from '../../schemas';

const router = Router();

router.post('/', verifyToken, restrictToBoard, validateRequest(CreateLabelSchema), LabelController.createLabel);
router.get('/:boardId', verifyToken, restrictToBoard, LabelController.getLabels);
router.patch('/:id', verifyToken, restrictToBoard, validateRequest(UpdateLabelSchema), LabelController.updateLabel);
router.delete('/:id', verifyToken, restrictToBoard, LabelController.deleteLabel);

export default router;