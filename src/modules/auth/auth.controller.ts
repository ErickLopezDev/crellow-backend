import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterSchemaType, LoginSchemaType, RefreshTokenSchemaType } from '../../schemas';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const data = req.body as RegisterSchemaType;
      const user = await AuthService.register(data);
      return res.status(201).json(user);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const data = req.body as LoginSchemaType;
      const tokens = await AuthService.login(data);
      return res.status(200).json(tokens);
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }

  static async refreshToken(req: Request, res: Response) {
    try {
      const data = req.body as RefreshTokenSchemaType;
      const tokens = await AuthService.refreshToken(data);
      return res.status(200).json(tokens);
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }

  static async logout(req: Request, res: Response) {
    try {
      const data = req.body as RefreshTokenSchemaType;
      const result = await AuthService.logout(data);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}