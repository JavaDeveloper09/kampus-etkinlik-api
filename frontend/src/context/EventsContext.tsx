import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type {
  CampusEvent,
  Category,
  EventFormData,
  EventInput,
} from "../types/campus-event";
import * as eventService from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toApiDate } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

// Form verisini API'nin beklediği gövdeye çevirir (owner yok!)
function toInput(data: EventFormData): EventInput {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    date: toApiDate(data.date), // "2026-10-15" → "15-10-2026"
    time: data.time,
    location: data.location.trim(),
    capacity: Number(data.capacity), // "50" → 50
    description: data.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Uygulama açılınca listeyi bir kez iste ([] → yalnızca ilk açılışta)
  useEffect(() => {
    async function load() {
      try {
        const list = await eventService.getEvents();
        setEvents(list);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Önce API, sonra state: listeye backend'in yanıtı eklenir (_id ve owner onda)
  async function addEvent(data: EventFormData) {
    const created = await eventService.createEvent(toInput(data));
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const updated = await eventService.updateEvent(id, toInput(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("EventsProvider yok");
  return value;
}