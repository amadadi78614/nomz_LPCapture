-- Open Men's Franchise League Season 4 player registration.
alter table public.app_registrations drop constraint if exists app_registrations_event_code_check;
alter table public.app_registrations add constraint app_registrations_event_code_check
  check (event_code in ('kruger-cup-2026', 'ubuntu-challenge-01', 'mens-franchise-s4'));
