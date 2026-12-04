ALTER TABLE public.shop_settings
  ADD COLUMN delivery_date_enabled boolean NOT NULL DEFAULT true;

COMMENT ON COLUMN public.shop_settings.delivery_date_enabled IS 'Controls whether customer order forms show the delivery/pickup date calendar.';