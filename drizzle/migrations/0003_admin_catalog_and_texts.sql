CREATE TABLE public.gift_boxes (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name_mk text NOT NULL DEFAULT '', name_en text NOT NULL DEFAULT '',
  desc_mk text NOT NULL DEFAULT '', desc_en text NOT NULL DEFAULT '',
  price integer NOT NULL DEFAULT 0 CHECK (price >= 0),
  image_url text NOT NULL DEFAULT '',
  sort integer NOT NULL DEFAULT 0,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.gift_boxes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gift_boxes TO authenticated;
GRANT ALL ON public.gift_boxes TO service_role;
ALTER TABLE public.gift_boxes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public sees active boxes" ON public.gift_boxes FOR SELECT TO anon, authenticated USING (active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert boxes" ON public.gift_boxes FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update boxes" ON public.gift_boxes FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete boxes" ON public.gift_boxes FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.builder_steps (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name_mk text NOT NULL DEFAULT '', name_en text NOT NULL DEFAULT '',
  multi boolean NOT NULL DEFAULT false,
  sort integer NOT NULL DEFAULT 0
);
GRANT SELECT ON public.builder_steps TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.builder_steps TO authenticated;
GRANT ALL ON public.builder_steps TO service_role;
ALTER TABLE public.builder_steps ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public sees steps" ON public.builder_steps FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins insert steps" ON public.builder_steps FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update steps" ON public.builder_steps FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete steps" ON public.builder_steps FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.builder_options (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  step_id text NOT NULL REFERENCES public.builder_steps(id) ON DELETE CASCADE,
  name_mk text NOT NULL DEFAULT '', name_en text NOT NULL DEFAULT '',
  price integer NOT NULL DEFAULT 0 CHECK (price >= 0),
  sort integer NOT NULL DEFAULT 0
);
GRANT SELECT ON public.builder_options TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.builder_options TO authenticated;
GRANT ALL ON public.builder_options TO service_role;
ALTER TABLE public.builder_options ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public sees options" ON public.builder_options FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins insert options" ON public.builder_options FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update options" ON public.builder_options FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete options" ON public.builder_options FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.site_texts (
  key text PRIMARY KEY,
  mk text NOT NULL DEFAULT '', en text NOT NULL DEFAULT ''
);
GRANT SELECT ON public.site_texts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_texts TO authenticated;
GRANT ALL ON public.site_texts TO service_role;
ALTER TABLE public.site_texts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public sees texts" ON public.site_texts FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins insert texts" ON public.site_texts FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update texts" ON public.site_texts FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete texts" ON public.site_texts FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

ALTER TABLE public.shop_settings
  ADD COLUMN instagram_url text NOT NULL DEFAULT 'https://www.instagram.com/poklonche.vo.kutija/',
  ADD COLUMN phone text NOT NULL DEFAULT '',
  ADD COLUMN email text NOT NULL DEFAULT '';

CREATE POLICY "Public views box images" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'box-images');
CREATE POLICY "Admins upload box images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'box-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins change box images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'box-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete box images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'box-images' AND public.has_role(auth.uid(), 'admin'));

INSERT INTO public.gift_boxes (id, name_mk, name_en, desc_mk, desc_en, price, image_url, sort) VALUES
('box1','Зимска бајка','Winter Tale','Џин, слатки и новогодишни украси во лимена кофичка.','Gin, chocolates and festive decorations in a tin bucket.',1800,'/__l5e/assets-v1/5dca6b41-e3f4-49f0-b197-be153c2eaa5f/box1.jpg',1),
('box2','Нежен поздрав','Gentle Hello','Мала кутија со слатки и декорација.','A small box with sweets and decoration.',1500,'',2),
('box3','Празнична радост','Holiday Joy','Богата кутија за празниците.','A generous box for the holidays.',2200,'',3),
('box4','Со љубов','With Love','За некој посебен.','For someone special.',1700,'',4),
('box5','Слатко изненадување','Sweet Surprise','Полна со омилени слатки.','Filled with favourite treats.',2000,'',5),
('box6','Луксузна кутија','Deluxe Box','Нашата најбогата комбинација.','Our most generous combination.',2500,'',6);

INSERT INTO public.builder_steps (id, name_mk, name_en, multi, sort) VALUES
('box','Тип на кутија','Type of box',false,1),('alcohol','Пијалок','Drink',false,2),('sweets','Слатки','Sweets',true,3),('decoration','Декорација','Decoration',true,4),('flowers','Цвеќе','Flowers',false,5);
INSERT INTO public.builder_options (step_id, name_mk, name_en, price, sort) VALUES
('box','Лимена кофичка','Tin bucket',400,1),('box','Дрвена кутија','Wooden crate',500,2),('box','Торбичка со рачки','Gift bag',350,3),('box','Тркалезна кутија','Round hat box',450,4),
('alcohol','Без алкохол','No alcohol',0,1),('alcohol','Розе вино','Rosé wine',700,2),('alcohol','Црвено вино','Red wine',700,3),('alcohol','Просеко','Prosecco',900,4),('alcohol','Џин','Gin',1200,5),('alcohol','Виски','Whiskey',1500,6),
('sweets','Пралини','Pralines',300,1),('sweets','Чоколадо','Chocolate bar',200,2),('sweets','Макарони','Macarons',400,3),('sweets','Бонбони','Candies',150,4),
('decoration','Мала елка','Mini tree',250,1),('decoration','Новогодишни топчиња','Ornaments',200,2),('decoration','Плишана фигура','Plush figure',350,3),('decoration','Сатенска машна','Satin ribbon',100,4),('decoration','Мирисна свеќа','Scented candle',250,5),
('flowers','Без цвеќе','No flowers',0,1),('flowers','Рози','Roses',600,2),('flowers','Мешан букет','Mixed bouquet',500,3),('flowers','Суво цвеќе','Dried flowers',400,4);