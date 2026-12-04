import { Link } from 'react-router-dom';
import { UPCOMING_EVENTS } from '../data/upcomingEvents';

// Shown on the home page when no dated event is open for registration.
// Lists what is coming next from the Registration Centre's upcoming events.
const SHOW = ['mens-franchise', 'franchise-cup'];

export default function NextUpStrip() {
  const items = UPCOMING_EVENTS.filter((event) => SHOW.includes(event.id));
  if (!items.length) return null;
  return (
    <section className="next-up reveal" aria-labelledby="next-up-title">
      <div className="next-up-head">
        <span className="hv3-kicker">COMING NEXT</span>
        <h2 id="next-up-title">What's next at Lowveld Padel</h2>
      </div>
      <div className="next-up-grid">
        {items.map((event) => (
          <Link key={event.id} to={`/register?event=${event.id}`} className="next-up-card press">
            <b>{event.name}</b>
            <span>{event.timing}</span>
            <em>Register interest →</em>
          </Link>
        ))}
      </div>
    </section>
  );
}
