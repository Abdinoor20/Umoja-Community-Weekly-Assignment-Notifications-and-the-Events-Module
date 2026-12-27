import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type EventDocument = HydratedDocument<Event>;

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true, trim: true, maxlength: 120 })
  title!: string;

  @Prop({ required: true, maxlength: 2000 })
  description!: string;

  @Prop({ required: true, type: Date, index: true })
  startsAt!: Date;

  @Prop({ trim: true, maxlength: 160 })
  location?: string;

  @Prop({ type: Types.ObjectId, ref: "Community", index: true })
  communityId?: Types.ObjectId;

  @Prop({ type: [Types.ObjectId], default: [] })
  attendeeIds!: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, required: true, index: true })
  createdBy!: Types.ObjectId;
}

export const EventSchema = SchemaFactory.createForClass(Event);
EventSchema.index({ startsAt: 1, title: 1 });
