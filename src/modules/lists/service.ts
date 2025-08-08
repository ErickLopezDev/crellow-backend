import List from '../../models/List';
import { CreateListSchemaType, UpdateListSchemaType } from '../../schemas';

export class ListService {
  static async createList(data: CreateListSchemaType) {
    const { title, boardId, position } = data;
    const list = new List({
      title,
      boardId,
      position: position ?? 0,
    });
    await list.save();
    return {
      id: list._id,
      title: list.title,
      boardId: list.boardId,
      position: list.position,
      createdAt: list.createdAt,
    };
  }

  static async updateList(listId: string, data: UpdateListSchemaType) {
    const list = await List.findById(listId);
    if (!list) {
      throw new Error('List not found');
    }
    if (data.title) list.title = data.title;
    if (data.position !== undefined) list.position = data.position;
    await list.save();
    return {
      id: list._id,
      title: list.title,
      boardId: list.boardId,
      position: list.position,
      createdAt: list.createdAt,
    };
  }

  static async deleteList(listId: string) {
    const list = await List.findByIdAndDelete(listId);
    if (!list) {
      throw new Error('List not found');
    }
    return { message: 'Lista eliminada' };
  }
}