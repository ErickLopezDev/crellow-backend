import { Types } from 'mongoose';
import Board from '../../models/Board';
import { CreateBoardSchemaType, UpdateBoardSchemaType } from '../../schemas';
import List from '../../models/List';
import Card from '../../models/Card';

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
    const objectId = new Types.ObjectId(userId);
    console.log(objectId)
    const boards = await Board.find({
      $or: [
        { owner: objectId },
        { 'members.userId': objectId }
      ]
    })
      .populate('owner', 'name email')
      .populate('members.userId', 'name email')
      .exec();

    return boards;
  }

  static async getBoard(boardId: string) {
    const board = await Board.findById(boardId).populate('owner members.userId');
    console.log(board)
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
  static async getFullBoard(boardId: string) {
    const objectId = new Types.ObjectId(boardId);

    const board = await Board.findById(objectId)
      .populate('owner', 'name email')
      .populate('members.userId', 'name email')
      .lean(); // Devuelve objetos JS planos

    if (!board) {
      throw new Error('Board not found');
    }

    const lists = await List.find({ boardId: objectId }).sort({ position: 1 }).lean();

    const listIds = lists.map(l => l._id);
    const cards = await Card.find({ listId: { $in: listIds } })
      .populate('members', 'name email')
      .sort({ position: 1 })
      .lean();

    // Agrupar las cards dentro de su lista correspondiente
    const listsWithCards = lists.map(list => ({
      ...list,
      cards: cards.filter(c => c.listId.toString() === list._id.toString())
    }));

    return {
      ...board,
      lists: listsWithCards
    };
  }
}