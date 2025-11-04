import { fetchEvents, fetchEvent, fetchEventsPage } from "../api/index.js";

export async function EventsLoader() {
  const events = await fetchEvents();
  return { events };
}

export async function EventLoader({ params }) {
  const event = await fetchEvent(params.id);
  return { event };
}

export async function EventsPageLoader({ params }) {
  const events = await fetchEventsPage(params.id);
  return { events };
}
