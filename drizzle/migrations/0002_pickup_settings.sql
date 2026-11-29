CREATE TABLE public.shop_settings (
 id text PRIMARY KEY DEFAULT 'shop' CHECK (id = 'shop'),
 pickup_address text NOT NULL DEFAULT '' CHECK (char_length(pickup_address) <= 300)
);
GRANT SELECT ON public.shop_settings TO anon, authenticated;
GRANT UPDATE ON public.shop_settings TO authenticated;
GRANT ALL ON public.shop_settings TO service_role;
ALTER TABLE public.shop_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public pickup address" ON public.shop_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Administrators change pickup address" ON public.shop_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.shop_settings (id, pickup_address) VALUES ('shop', '');
CREATE OR REPLACE FUNCTION public.validate_gift_order() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.fulfillment NOT IN ('pickup','delivery') THEN RAISE EXCEPTION 'Invalid fulfillment'; END IF;
 IF NEW.fulfillment = 'delivery' AND char_length(btrim(NEW.address)) < 4 THEN RAISE EXCEPTION 'Delivery address required'; END IF;
 IF char_length(NEW.address) > 300 OR char_length(NEW.customer_name) NOT BETWEEN 2 AND 100 OR char_length(NEW.phone) NOT BETWEEN 6 AND 30 OR char_length(NEW.gift_message) > 500 OR char_length(NEW.notes) > 1000 OR char_length(NEW.email) > 255 THEN RAISE EXCEPTION 'Invalid order fields'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_new_gift_order BEFORE INSERT ON public.orders FOR EACH ROW EXECUTE FUNCTION public.validate_gift_order();