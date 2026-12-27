import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Event, EventSchema } from "./schemas/event.schema";
import { EventsController } from "./events.controller";
import { EventsService } from "./events.service";

export const eventsManifest = {
  id: "events",
  name: "Events",
  description: "Create events and register to attend.",
  enabled: (config: ConfigService) => config.get<string>("EVENTS_ENABLED", "false") === "true",
};

@Module({
  imports: [MongooseModule.forFeature([{ name: Event.name, schema: EventSchema }])],
  controllers: [EventsController],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}
