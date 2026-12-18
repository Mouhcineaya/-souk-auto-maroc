-- Add an optional separate WhatsApp contact number to car listings.
ALTER TABLE public.car_listings
ADD COLUMN IF NOT EXISTS whatsapp_phone text;
