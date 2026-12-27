import { Body, Controller, Get, Param, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CreateEventDto } from "./dto/create-event.dto";
import { EventsService } from "./events.service";

@Controller("events")
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  list() { return this.events.list(); }

  @Get(":id")
  get(@Param("id") id: string) { return this.events.get(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateEventDto, @Req() req: any) {
    return this.events.create(dto, String(req.user?.id ?? req.user?._id));
  }

  @Post(":id/register")
  @UseGuards(JwtAuthGuard)
  register(@Param("id") id: string, @Req() req: any) {
    return this.events.register(id, String(req.user?.id ?? req.user?._id));
  }
}
