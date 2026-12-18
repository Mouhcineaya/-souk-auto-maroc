-- Souk Auto Maroc: allow visitors to read approved car listings only.
-- Run this once in Supabase Dashboard > SQL Editor > New query.
-- This does not expose pending/rejected listings or permit public edits.

grant select on table public.car_listings to anon, authenticated;

drop policy if exists "Public can view approved car listings" on public.car_listings;

create policy "Public can view approved car listings"
on public.car_listings
for select
to anon, authenticated
using (status = 'approved');
