import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { useAuth } from "../../context/AuthContext";
import { formatDate, toInputDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
}

function EventDetail({ event }: EventDetailProps) {
  const { user } = useAuth();
  const isOwner = user !== null && event.owner === user._id;

  return (
    <article className="detay">
      <div className="detay-bilgi">
        <dl className="kunye">
          <dt>Tarih</dt>
          <dd>
            <time dateTime={`${toInputDate(event.date)}T${event.time}`}>
              {formatDate(event.date)}, {event.time}
            </time>
          </dd>
          <dt>Yer</dt>
          <dd>{event.location}</dd>
          <dt>Kategori</dt>
          <dd>{event.category}</dd>
          <dt>Kontenjan</dt>
          <dd>{event.capacity} kişi</dd>
        </dl>

        <p>{event.description}</p>

        <p>
          {isOwner && (
            <>
              <Link to={`/admin/${event._id}/edit`}>Bu etkinliği güncelle</Link>{" "}
              ·{" "}
            </>
          )}
          <Link to="/events">← Listeye dön</Link>
        </p>
      </div>
    </article>
  );
}

export default EventDetail;