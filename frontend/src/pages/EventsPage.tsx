import { useEffect, useState } from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import { CATEGORIES } from "../types/campus-event";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import ErrorMessage from "../components/common/ErrorMessage";

function EventsPage() {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Arama ya da kategori değişince API'ye yeniden sor; süzmeyi backend yapar
  useEffect(() => {
    let active = true; // eski isteğin geç gelen yanıtı yenisini ezmesin

    async function load() {
      setLoading(true);
      setError("");
      try {
        const list = await getEvents({ search: searchText, category });
        if (active) setEvents(list);
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [searchText, category]);

  const filtering = searchText.trim() !== "" || category !== "";

  function renderList() {
    if (loading) return <p>Yükleniyor…</p>;
    if (error) return <ErrorMessage message={error} />;
    return (
      <>
        {events.length > 0 && (
          <p id="sonuc">{events.length} etkinlik listeleniyor.</p>
        )}
        <EventList
          events={events}
          emptyText={
            filtering
              ? "Aramana uyan etkinlik bulunamadı."
              : "Henüz etkinlik yok."
          }
        />
      </>
    );
  }

  return (
    <>
      <h2>Tüm Etkinlikler</h2>

      <EventFilter
        searchText={searchText}
        category={category}
        categories={CATEGORIES}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />

      {renderList()}
    </>
  );
}

export default EventsPage;