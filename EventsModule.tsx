import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import { apiFetch } from "../../core/api";

type EventItem = {
  _id: string;
  title: string;
  description: string;
  startsAt: string;
  location?: string;
  attendeeIds?: string[];
};

function EventsListPage() {
  const [events, setEvents] = React.useState<EventItem[]>([]);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    apiFetch<EventItem[]>("/events").then(setEvents).catch((e) => setError(e.message));
  }, []);

  return <section>
    <h1>Events</h1>
    {error && <p role="alert">{error}</p>}
    {events.map((event) => <article key={event._id}>
      <h2><Link to={`/events/${event._id}`}>{event.title}</Link></h2>
      <p>{new Date(event.startsAt).toLocaleString()}</p>
      {event.location && <p>{event.location}</p>}
    </article>)}
    {!events.length && !error && <p>No upcoming events yet.</p>}
  </section>;
}

function EventDetailPage() {
  const id = window.location.pathname.split("/").filter(Boolean).pop()!;
  const [event, setEvent] = React.useState<EventItem | null>(null);
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    apiFetch<EventItem>(`/events/${id}`).then(setEvent).catch((e) => setMessage(e.message));
  }, [id]);

  async function register() {
    try {
      await apiFetch(`/events/${id}/register`, { method: "POST" });
      setMessage("You are registered for this event.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Registration failed");
    }
  }

  if (!event) return <p>{message || "Loading event…"}</p>;
  return <section>
    <p><Link to="/events">← All events</Link></p>
    <h1>{event.title}</h1>
    <p>{new Date(event.startsAt).toLocaleString()}</p>
    {event.location && <p>{event.location}</p>}
    <p>{event.description}</p>
    <button onClick={register}>Register to attend</button>
    {message && <p role="status">{message}</p>}
  </section>;
}

export const EventsPlatformModule = {
  id: "events",
  name: "Events",
  enabled: import.meta.env.VITE_EVENTS_ENABLED === "true",
  navigation: { label: "Events", to: "/events" },
  routes: <Routes>
    <Route path="/events" element={<EventsListPage />} />
    <Route path="/events/:id" element={<EventDetailPage />} />
  </Routes>,
};

export default EventsPlatformModule;
