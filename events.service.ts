import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { CreateEventDto } from "./dto/create-event.dto";
import { Event, EventDocument } from "./schemas/event.schema";

@Injectable()
export class EventsService {
  constructor(@InjectModel(Event.name) private readonly events: Model<EventDocument>) {}

  list() {
    return this.events.find({ startsAt: { $gte: new Date(Date.now() - 86400000) } })
      .sort({ startsAt: 1 }).limit(100).lean();
  }

  async get(id: string) {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException("Event not found");
    const event = await this.events.findById(id).lean();
    if (!event) throw new NotFoundException("Event not found");
    return event;
  }

  create(dto: CreateEventDto, userId: string) {
    if (new Date(dto.startsAt).getTime() < Date.now() - 86400000) {
      throw new BadRequestException("Event start date is in the past");
    }
    return this.events.create({
      ...dto,
      startsAt: new Date(dto.startsAt),
      communityId: dto.communityId && Types.ObjectId.isValid(dto.communityId)
        ? new Types.ObjectId(dto.communityId) : undefined,
      createdBy: new Types.ObjectId(userId),
    });
  }

  async register(id: string, userId: string) {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException("Event not found");
    const event = await this.events.findByIdAndUpdate(
      id,
      { $addToSet: { attendeeIds: new Types.ObjectId(userId) } },
      { new: true },
    ).lean();
    if (!event) throw new NotFoundException("Event not found");
    return { eventId: id, registered: true, attendeeCount: event.attendeeIds.length };
  }
}
