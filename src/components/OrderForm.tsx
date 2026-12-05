import { useState, type ReactNode } from "react";
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Truck, MapPin } from 'lucide-react';
import { emailsMatch, formatPhoneNumber, orderFieldsSchema } from '@/lib/order-validation';
import { useAuthSession } from '@/lib/auth-session';
import { shopSettingsOptions } from '@/lib/catalog';
import { toast } from "sonner";
import type { Json } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/i18n";

type Props = { boxId: string; totalPrice: number; customDetails?: Json; hideMessage?: boolean; giftMessage?: string; children?: ReactNode; onDone: () => void };

export function OrderForm({ boxId, totalPrice, customDetails, hideMessage, giftMessage, children, onDone }: Props) {
  const { t } = useLang();
  const { session, ready } = useAuthSession();
  const shopSettings = useQuery(shopSettingsOptions);
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const deliveryDateEnabled = shopSettings.data?.delivery_date_enabled ?? true;
  const field = "w-full rounded-lg border border-input bg-card px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = orderFieldsSchema.safeParse({ address: "", delivery_date: "", gift_message: giftMessage ?? "", ...fd, fulfillment });
    if (!parsed.success || (fulfillment === "delivery" && parsed.data.address.length < 4)) { toast.error(t("err")); return; }
    const d = parsed.data;
    if (!session && !emailsMatch(d.email, String(fd["confirm_email"] ?? ""))) { toast.error(t("err_email_mismatch")); return; }
    setBusy(true);
    const { error } = await supabase.from("orders").insert({
      box_id: boxId, customer_name: d.customer_name, phone: d.phone, email: d.email || null,
      address: fulfillment === "delivery" ? d.address : "", fulfillment,
      delivery_date: deliveryDateEnabled ? d.delivery_date || null : null, gift_message: d.gift_message || null, notes: d.notes || null,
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
        <label className="block"><span className="text-sm">{t("f_phone")} *</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} value={phone} onChange={(e) => setPhone(formatPhoneNumber(e.target.value))} className={field} /></label>
        <label className="block"><span className="text-sm">{t("f_email")} *</span><input key={session?.user.email ?? "guest"} name="email" type="email" autoComplete="email" required maxLength={255} defaultValue={session?.user.email ?? ""} className={field} /></label>
      </div>
      {ready && !session && <label className="block"><span className="text-sm">{t("f_confirm_email")} *</span><input name="confirm_email" type="email" autoComplete="off" required maxLength={255} className={field} /></label>}
      <fieldset>
        <legend className="text-sm mb-1">{t("f_fulfillment")}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["delivery", "pickup"] as const).map((f) => (
            <Button type="button" variant={fulfillment === f ? 'default' : 'outline'} aria-pressed={fulfillment === f} key={f} onClick={() => setFulfillment(f)}
              className="h-auto min-h-10 whitespace-normal">{f === 'delivery' ? <Truck /> : <MapPin />}{t(f)}</Button>
          ))}
        </div>
      </fieldset>
      {fulfillment === "delivery"
        ? <label className="block"><span className="text-sm">{t("f_address")} *</span><input name="address" required maxLength={300} className={field} /></label>
        : <p className="rounded-lg bg-secondary px-3 py-2 text-sm">{shopSettings.data?.pickup_address ? <><MapPin className="mb-1 size-4" /><strong>{t('pickup_info')}: </strong>{shopSettings.data.pickup_address}</> : t('pickup_pending')}</p>}
      {deliveryDateEnabled && <label className="block"><span className="text-sm">{fulfillment === "delivery" ? t("f_date") : t("f_pickup_date")}</span><input name="delivery_date" type="date" className={field} /></label>}
      {!hideMessage && <label className="block"><span className="text-sm">{t("f_message")}</span><textarea name="gift_message" rows={2} maxLength={500} className={field} /></label>}
      <label className="block"><span className="text-sm">{t("f_notes")}</span><textarea name="notes" rows={2} maxLength={1000} className={field} /></label>
      <Button type="submit" disabled={busy || !ready} className="h-auto w-full rounded-full bg-primary py-3 text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{busy ? t("sending") : t("submit")}</Button>
    </form>
  );
}

export function ThankYou({ onReset }: { onReset: () => void }) {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl text-primary">{t("thanks_title")}</h1>
      <p className="mt-4 text-lg">{t("thanks_text")}</p>
      <Button variant="outline" onClick={onReset} className="mt-8 rounded-full border border-primary px-6 py-3 text-primary">{t("new_order")}</Button>
    </section>
  );
}
