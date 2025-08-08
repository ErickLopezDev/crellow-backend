import { Router } from 'express';
import { InvitationController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';
import { CreateInvitationSchema, UpdateInvitationSchema } from '../../schemas';

const router = Router();

router.post('/', verifyToken, restrictToBoard, validateRequest(CreateInvitationSchema), InvitationController.createInvitation);
router.patch('/:id', verifyToken, validateRequest(UpdateInvitationSchema), InvitationController.updateInvitation);

export default router;