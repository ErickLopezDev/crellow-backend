import { Types, Document } from 'mongoose';
import Invitation from '../../models/Invitation';
import Board from '../../models/Board';
import { IBoardMember, IBoard } from '../../models/Board'
import User, { IUser } from '../../models/User';
import { CreateInvitationSchemaType, UpdateInvitationSchemaType } from '../../schemas';

export class InvitationService {
  static async createInvitation(data: CreateInvitationSchemaType, userId: string) {
    const { boardId, invitedUserEmail } = data;
    const board = await Board.findById(boardId) as IBoard | null;
    if (!board) {
      throw new Error('Board not found');
    }
    const invitedUser = await User.findOne({ email: invitedUserEmail }) as IUser | null;
    if (!invitedUser) {
      throw new Error('User not found');
    }
    const existingInvitation = await Invitation.findOne({ boardId, invitedUserEmail, status: 'pending' });
    if (existingInvitation) {
      throw new Error('Invitation already sent');
    }
    const invitation = new Invitation({
      boardId: new Types.ObjectId(boardId),
      invitedUserEmail,
      invitedBy: new Types.ObjectId(userId),
      status: 'pending',
    });
    await invitation.save();
    return {
      id: invitation._id,
      boardId: invitation.boardId,
      invitedUserEmail: invitation.invitedUserEmail,
      invitedBy: invitation.invitedBy,
      status: invitation.status,
      createdAt: invitation.createdAt,
    };
  }

  static async updateInvitation(invitationId: string, data: UpdateInvitationSchemaType, userId: string) {
    const invitation = await Invitation.findById(invitationId);
    if (!invitation) {
      throw new Error('Invitation not found');
    }
    const user = await User.findOne({ email: invitation.invitedUserEmail }) as IUser | null;
    if (!user || user._id.toString() !== userId) {
      throw new Error('Only the invited user can update the invitation');
    }
    invitation.status = data.status;
    await invitation.save();

    if (data.status === 'accepted') {
      const board = await Board.findById(invitation.boardId) as IBoard | null;
      if (!board) {
        throw new Error('Board not found');
      }
      const isMember = board.members.some((member: IBoardMember) => 
        member.userId.toString() === user._id.toString()
      );
      if (!isMember) {
        board.members.push({ userId: user._id });
        await board.save();
      }
    }

    return {
      id: invitation._id,
      boardId: invitation.boardId,
      invitedUserEmail: invitation.invitedUserEmail,
      invitedBy: invitation.invitedBy,
      status: invitation.status,
      createdAt: invitation.createdAt,
    };
  }
}