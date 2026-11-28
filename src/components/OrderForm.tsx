import { useState, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import type { Json } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/i18n";

const schema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255).or(z.literal("")),
  address: z.string().trim().max(300),
  delivery_date: z.string().max(10),
  gift_message: z.string().trim().max(500),
  notes: z.string().trim().max(1000),
});

type Props = { boxId: string; totalPrice: number; customDetails?: Json; hideMessage?: boolean; giftMessage?: string; children?: ReactNode; onDone: () => void };

export function OrderForm({ boxId, totalPrice, customDetails, hideMessage, giftMessage, children, onDone }: Props) {
  const { t } = useLang();
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [busy, setBusy] = useState(false);
  const field = "w-full rounded-lg border border-input bg-card px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse({ address: "", gift_message: giftMessage ?? "", ...fd });
    if (!parsed.success || (fulfillment === "delivery" && parsed.data.address.length < 4)) { toast.error(t("err")); return; }
    const d = parsed.data;
    setBusy(true);
    const { error } = await supabase.from("orders").insert({
      box_id: boxId, customer_name: d.customer_name, phone: d.phone, email: d.email || null,
      address: fulfillment === "delivery" ? d.address : "", fulfillment,
      delivery_date: d.delivery_date || null, gift_message: d.gift_message || null, notes: d.notes || null,
      total_price: totalPrice, custom_details: customDetails ?? null,
    });
    setBusy(false);
    if (error) { toast.error(t("err")); return; }
    onDone();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-card/70 p-6">
      {children}
      <label className="block"><span className="text-sm">{t("f_name")} *</span><input name="customer_name" required maxLength={100} className={field} /></label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block"><span className="text-sm">{t("f_phone")} *</span><input name="phone" type="tel" required maxLength={30} className={field} /></label>
        <label className="block"><span className="text-sm">{t("f_email")}</span><input name="email" type="email" maxLength={255} className={field} /></label>
      </div>
      <fieldset>
        <legend className="text-sm mb-1">{t("f_fulfillment")}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["delivery", "pickup"] as const).map((f) => (
            <button type="button" key={f} onClick={() => setFulfillment(f)}
              className={`rounded-lg border px-3 py-2 text-sm ${fulfillment === f ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`}>{t(f)}</button>
          ))}
        </div>
      </fieldset>
      {fulfillment === "delivery"
        ? <label className="block"><span className="text-sm">{t("f_address")} *</span><input name="address" required maxLength={300} className={field} /></label>
        : <p className="rounded-lg bg-secondary px-3 py-2 text-sm">{t("pickup_info")}</p>}
      <label className="block"><span className="text-sm">{fulfillment === "delivery" ? t("f_date") : t("f_pickup_date")}</span><input name="delivery_date" type="date" className={field} /></label>
      {!hideMessage && <label className="block"><span className="text-sm">{t("f_message")}</span><textarea name="gift_message" rows={2} maxLength={500} className={field} /></label>}
      <label className="block"><span className="text-sm">{t("f_notes")}</span><textarea name="notes" rows={2} maxLength={1000} className={field} /></label>
      <button disabled={busy} className="w-full rounded-full bg-primary py-3 text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{busy ? t("sending") : t("submit")}</button>
    </form>
  );
}

export function ThankYou({ onReset }: { onReset: () => void }) {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl text-primary">{t("thanks_title")}</h1>
      <p className="mt-4 text-lg">{t("thanks_text")}</p>
      <button onClick={onReset} className="mt-8 rounded-full border border-primary px-6 py-3 text-primary">{t("new_order")}</button>
    </section>
  );
}
