import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { formatDate } from "../utils/format-date";
import ErrorMessage from "../components/common/ErrorMessage";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();

  async function handleDelete(id: string, title: string) {
    if (window.confirm(`"${title}" silinsin mi?`)) {
      await deleteEvent(id);
    }
  }

  function renderTable() {
    if (loading) return <p>Yükleniyor…</p>;
    if (error) return <ErrorMessage message={error} />;
    if (events.length === 0) return <p>Henüz etkinlik yok.</p>;

    return (
      <table className="tablo">
        <thead>
          <tr>
            <th>Etkinlik</th>
            <th>Tarih</th>
            <th>Kategori</th>
            <th>İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event._id}>
              <td data-baslik="Etkinlik">{event.title}</td>
              <td data-baslik="Tarih">{formatDate(event.date)}</td>
              <td data-baslik="Kategori">{event.category}</td>
              <td>
                <div className="islemler">
                  <Link className="buton" to={`/admin/${event._id}/edit`}>
                    Düzenle
                  </Link>
                  <button
                    type="button"
                    className="buton-sil"
                    onClick={() => handleDelete(event._id, event.title)}
                  >
                    Sil
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <>
      <h2>Etkinlik Yönetimi</h2>

      <p>
        <Link className="buton" to="/admin/new">
          + Yeni etkinlik
        </Link>
      </p>

      {renderTable()}
    </>
  );
}

export default AdminPage;