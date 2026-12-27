import { Controller, Get, Param, Patch, Req, UseGuards } from "@nestjs/common";
import { NotificationsService } from "./notifications.service";
// Replace this import with the Week 3 JwtAuthGuard path used by your repository.
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller("notifications")
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  private userId(req: any): string {
    return String(req.user?.id ?? req.user?._id);
  }

  @Get()
  list(@Req() req: any) {
    return this.notifications.listForUser(this.userId(req));
  }

  @Get("unread-count")
  unreadCount(@Req() req: any) {
    return this.notifications.unreadCount(this.userId(req));
  }

  @Patch(":id/read")
  markRead(@Req() req: any, @Param("id") id: string) {
    return this.notifications.markRead(this.userId(req), id);
  }

  @Patch("read-all")
  markAllRead(@Req() req: any) {
    return this.notifications.markAllRead(this.userId(req));
  }
}
