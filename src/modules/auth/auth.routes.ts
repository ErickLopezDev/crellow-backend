import { Router } from 'express';
import { AuthController } from './auth.controller';
import { validateRequest } from '../../middlewares/validateRequest';
import { RegisterSchema, LoginSchema, RefreshTokenSchema } from '../../schemas';
import { verifyToken } from '../../middlewares/authMiddleware';

const router = Router();

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.post('/refresh-token', AuthController.refreshToken);
router.post('/logout', verifyToken, AuthController.logout);

export default router;