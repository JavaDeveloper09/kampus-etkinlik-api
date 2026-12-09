import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate, toInputDate } from "../../utils/format-date";

interface EventCardProps {
  event: CampusEvent;
}

function EventCard({ event }: EventCardProps) {
  return (
    <article className="kart">
      <h3>{event.title}</h3>
      <p>
        {event.category} ·{" "}
        <time dateTime={toInputDate(event.date)}>{formatDate(event.date)}</time>
        , {event.time} · {event.location}
      </p>
      <p>Kontenjan: {event.capacity} kişi</p>
      <Link to={`/events/${event._id}`}>Detay →</Link>
    </article>
  );
}

export default EventCard;