import Board from '../../models/Board';
import { CreateBoardSchemaType, UpdateBoardSchemaType } from '../../schemas';

export class BoardService {
  static async createBoard(data: CreateBoardSchemaType, userId: string) {
    const { title, description } = data;
    const board = new Board({
      title,
      description,
      owner: userId,
      members: [{ userId }],
    });
    await board.save();
    return {
      id: board._id,
      title: board.title,
      description: board.description,
      owner: board.owner,
      members: board.members,
      createdAt: board.createdAt,
    };
  }
  static async getUserBoards(userId: string) {
    const boards = await Board.find({
      $or: [
        { owner: userId },
        { 'members.userId': userId }
      ]
    })
      .populate('owner', 'name email') // Solo nombre y email del owner
      .populate('members.userId', 'name email') // Solo nombre y email de miembros
      .sort({ createdAt: -1 })
      .lean();

    // Evitar duplicados si el usuario es owner y miembro
    const uniqueBoards = Array.from(
      new Map(boards.map(b => [b._id.toString(), b])).values()
    );

    return uniqueBoards.map(board => ({
      id: board._id,
      title: board.title,
      description: board.description,
      owner: board.owner,
      members: board.members,
      createdAt: board.createdAt,
    }));
  }

  static async getBoard(boardId: string) {
    const board = await Board.findById(boardId).populate('owner members.userId');
    if (!board) {
      throw new Error('Board not found');
    }
    return {
      id: board._id,
      title: board.title,
      description: board.description,
      owner: board.owner,
      members: board.members,
      createdAt: board.createdAt,
    };
  }

  static async updateBoard(boardId: string, data: UpdateBoardSchemaType) {
    const board = await Board.findById(boardId);
    if (!board) {
      throw new Error('Board not found');
    }
    if (data.title) board.title = data.title;
    if (data.description !== undefined) board.description = data.description;
    await board.save();
    return {
      id: board._id,
      title: board.title,
      description: board.description,
      owner: board.owner,
      members: board.members,
      createdAt: board.createdAt,
    };
  }

  static async deleteBoard(boardId: string) {
    const board = await Board.findByIdAndDelete(boardId);
    if (!board) {
      throw new Error('Board not found');
    }
    return { message: 'Tablero eliminado' };
  }
}