import { useQuery } from "@tanstack/react-query";
import type { FormEvent } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { builderOptions } from "@/lib/catalog";
import type { Opt, Step } from "@/lib/custom";
import { useLang } from "@/lib/i18n";
import { field, useAdminSave } from "./useAdminSave";

const KEY = [[...builderOptions.queryKey]];
const num = (v: FormDataEntryValue | null) => Math.round(Number(v) || 0);

export function AdminBuilder() {
  const { t } = useLang();
  const save = useAdminSave();
  const steps = useQuery(builderOptions).data ?? [];
  return <div className="space-y-6">
    {steps.map((s) => <StepEditor key={s.id} step={s} />)}
    <Button onClick={() => save(KEY, () => supabase.from("builder_steps").insert({ name_mk: t("a_new"), name_en: "New", sort: steps.length + 1 }))}><Plus />{t("a_add_step")}</Button>
  </div>;
}

function StepEditor({ step }: { step: Step }) {
  const { t } = useLang();
  const save = useAdminSave();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    await save(KEY, () => supabase.from("builder_steps").update({ name_mk: String(f.get("name_mk")).trim(), name_en: String(f.get("name_en")).trim(), multi: f.get("multi") === "on", sort: num(f.get("sort")) }).eq("id", step.id));
  }
  return <div className="rounded-2xl bg-card p-4 space-y-3">
    <form onSubmit={submit} className="grid gap-2 sm:grid-cols-[1fr_1fr_90px_auto_auto] items-end">
      <label className="text-xs">{t("a_name_mk")}<input name="name_mk" defaultValue={step.mk} required className={field} /></label>
      <label className="text-xs">{t("a_name_en")}<input name="name_en" defaultValue={step.en} className={field} /></label>
      <label className="text-xs">{t("a_sort")}<input name="sort" type="number" defaultValue={step.sort} className={field} /></label>
      <label className="flex items-center gap-2 text-sm pb-2"><input name="multi" type="checkbox" defaultChecked={step.multi} />{t("a_multi")}</label>
      <div className="flex gap-2">
        <Button type="submit" size="sm"><Save />{t("a_save")}</Button>
        <Button type="button" size="sm" variant="outline" aria-label={t("a_delete")} onClick={() => confirm(t("a_confirm_delete")) && save(KEY, () => supabase.from("builder_steps").delete().eq("id", step.id))}><Trash2 /></Button>
      </div>
    </form>
    <div className="space-y-2 border-l-2 border-secondary pl-3">
      {step.options.map((o) => <OptionEditor key={o.id} opt={o} />)}
      <Button size="sm" variant="outline" onClick={() => save(KEY, () => supabase.from("builder_options").insert({ step_id: step.id, name_mk: t("a_new"), name_en: "New", price: 0, sort: step.options.length + 1 }))}><Plus />{t("a_add_option")}</Button>
    </div>
  </div>;
}

function OptionEditor({ opt }: { opt: Opt }) {
  const { t } = useLang();
  const save = useAdminSave();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    await save(KEY, () => supabase.from("builder_options").update({ name_mk: String(f.get("name_mk")).trim(), name_en: String(f.get("name_en")).trim(), price: Math.max(0, num(f.get("price"))), sort: num(f.get("sort")) }).eq("id", opt.id));
  }
  return <form onSubmit={submit} className="grid gap-2 sm:grid-cols-[1fr_1fr_110px_80px_auto] items-end">
    <label className="text-xs">{t("a_name_mk")}<input name="name_mk" defaultValue={opt.mk} required className={field} /></label>
    <label className="text-xs">{t("a_name_en")}<input name="name_en" defaultValue={opt.en} className={field} /></label>
    <label className="text-xs">{t("a_price")}<input name="price" type="number" min={0} defaultValue={opt.price} className={field} /></label>
    <label className="text-xs">{t("a_sort")}<input name="sort" type="number" defaultValue={opt.sort} className={field} /></label>
    <div className="flex gap-2">
      <Button type="submit" size="sm" aria-label={t("a_save")}><Save /></Button>
      <Button type="button" size="sm" variant="outline" aria-label={t("a_delete")} onClick={() => confirm(t("a_confirm_delete")) && save(KEY, () => supabase.from("builder_options").delete().eq("id", opt.id))}><Trash2 /></Button>
    </div>
  </form>;
}
