// Updated service: invitation.service.ts
import { Types } from 'mongoose';
import Invitation from '../../models/Invitation';
import Board from '../../models/Board';
import { IBoardMember, IBoard } from '../../models/Board';
import User, { IUser } from '../../models/User';
import { CreateInvitationSchemaType, UpdateInvitationSchemaType } from '../../schemas';

export class InvitationService {
  static async createInvitation(data: CreateInvitationSchemaType, userId: string) {
    const { boardId, invitedUserEmail } = data;
    const board = await Board.findById(boardId) as IBoard | null;
    if (!board) {
      throw new Error('Board not found');
    }
    const invitedUser = await User.findOne({ email: invitedUserEmail }).select('_id email username') as IUser | null;
    if (!invitedUser) {
      throw new Error('User not found');
    }
    const existingInvitation = await Invitation.findOne({ boardId, invitedUserId: invitedUser._id, status: 'pending' });
    if (existingInvitation) {
      throw new Error('Invitation already sent');
    }
    const invitation = new Invitation({
      boardId: new Types.ObjectId(boardId),
      invitedUserId: invitedUser._id,
      invitedBy: new Types.ObjectId(userId),
      status: 'pending',
    });
    await invitation.save();

    // Populate for response
    const populatedInvitation = await Invitation.findById(invitation._id)
      .populate('boardId', 'title')
      .populate('invitedBy', 'username')
      .populate('invitedUserId', 'email username');

    if (!populatedInvitation) {
      throw new Error('Failed to populate invitation');
    }

    return {
      id: populatedInvitation._id,
      boardId: populatedInvitation.boardId._id,
      boardTitle: (populatedInvitation.boardId as any).title,
      invitedUserEmail: (populatedInvitation.invitedUserId as any).email,
      invitedBy: populatedInvitation.invitedBy._id,
      invitedByUsername: (populatedInvitation.invitedBy as any).username,
      status: populatedInvitation.status,
      createdAt: populatedInvitation.createdAt,
    };
  }

  static async getMyInvitations(userId: string) {
    const invitations = await Invitation.find({ invitedUserId: userId, status: 'pending' })
      .populate('boardId', 'title')
      .populate('invitedBy', 'username')
      .select('-__v -invitedUserId');

    return invitations.map(inv => ({
      id: inv._id,
      boardId: (inv.boardId as any)._id,
      boardTitle: (inv.boardId as any).title,
      invitedBy: (inv.invitedBy as any)._id,
      invitedByUsername: (inv.invitedBy as any).username,
      status: inv.status,
      createdAt: inv.createdAt,
    }));
  }

  static async updateInvitation(invitationId: string, data: UpdateInvitationSchemaType, userId: string) {
    const invitation = await Invitation.findById(invitationId);
    if (!invitation) {
      throw new Error('Invitation not found');
    }
    if (invitation.invitedUserId.toString() !== userId) {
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
        member.userId.toString() === userId
      );
      if (!isMember) {
        board.members.push({ userId: new Types.ObjectId(userId) });
        await board.save();
      }
    }

    // Populate for response
    const populatedInvitation = await Invitation.findById(invitation._id)
      .populate('boardId', 'title')
      .populate('invitedBy', 'username')
      .populate('invitedUserId', 'email username');

    if (!populatedInvitation) {
      throw new Error('Failed to populate invitation');
    }

    return {
      id: populatedInvitation._id,
      boardId: populatedInvitation.boardId._id,
      boardTitle: (populatedInvitation.boardId as any).title,
      invitedUserEmail: (populatedInvitation.invitedUserId as any).email,
      invitedBy: populatedInvitation.invitedBy._id,
      invitedByUsername: (populatedInvitation.invitedBy as any).username,
      status: populatedInvitation.status,
      createdAt: populatedInvitation.createdAt,
    };
  }

  static async deleteInvitation(invitationId: string, userId: string) {
    const invitation = await Invitation.findById(invitationId);
    if (!invitation) {
      throw new Error('Invitation not found');
    }
    if (invitation.invitedUserId.toString() !== userId) {
      throw new Error('Only the invited user can delete the invitation');
    }
    await invitation.deleteOne();
  }
}