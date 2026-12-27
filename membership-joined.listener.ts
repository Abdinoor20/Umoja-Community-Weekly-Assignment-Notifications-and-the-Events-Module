import { Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { NotificationsService } from "./notifications.service";

@Injectable()
export class MembershipJoinedListener {
  private readonly logger = new Logger(MembershipJoinedListener.name);

  constructor(private readonly notifications: NotificationsService) {}

  @OnEvent("membership.joined", { async: true })
  async handle(payload: { userId: string; communityId: string; communityName?: string }) {
    if (!payload?.userId || !payload?.communityId) {
      this.logger.warn("Ignored membership.joined event with missing identifiers");
      return;
    }

    await this.notifications.notify({
      userId: payload.userId,
      type: "membership.joined",
      message: `You joined ${payload.communityName ?? "a community"}.`,
      data: { communityId: payload.communityId },
    });
  }
}
