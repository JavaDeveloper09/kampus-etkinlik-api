import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";
import ErrorMessage from "../components/common/ErrorMessage";

function HomePage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true; // sayfadan çıkılırsa geç gelen yanıtı yok say

    async function load() {
      try {
        const list = await getUpcomingEvents();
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
  }, []);

  function renderUpcoming() {
    if (loading) return <p>Yükleniyor…</p>;
    if (error) return <ErrorMessage message={error} />;
    return <EventList events={events} emptyText="Yaklaşan etkinlik yok." />;
  }

  return (
    <>
      <section>
        <h2>Hakkında</h2>
        <p>
          Fakültemizdeki seminer, atölye, söyleşi ve yarışmaları tek yerden
          takip edebileceğin uygulama.
        </p>
      </section>

      <section>
        <h2>Yaklaşan Etkinlikler</h2>
        {renderUpcoming()}
        <p>
          <Link to="/events">Tüm etkinlikleri gör →</Link>
        </p>
      </section>
    </>
  );
}

export default HomePage;