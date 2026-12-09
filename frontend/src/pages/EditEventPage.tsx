import { Link, useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { toInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";
import ErrorMessage from "../components/common/ErrorMessage";
import NotFoundPage from "./NotFoundPage";

function EditEventPage() {
  const { id } = useParams();
  const { events, loading, error, updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (loading) return <p>Yükleniyor…</p>;
  if (error) return <ErrorMessage message={error} />;

  const event = events.find((e) => e._id === id);
  if (!event) return <NotFoundPage />;

  // Adres elle yazılmış olabilir: sahibi değilse form yerine mesaj
  if (user === null || event.owner !== user._id) {
    return (
      <>
        <h2>Etkinlik Güncelle</h2>
        <ErrorMessage message="Bu etkinlik size ait değil." />
        <p>
          <Link to="/admin">← Yönetime dön</Link>
        </p>
      </>
    );
  }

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
          await updateEvent(event._id, data); // önce API, sonra state
          navigate("/admin");
        }}
      />
    </>
  );
}

export default EditEventPage;