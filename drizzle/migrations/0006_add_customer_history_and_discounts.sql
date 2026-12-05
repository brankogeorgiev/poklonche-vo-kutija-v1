ALTER TABLE public.orders ADD COLUMN user_id uuid;
ALTER TABLE public.orders ADD COLUMN discount_percent integer NOT NULL DEFAULT 0;
ALTER TABLE public.orders ADD COLUMN discount_amount integer NOT NULL DEFAULT 0;
CREATE INDEX orders_user_id_created_at_idx ON public.orders (user_id, created_at DESC);

ALTER TABLE public.gift_boxes ADD COLUMN discount_percent integer NOT NULL DEFAULT 0;
ALTER TABLE public.shop_settings ADD COLUMN custom_discount_percent integer NOT NULL DEFAULT 0;

ALTER TABLE public.orders ADD CONSTRAINT orders_discount_percent_range CHECK (discount_percent BETWEEN 0 AND 100);
ALTER TABLE public.orders ADD CONSTRAINT orders_discount_amount_nonnegative CHECK (discount_amount >= 0);
ALTER TABLE public.gift_boxes ADD CONSTRAINT gift_boxes_discount_percent_range CHECK (discount_percent BETWEEN 0 AND 100);
ALTER TABLE public.shop_settings ADD CONSTRAINT shop_settings_custom_discount_range CHECK (custom_discount_percent BETWEEN 0 AND 100);

DROP POLICY "Anyone can place an order" ON public.orders;
CREATE POLICY "Anyone can place an order" ON public.orders FOR INSERT TO anon, authenticated WITH CHECK (status = 'new' AND (user_id IS NULL OR auth.uid() = user_id));
CREATE POLICY "Customers read their own orders" ON public.orders FOR SELECT TO authenticated USING (auth.uid() = user_id);

COMMENT ON COLUMN public.orders.user_id IS 'Optional customer account that owns this order; guest orders remain null.';
COMMENT ON COLUMN public.gift_boxes.discount_percent IS 'Administrator-managed percentage discount for this gift box.';
COMMENT ON COLUMN public.shop_settings.custom_discount_percent IS 'Administrator-managed percentage discount for custom gift boxes.';