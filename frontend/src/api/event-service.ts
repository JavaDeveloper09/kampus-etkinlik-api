import { api } from "./client";
import type {
  CampusEvent,
  Category,
  EventInput,
} from "../types/campus-event";

// Liste için isteğe bağlı arama ve kategori
export interface EventQuery {
  search?: string;
  category?: Category | "";
}

// GET /events?search=...&category=...
export async function getEvents(
  query: EventQuery = {},
): Promise<CampusEvent[]> {
  const params: Record<string, string> = {};
  const search = query.search?.trim();
  if (search) params.search = search;
  if (query.category) params.category = query.category;

  const response = await api.get<CampusEvent[]>("/events", { params });
  return response.data;
}

// GET /events/upcoming
export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await api.get<CampusEvent[]>("/events/upcoming");
  return response.data;
}

// GET /events/:id
export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await api.get<CampusEvent>(
    `/events/${encodeURIComponent(id)}`,
  );
  return response.data;
}

// POST /events (token gerekir)
export async function createEvent(input: EventInput): Promise<CampusEvent> {
  const response = await api.post<CampusEvent>("/events", input);
  return response.data;
}

// PATCH /events/:id (token gerekir, yalnızca sahibi)
export async function updateEvent(
  id: string,
  input: EventInput,
): Promise<CampusEvent> {
  const response = await api.patch<CampusEvent>(
    `/events/${encodeURIComponent(id)}`,
    input,
  );
  return response.data;
}

// DELETE /events/:id (token gerekir, yalnızca sahibi) → 204, gövde yok
export async function deleteEvent(id: string): Promise<void> {
  await api.delete(`/events/${encodeURIComponent(id)}`);
}