import { useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { siteTextsOptions } from "@/lib/catalog";
import { dict, useLang, type Key } from "@/lib/i18n";
import { field, useAdminSave } from "./useAdminSave";

const KEY = [[...siteTextsOptions.queryKey]];

export function AdminTexts() {
  const { t } = useLang();
  const [q, setQ] = useState("");
  const rows = useQuery(siteTextsOptions).data;
  const keys = (Object.keys(dict.mk) as Key[]).filter((k) => !k.startsWith("a_"))
    .filter((k) => !q || `${dict.mk[k]} ${dict.en[k]}`.toLowerCase().includes(q.toLowerCase()));
  if (!rows) return null;
  return <div className="space-y-3">
    <p className="text-sm text-muted-foreground">{t("a_texts_hint")}</p>
    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("a_search")} className={field} />
    {keys.map((k) => { const r = rows.find((x) => x.key === k); return <TextRow key={k} k={k} mk={r?.mk ?? ""} en={r?.en ?? ""} />; })}
  </div>;
}

function TextRow({ k, mk, en }: { k: Key; mk: string; en: string }) {
  const { t } = useLang();
  const save = useAdminSave();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = { key: k, mk: String(f.get("mk")).trim(), en: String(f.get("en")).trim() };
    await save(KEY, () => v.mk || v.en ? supabase.from("site_texts").upsert(v) : supabase.from("site_texts").delete().eq("key", k));
  }
  return <form onSubmit={submit} className="grid gap-2 rounded-xl bg-card p-3 sm:grid-cols-[1fr_1fr_auto] items-end">
    <label className="text-xs">МК<textarea name="mk" defaultValue={mk} placeholder={dict.mk[k]} rows={dict.mk[k].length > 60 ? 3 : 1} className={field} /></label>
    <label className="text-xs">EN<textarea name="en" defaultValue={en} placeholder={dict.en[k]} rows={dict.en[k].length > 60 ? 3 : 1} className={field} /></label>
    <Button type="submit" size="sm" aria-label={t("a_save")}><Save /></Button>
  </form>;
}
