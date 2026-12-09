import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/format-date";
import { getErrorMessage } from "../api/client";
import ErrorMessage from "../components/common/ErrorMessage";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;

    setActionError("");
    try {
      await deleteEvent(id); // önce API, sonra state (context içinde)
    } catch (err) {
      setActionError(getErrorMessage(err)); // 403 → "Bu etkinlik size ait değil."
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
          {events.map((event) => {
            // Etkinliğin sahibi giriş yapan kullanıcı mı?
            const isOwner = user !== null && event.owner === user._id;

            return (
              <tr key={event._id}>
                <td data-baslik="Etkinlik">{event.title}</td>
                <td data-baslik="Tarih">{formatDate(event.date)}</td>
                <td data-baslik="Kategori">{event.category}</td>
                <td>
                  {isOwner && (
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
                  )}
                </td>
              </tr>
            );
          })}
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

      {actionError && <ErrorMessage message={actionError} />}

      {renderTable()}
    </>
  );
}

export default AdminPage;