ALTER TABLE public.orders ADD COLUMN fulfillment text NOT NULL DEFAULT 'delivery';
ALTER TABLE public.orders ADD COLUMN custom_details jsonb;
ALTER TABLE public.orders ADD COLUMN total_price integer;