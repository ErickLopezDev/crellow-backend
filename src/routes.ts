import { Router } from 'express';
import authRoutes from './modules/auth/auth.routes';
import boardRoutes from './modules/boards/routes';
import listRoutes from './modules/lists/routes';
import cardRoutes from './modules/cards/routes';
import labelRoutes from './modules/labels/routes';
import invitationRoutes from './modules/invitations/routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/boards', boardRoutes);
router.use('/lists', listRoutes);
router.use('/cards', cardRoutes);
router.use('/labels', labelRoutes);
router.use('/invitations', invitationRoutes);

export default router;