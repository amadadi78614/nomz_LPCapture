// One grouped list of secondary pages, shared by the desktop "More" menu
// and the mobile /more page, so both stay in step.
export const NAV_GROUPS = [
  { title: 'Compete', links: [
    ['/register', 'Registration Centre'], ['/leagues', 'Leagues'], ['/standings', 'Standings'], ['/franchises', 'Franchises'],
  ] },
  { title: 'Results & stats', links: [
    ['/players', 'Players'], ['/rankings', 'LP Ratings'], ['/all-time-rankings', 'All-Time Rankings'], ['/hall-of-fame', 'Hall of Fame'], ['/dynasty', 'Dynasty Tracker'], ['/rivalries', 'Rivalries'], ['/draft', 'Draft & Auction'],
  ] },
  { title: 'Events', links: [
    ['/wrap-2026', '2026 Wrap'], ['/kruger-cup-2026', 'Kruger Cup 2026'], ['/360-super-cup', '360 Super Cup'],
  ] },
  { title: 'Media & community', links: [
    ['/news', 'News Centre'], ['/gallery', 'Photo Gallery'], ['/tv', 'Lowveld TV'], ['/community', 'Community'], ['/fan-zone', 'Fan Zone'],
  ] },
  { title: 'Club', links: [
    ['/shop', 'LP Shop'], ['/sponsors', 'Sponsors'], ['/privacy', 'Privacy & POPIA'],
  ] },
];
