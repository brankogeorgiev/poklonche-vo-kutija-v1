import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Box } from "@/lib/boxes";
import type { Step } from "@/lib/custom";

export type BoxRow = { id: string; name_mk: string; name_en: string; desc_mk: string; desc_en: string; price: number; discount_percent: number; image_url: string; sort: number; active: boolean };
export const toBox = (r: BoxRow): Box => ({ id: r.id, img: r.image_url, price: r.price, discountPercent: r.discount_percent, active: r.active, sort: r.sort, name: { mk: r.name_mk, en: r.name_en }, desc: { mk: r.desc_mk, en: r.desc_en } });

export const boxesOptions = queryOptions({
  queryKey: ["gift-boxes"],
  queryFn: async (): Promise<Box[]> => {
    const { data, error } = await supabase.from("gift_boxes").select("*").order("sort").order("created_at");
    if (error) throw error;
    return data.map(toBox);
  },
});

export const builderOptions = queryOptions({
  queryKey: ["builder"],
  queryFn: async (): Promise<Step[]> => {
    const [s, o] = await Promise.all([
      supabase.from("builder_steps").select("*").order("sort"),
      supabase.from("builder_options").select("*").order("sort"),
    ]);
    if (s.error) throw s.error;
    if (o.error) throw o.error;
    return s.data.map((st) => ({ id: st.id, multi: st.multi, sort: st.sort, mk: st.name_mk, en: st.name_en,
      options: o.data.filter((x) => x.step_id === st.id).map((x) => ({ id: x.id, price: x.price, sort: x.sort, mk: x.name_mk, en: x.name_en, img: x.image_url })) }));
  },
});

export const siteTextsOptions = queryOptions({
  queryKey: ["site-texts"],
  queryFn: async () => {
    const { data, error } = await supabase.from("site_texts").select("*");
    if (error) throw error;
    return data;
  },
});

export const shopSettingsOptions = queryOptions({
  queryKey: ["shop-settings"],
  queryFn: async () => {
        const { data, error } = await supabase.from("shop_settings").select("pickup_address, instagram_url, phone, email, delivery_date_enabled, custom_discount_percent, quantity_discount_enabled, quantity_discount_every, quantity_discount_percent, loyalty_discount_enabled, loyalty_discount_every, loyalty_discount_percent").eq("id", "shop").single();
    if (error) throw error;
    return data;
  },
});

/** Uploads an image to box storage and returns a long-lived link to it. */
export async function uploadBoxImage(file: File): Promise<string> {
  const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
  const up = await supabase.storage.from("box-images").upload(path, file, { contentType: file.type });
  if (up.error) throw up.error;
  const signed = await supabase.storage.from("box-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 20);
  if (signed.error) throw signed.error;
  return signed.data.signedUrl;
}
