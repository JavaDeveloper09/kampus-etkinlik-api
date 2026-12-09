import { useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { toInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";
import ErrorMessage from "../components/common/ErrorMessage";
import NotFoundPage from "./NotFoundPage";

function EditEventPage() {
  const { id } = useParams();
  const { events, loading, error, updateEvent } = useEvents();
  const navigate = useNavigate();

  if (loading) return <p>Yükleniyor…</p>;
  if (error) return <ErrorMessage message={error} />;

  const event = events.find((e) => e._id === id);
  if (!event) return <NotFoundPage />;

  return (
    <>
      <h2>Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: toInputDate(event.date), // "15-10-2026" → "2026-10-15"
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}

export default EditEventPage;