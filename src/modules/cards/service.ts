import { Types, Document } from 'mongoose';
import Card from '../../models/Card';
import List from '../../models/List';
import User from '../../models/User';
import Label from '../../models/Label';
import { CreateCardSchemaType, UpdateCardSchemaType } from '@/schemas';

interface ICardDocument extends Document {
  title: string;
  description?: string;
  listId: Types.ObjectId;
  members: Types.ObjectId[];
  labelIds: Types.ObjectId[];
  dueDate?: Date;
  position: number;
  createdAt: Date;
}

export class CardService {
  static async createCard(data: CreateCardSchemaType) {
    const { title, description, listId, members, labelIds, dueDate, position } = data;

    // Validate listId exists
    const list = await List.findById(listId);
    if (!list) {
      throw new Error('List not found');
    }

    // Validate members exist
    if (members && members.length > 0) {
      const users = await User.find({ _id: { $in: members } });
      if (users.length !== members.length) {
        throw new Error('One or more members not found');
      }
    }

    // Validate labelIds exist
    if (labelIds && labelIds.length > 0) {
      const labels = await Label.find({ _id: { $in: labelIds } });
      if (labels.length !== labelIds.length) {
        throw new Error('One or more labels not found');
      }
    }

    const card = new Card({
      title,
      description,
      listId: new Types.ObjectId(listId),
      members: members ? members.map(id => new Types.ObjectId(id)) : [],
      labelIds: labelIds ? labelIds.map(id => new Types.ObjectId(id)) : [],
      dueDate: dueDate ? new Date(dueDate) : undefined,
      position: position ?? 0,
    });
    await card.save();
    return {
      id: card._id,
      title: card.title,
      description: card.description,
      listId: card.listId,
      members: card.members,
      labelIds: card.labelIds,
      dueDate: card.dueDate,
      position: card.position,
      createdAt: card.createdAt,
    };
  }

  static async updateCardList(cardId: string, listId: string) {
    const card = await Card.findById(cardId) as ICardDocument;
    if (!card) {
      throw new Error('Card not found');
    }

    // Validate the new listId
    const list = await List.findById(listId);
    if (!list) {
      throw new Error('Target list not found');
    }

    // Convert string listId to ObjectId and update
    card.listId = new Types.ObjectId(listId);
    await card.save();

    return {
      id: card._id,
      title: card.title,
      description: card.description,
      listId: card.listId,
      members: card.members,
      labelIds: card.labelIds,
      dueDate: card.dueDate,
      position: card.position,
      createdAt: card.createdAt,
    };
  }

  static async updateCard(cardId: string, data: UpdateCardSchemaType) {
    const card = await Card.findById(cardId) as ICardDocument;
    if (!card) {
      throw new Error('Card not found');
    }

    if (data.title) card.title = data.title;
    if (data.description !== undefined) card.description = data.description;

    if (data.listId) {
      const list = await List.findById(data.listId);
      if (!list) {
        throw new Error('List not found');
      }
      card.listId = new Types.ObjectId(data.listId);
    }

    if (data.members) {
      const users = await User.find({ _id: { $in: data.members } });
      if (users.length !== data.members.length) {
        throw new Error('One or more members not found');
      }
      card.members = data.members.map(id => new Types.ObjectId(id));
    }

    if (data.labelIds) {
      const labels = await Label.find({ _id: { $in: data.labelIds } });
      if (labels.length !== data.labelIds.length) {
        throw new Error('One or more labels not found');
      }
      card.labelIds = data.labelIds.map(id => new Types.ObjectId(id));
    }

    if (data.dueDate !== undefined) card.dueDate = data.dueDate ? new Date(data.dueDate) : undefined;
    if (data.position !== undefined) card.position = data.position;

    await card.save();
    return {
      id: card._id,
      title: card.title,
      description: card.description,
      listId: card.listId,
      members: card.members,
      labelIds: card.labelIds,
      dueDate: card.dueDate,
      position: card.position,
      createdAt: card.createdAt,
    };
  }

  static async deleteCard(cardId: string) {
    const card = await Card.findByIdAndDelete(cardId);
    if (!card) {
      throw new Error('Card not found');
    }
    return { message: 'Tarjeta eliminada' };
  }
}