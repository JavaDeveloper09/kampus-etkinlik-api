import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage, getStatus } from "../api/client";
import EventDetail from "../components/events/EventDetail";
import ErrorMessage from "../components/common/ErrorMessage";

function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Sayfa kendi verisini id ile ister; id değişirse yeniden ister
  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const found = await getEventById(id ?? "");
        if (active) setEvent(found);
      } catch (err) {
        if (!active) return;
        const status = getStatus(err);
        // 404: böyle bir kayıt yok, 400: id biçimi geçersiz
        setError(
          status === 404 || status === 400
            ? "Etkinlik bulunamadı."
            : getErrorMessage(err),
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p>Yükleniyor…</p>;

  if (error || !event) {
    return (
      <>
        <ErrorMessage message={error || "Etkinlik bulunamadı."} />
        <p>
          <Link to="/events">← Listeye dön</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2>{event.title}</h2>
      <EventDetail event={event} />
    </>
  );
}

export default EventDetailPage;