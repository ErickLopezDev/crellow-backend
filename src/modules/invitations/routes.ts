import { Router } from 'express';
import { InvitationController } from './controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { verifyToken } from '../../middlewares/authMiddleware';
import { restrictToBoard } from '../../middlewares/restrictedToBoard';
import { CreateInvitationSchema, UpdateInvitationSchema } from '../../schemas';

const router = Router();

router.post('/', verifyToken, restrictToBoard, InvitationController.createInvitation);
router.get('/', verifyToken, InvitationController.getMyInvitations);
router.patch('/:id', verifyToken, InvitationController.updateInvitation);
router.delete('/:id', verifyToken, InvitationController.deleteInvitation);

export default router;