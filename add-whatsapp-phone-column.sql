-- Souk Auto Maroc: add optional WhatsApp contact number to car listings
-- Run once in Supabase Dashboard > SQL Editor.
-- Safe to re-run: the column is added only if it does not already exist.

alter table public.car_listings
  add column if not exists whatsapp_phone text;

comment on column public.car_listings.whatsapp_phone is
  'Optional WhatsApp number for contacting the seller; if null, the phone column can be used.';
