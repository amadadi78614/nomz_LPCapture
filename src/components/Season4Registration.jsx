import { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitRegistration } from '../lib/supabase';
import '../styles/season4.css';

// Men's Franchise League Season 4 — individual player registration.
// No payment is taken here; fees, dates and the draft are confirmed later.

const PREVIOUS_TEAMS = [
  'New to the league',
  'Desert Falcons', 'Sonic Viboras', 'Globo Boomerangs', 'Avalanche Aces', 'Ice Breakers',
  'Samurai Kick Smashers', 'Sahara Lions',
  'LP Honey Badgers', 'LP Cheetahs', 'LP Rhinos', 'LP Leopards', 'LP Eagles', 'LP Jackals',
  'Other',
];

const field = {
  width: '100%', boxSizing: 'border-box', padding: '12px 13px', borderRadius: 10,
  border: '1px solid var(--line)', background: 'var(--card)', color: 'inherit',
};

function Field({ label, children }) {
  return <label className="s4-field">{label}{children}</label>;
}

export function Season4Hero({ compact = false }) {
  return (
    <section className={`s4-hero${compact ? ' s4-hero-compact' : ''}`} aria-labelledby="s4-title">
      <div className="s4-hero-copy">
        <span className="s4-kicker"><span className="live-dot" aria-hidden="true" /> REGISTRATION OPEN</span>
        <h2 id="s4-title">MEN'S FRANCHISE LEAGUE<br /><em>SEASON 4</em></h2>
        <p className="s4-sub">New season. New draft. New rivalries. The title is open again.</p>
        <div className="s4-stats" aria-label="Season 3 in numbers">
          <div><b>3</b><span>seasons played</span></div>
          <div><b>14–8</b><span>Season 3 Grand Final</span></div>
          <div><b>2027</b><span>Feb / Mar start (TBC)</span></div>
        </div>
        {compact && <Link className="btn s4-cta press" to="/register?event=mens-franchise">Register for Season 4 →</Link>}
      </div>
      <div className="s4-hero-mark" aria-hidden="true"><span>S4</span></div>
    </section>
  );
}

export default function Season4Registration() {
  const [consent, setConsent] = useState(false);
  const [rules, setRules] = useState(false);
  const [minor, setMinor] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form).entries());
    setSubmitting(true); setError(''); setResult(null);
    try {
      const response = await submitRegistration({
        event: 'mens-franchise-s4',
        player: {
          name: (f.name || '').trim(), surname: (f.surname || '').trim(),
          mobile: (f.mobile || '').trim(), email: (f.email || '').trim(),
          dateOfBirth: f.dob, previousTeam: f.previousTeam, side: f.side, level: f.level,
          shirtSize: f.shirtSize || '',
        },
        isMinor: minor,
        popiaConsent: consent,
        rulesAccepted: rules,
      });
      setResult(response);
      form.reset(); setConsent(false); setRules(false); setMinor(false);
    } catch (err) {
      setError(err.message || 'Please try again or email admin@lowveldpadel.co.za.');
    } finally { setSubmitting(false); }
  }

  if (result) {
    return (
      <div className="card s4-done" role="status">
        <span className="chip">You're in the Season 4 player pool</span>
        <h2 className="display">Registration received</h2>
        <p>Your reference is <b className="s4-ref">{result.reference}</b>. Keep it for any enquiries.</p>
        <p className="muted">{result.emailStatus === 'sent' ? 'A confirmation email is on its way.' : 'Save this reference — a confirmation email could not be sent.'} No payment is due now. We will confirm the season fee, dates and draft before Season 4 starts.</p>
        <button type="button" className="btn secondary" onClick={() => setResult(null)}>Register another player</button>
      </div>
    );
  }

  return (
    <div className="s4-wrap">
      <Season4Hero />
      <div className="s4-facts">
        <div><b>Who</b><span>Men's players of all levels, new or returning</span></div>
        <div><b>When</b><span>Planned for February / March 2027 · exact dates TBC</span></div>
        <div><b>How teams are made</b><span>Registered players go into the Season 4 draft</span></div>
        <div><b>Fee</b><span>No payment now · season fee confirmed before the draft</span></div>
      </div>

      <form className="card s4-form" onSubmit={handleSubmit}>
        <h3 className="display">Player registration</h3>
        <div className="s4-grid">
          <Field label="Name"><input name="name" required minLength={2} autoComplete="given-name" style={field} /></Field>
          <Field label="Surname"><input name="surname" required minLength={2} autoComplete="family-name" style={field} /></Field>
          <Field label="Mobile number"><input name="mobile" required type="tel" inputMode="tel" autoComplete="tel" pattern="[+()0-9 \-]{8,20}" style={field} /></Field>
          <Field label="Email address"><input name="email" required type="email" autoComplete="email" style={field} /></Field>
          <Field label="Date of birth">
            <input name="dob" required type="date" style={field} onChange={(e) => {
              const d = new Date(e.target.value); const now = new Date();
              let age = now.getFullYear() - d.getFullYear();
              if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) age--;
              setMinor(age < 18);
            }} />
          </Field>
          <Field label="Last franchise / team">
            <select name="previousTeam" required defaultValue="" style={field}>
              <option value="" disabled>Select</option>
              {PREVIOUS_TEAMS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Preferred side">
            <select name="side" required defaultValue="" style={field}>
              <option value="" disabled>Select</option>
              <option>Left</option><option>Right</option><option>Either</option>
            </select>
          </Field>
          <Field label="Your level">
            <select name="level" required defaultValue="" style={field}>
              <option value="" disabled>Select</option>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Pro</option>
            </select>
          </Field>
          <Field label="Shirt size (optional)">
            <select name="shirtSize" defaultValue="" style={field}>
              <option value="">Not sure yet</option>
              {['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
        </div>

        {minor && (
          <div className="s4-note">
            <b>Junior player</b>
            <p className="muted">A parent, legal guardian or other person legally entitled to consent for the player must approve this registration.</p>
          </div>
        )}

        <label className="s4-check">
          <input required type="checkbox" checked={rules} onChange={(e) => setRules(e.target.checked)} />
          <span><b>League commitment (required).</b> I understand that registering places me in the Season 4 player pool for the draft, and that the season fee, dates, venues and final rules will be confirmed by Lowveld Padel before the season starts.</span>
        </label>
        <label className="s4-check">
          <input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span><b>POPIA consent (required).</b> I have read the <Link to="/privacy">Privacy & POPIA Notice</Link> and consent to Lowveld Padel processing these details to run the league, including publishing my name, team, results and rankings.</span>
        </label>

        {error && <p className="s4-error" role="alert">{error}</p>}
        <button type="submit" className="btn s4-cta press" disabled={!consent || !rules || submitting}>
          {submitting ? 'Submitting…' : 'Register for Season 4 →'}
        </button>
      </form>
    </div>
  );
}
