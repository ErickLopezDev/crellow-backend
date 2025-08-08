import { Request, Response } from 'express';
import { InvitationService } from './service';
import { CreateInvitationSchemaType, UpdateInvitationSchemaType } from '../../schemas';

interface AuthRequest extends Request {
  user?: any;
}

export class InvitationController {
  static async createInvitation(req: AuthRequest, res: Response) {
    try {
      const data = req.body as CreateInvitationSchemaType;
      const invitation = await InvitationService.createInvitation(data, req.user.id);
      return res.status(201).json(invitation);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async updateInvitation(req: AuthRequest, res: Response) {
    try {
      const data = req.body as UpdateInvitationSchemaType;
      const invitation = await InvitationService.updateInvitation(req.params.id, data, req.user.id);
      return res.status(200).json(invitation);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}