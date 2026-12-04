// Dated events shown on the home page and in the Registration Centre.
// An event's banner and "Register" button switch off automatically once its
// end time has passed, so finished events never stay on the home page.

export const DAISY_CUP = {
  id: 'daisy-cup',
  slug: 'daisy-cup-2026',
  name: 'The Daisy Cup',
  start: '2026-11-28T08:00:00+02:00',
  end: '2026-11-28T22:00:00+02:00',
  venue: 'Padel 24, Nelspruit',
  url: '/register?event=daisy-cup',
  image: '/events/daisy-cup-2026.webp',
};

export const KRUGER_CUP_2026 = {
  name: 'The Kruger Cup 2026',
  start: '2026-10-10T08:00:00+02:00',
  end: '2026-10-10T22:00:00+02:00',
  venue: 'Padel 24, Nelspruit',
  url: '/kruger-cup-2026',
};

export function isUpcoming(event, now = new Date()) {
  return new Date(event.end).getTime() > now.getTime();
}
