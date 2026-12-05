import { useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Plus, Save, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { boxesOptions, uploadBoxImage } from "@/lib/catalog";
import type { Box } from "@/lib/boxes";
import { useLang } from "@/lib/i18n";
import { field, useAdminSave } from "./useAdminSave";

const KEY = [[...boxesOptions.queryKey]];

export function AdminBoxes() {
  const { t } = useLang();
  const save = useAdminSave();
  const boxes = useQuery(boxesOptions).data ?? [];
  async function add() {
    await save(KEY, () => supabase.from("gift_boxes").insert({ name_mk: t("a_new"), name_en: "New", price: 0, sort: boxes.length + 1, active: false }));
  }
  return <div className="space-y-4">
    <Button onClick={add}><Plus />{t("a_add_box")}</Button>
    {boxes.map((b) => <BoxEditor key={b.id} box={b} />)}
  </div>;
}

function BoxEditor({ box }: { box: Box }) {
  const { t } = useLang();
  const save = useAdminSave();
  const [img, setImg] = useState(box.img);
  const [busy, setBusy] = useState(false);
  async function upload(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try { setImg(await uploadBoxImage(file)); } catch { toast.error(t("a_error")); }
    setBusy(false);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    setBusy(true);
    await save(KEY, () => supabase.from("gift_boxes").update({
      name_mk: s("name_mk"), name_en: s("name_en"), desc_mk: s("desc_mk"), desc_en: s("desc_en"),
      price: Math.max(0, Math.round(Number(s("price")) || 0)), sort: Math.round(Number(s("sort")) || 0),
      discount_percent: Math.min(100, Math.max(0, Math.round(Number(s("discount_percent")) || 0))),
      active: f.get("active") === "on", image_url: img,
    }).eq("id", box.id));
    setBusy(false);
  }
  async function remove() {
    if (!confirm(t("a_confirm_delete"))) return;
    await save(KEY, () => supabase.from("gift_boxes").delete().eq("id", box.id));
  }
  return <form onSubmit={submit} className="rounded-2xl bg-card p-4 grid gap-4 md:grid-cols-[160px_1fr]">
    <div className="space-y-2">
      {img ? <img src={img} alt="" className="aspect-[4/5] w-full rounded-xl object-cover" /> : <div className="aspect-[4/5] w-full rounded-xl bg-muted" />}
      <label className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-primary px-3 py-1 text-xs text-primary">
        <Upload className="size-3" />{t("a_upload")}
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
      </label>
    </div>
    <div className="grid gap-2 sm:grid-cols-2">
      <label className="text-xs">{t("a_name_mk")}<input name="name_mk" defaultValue={box.name.mk} required className={field} /></label>
      <label className="text-xs">{t("a_name_en")}<input name="name_en" defaultValue={box.name.en} className={field} /></label>
      <label className="text-xs">{t("a_desc_mk")}<textarea name="desc_mk" defaultValue={box.desc.mk} rows={2} className={field} /></label>
      <label className="text-xs">{t("a_desc_en")}<textarea name="desc_en" defaultValue={box.desc.en} rows={2} className={field} /></label>
      <label className="text-xs">{t("a_price")}<input name="price" type="number" min={0} defaultValue={box.price} className={field} /></label>
      <label className="text-xs">{t("a_discount_percent")}<input name="discount_percent" type="number" min={0} max={100} defaultValue={box.discountPercent} className={field} /></label>
      <label className="text-xs">{t("a_sort")}<input name="sort" type="number" defaultValue={box.sort} className={field} /></label>
      <label className="flex items-center gap-2 text-sm"><input name="active" type="checkbox" defaultChecked={box.active} />{t("a_visible")}</label>
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button type="button" variant="outline" onClick={remove}><Trash2 />{t("a_delete")}</Button>
        <Button type="submit" disabled={busy}><Save />{t("a_save")}</Button>
      </div>
    </div>
  </form>;
}
