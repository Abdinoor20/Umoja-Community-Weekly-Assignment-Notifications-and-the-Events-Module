import React from "react";
import { apiFetch } from "../../core/api";

type Notice = { _id: string; message: string; read: boolean; createdAt?: string };

export function NotificationBell() {
  const [items, setItems] = React.useState<Notice[]>([]);
  const [open, setOpen] = React.useState(false);
  const [count, setCount] = React.useState(0);

  const refresh = React.useCallback(async () => {
    try {
      const [notices, unread] = await Promise.all([
        apiFetch<Notice[]>("/notifications"),
        apiFetch<number>("/notifications/unread-count"),
      ]);
      setItems(notices);
      setCount(unread);
    } catch {
      // Guests may not have a session; keep the header usable.
    }
  }, []);

  React.useEffect(() => { void refresh(); }, [refresh]);

  async function markRead(id: string) {
    await apiFetch(`/notifications/${id}/read`, { method: "PATCH" });
    await refresh();
  }

  return <div className="notification-bell">
    <button type="button" aria-label={`Notifications (${count} unread)`} onClick={() => setOpen(!open)}>
      🔔 {count > 0 && <span>{count}</span>}
    </button>
    {open && <div className="notification-panel">
      <strong>Notifications</strong>
      {items.length === 0 && <p>No notifications.</p>}
      {items.map((item) => <p key={item._id}>
        {item.message} {!item.read && <button onClick={() => void markRead(item._id)}>Mark read</button>}
      </p>)}
    </div>}
  </div>;
}
