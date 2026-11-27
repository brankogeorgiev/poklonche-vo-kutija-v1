import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { boxes, formatPrice } from "@/lib/boxes";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/order")({
  validateSearch: (s: Record<string, unknown>): { box: string | undefined } => ({
    box: typeof s["box"] === "string" ? s["box"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Нарачка | Поклонче" },
      { name: "description", content: "Нарачајте кутија со подароци од Поклонче со достава." },
      { property: "og:title", content: "Нарачка | Поклонче" },
      { property: "og:description", content: "Нарачајте ја вашата кутија со подароци." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Order,
});

const schema = z.object({
  box_id: z.string().refine((v) => boxes.some((b) => b.id === v)),
  customer_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255).or(z.literal("")),
  address: z.string().trim().min(4).max(300),
  delivery_date: z.string().max(10),
  gift_message: z.string().trim().max(500),
  notes: z.string().trim().max(1000),
});

function Order() {
  const { t, lang } = useLang();
  const { box } = Route.useSearch();
  const [boxId, setBoxId] = useState(box && boxes.some((b) => b.id === box) ? box : boxes[0]!.id);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const selected = boxes.find((b) => b.id === boxId);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ ...Object.fromEntries(fd), box_id: boxId });
    if (!parsed.success) { toast.error(t("err")); return; }
    setBusy(true);
    const d = parsed.data;
    const { error } = await supabase.from("orders").insert({
      ...d, email: d.email || null, delivery_date: d.delivery_date || null,
      gift_message: d.gift_message || null, notes: d.notes || null,
    });
    setBusy(false);
    if (error) { toast.error(t("err")); return; }
    setDone(true);
  }

  if (done) return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl text-primary">{t("thanks_title")}</h1>
      <p className="mt-4 text-lg">{t("thanks_text")}</p>
      <button onClick={() => setDone(false)} className="mt-8 rounded-full border border-primary px-6 py-3 text-primary">{t("new_order")}</button>
    </section>
  );

  const field = "w-full rounded-lg border border-input bg-card px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 grid md:grid-cols-[1fr_1.3fr] gap-10">
      <div>
        <h1 className="text-5xl text-primary">{t("order_title")}</h1>
        <p className="mt-3 text-foreground/70">{t("order_text")}</p>
        {selected && (
          <div className="mt-8">
            <img src={selected.img} alt={selected.name[lang]} className="rounded-2xl aspect-[4/5] object-cover w-full" />
            <p className="mt-3 font-display text-2xl">{selected.name[lang]}</p>
            <p className="text-primary">{formatPrice(selected.price)}</p>
          </div>
        )}
      </div>
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-card/70 p-6">
        <label className="block"><span className="text-sm">{t("f_box")}</span>
          <select value={boxId} onChange={(e) => setBoxId(e.target.value)} className={field}>
            {boxes.map((b) => <option key={b.id} value={b.id}>{b.name[lang]} — {formatPrice(b.price)}</option>)}
          </select></label>
        <label className="block"><span className="text-sm">{t("f_name")} *</span><input name="customer_name" required maxLength={100} className={field} /></label>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block"><span className="text-sm">{t("f_phone")} *</span><input name="phone" type="tel" required maxLength={30} className={field} /></label>
          <label className="block"><span className="text-sm">{t("f_email")}</span><input name="email" type="email" maxLength={255} className={field} /></label>
        </div>
        <label className="block"><span className="text-sm">{t("f_address")} *</span><input name="address" required maxLength={300} className={field} /></label>
        <label className="block"><span className="text-sm">{t("f_date")}</span><input name="delivery_date" type="date" className={field} /></label>
        <label className="block"><span className="text-sm">{t("f_message")}</span><textarea name="gift_message" rows={2} maxLength={500} className={field} /></label>
        <label className="block"><span className="text-sm">{t("f_notes")}</span><textarea name="notes" rows={2} maxLength={1000} className={field} /></label>
        <button disabled={busy} className="w-full rounded-full bg-primary py-3 text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{busy ? t("sending") : t("submit")}</button>
      </form>
    </section>
  );
}
