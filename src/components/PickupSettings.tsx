import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { Settings, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useLang } from '@/lib/i18n';
import { pickupAddressSchema } from '@/lib/order-validation';
import { pickupSettingsOptions } from '@/lib/pickup-settings';
import { shopSettingsOptions } from '@/lib/catalog';

const numberValue = (f: FormData, key: string, min: number, max: number) => Math.min(max, Math.max(min, Math.round(Number(f.get(key)) || min)));

export function PickupSettings() {
  const { t } = useLang();
  const query = useQuery(shopSettingsOptions);
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaved(false); setError(false);
    const f = new FormData(event.currentTarget);
    const result = pickupAddressSchema.safeParse(f.get('pickup_address'));
    if (!result.success) { setError(true); return; }
    const s = (k: string) => String(f.get(k) ?? '').trim().slice(0, 300);
    setBusy(true);
    const response = await supabase.from('shop_settings').update({
      pickup_address: result.data,
      instagram_url: s('instagram_url'), phone: s('phone'), email: s('email'),
      delivery_date_enabled: f.get('delivery_date_enabled') === 'on',
      custom_discount_percent: numberValue(f, 'custom_discount_percent', 0, 100),
      quantity_discount_enabled: f.get('quantity_discount_enabled') === 'on',
      quantity_discount_every: numberValue(f, 'quantity_discount_every', 2, 100),
      quantity_discount_percent: numberValue(f, 'quantity_discount_percent', 0, 100),
      loyalty_discount_enabled: f.get('loyalty_discount_enabled') === 'on',
      loyalty_discount_every: numberValue(f, 'loyalty_discount_every', 2, 100),
      loyalty_discount_percent: numberValue(f, 'loyalty_discount_percent', 0, 100),
    }).eq('id', 'shop').select('pickup_address').single();
    setBusy(false);
    if (response.error) { setError(true); return; }
    qc.setQueryData(pickupSettingsOptions.queryKey, response.data.pickup_address);
    await qc.invalidateQueries({ queryKey: shopSettingsOptions.queryKey });
    setSaved(true);
  }
  const field = 'mt-1 w-full rounded-lg border border-input bg-card px-3 py-2';
  const d = query.data;
  return <section>
    <h2 className="mb-4 flex items-center gap-2 text-3xl text-primary"><Settings className="size-5" />{t('settings_title')}</h2>
    {query.isPending ? <p>{t('sending')}</p> : query.isError || !d ? <p role="alert">{t('settings_error')}</p> : <form onSubmit={save} className="max-w-2xl space-y-3">
      <label className="block"><span className="text-sm">{t('pickup_address')}</span><textarea defaultValue={d.pickup_address} name="pickup_address" rows={2} maxLength={300} className={field} /></label>
      <label className="block"><span className="text-sm">{t('a_instagram')}</span><input defaultValue={d.instagram_url} name="instagram_url" type="url" className={field} /></label>
      <label className="block"><span className="text-sm">{t('a_phone')}</span><input defaultValue={d.phone} name="phone" className={field} /></label>
      <label className="block"><span className="text-sm">{t('a_email')}</span><input defaultValue={d.email} name="email" type="email" className={field} /></label>
      <label className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-3 text-sm"><input defaultChecked={d.delivery_date_enabled} name="delivery_date_enabled" type="checkbox" className="size-4 accent-primary" />{t('a_delivery_date_enabled')}</label>
      <label className="block rounded-xl bg-card p-4 text-sm font-medium">{t('a_custom_discount')}<input defaultValue={d.custom_discount_percent} name="custom_discount_percent" type="number" min={0} max={100} className={field} /></label>
      <div className="grid gap-3 lg:grid-cols-2">
        <RuleFields prefix="quantity" title={t('a_quantity_rule')} enabled={d.quantity_discount_enabled} every={d.quantity_discount_every} percent={d.quantity_discount_percent} field={field} />
        <RuleFields prefix="loyalty" title={t('a_loyalty_rule')} enabled={d.loyalty_discount_enabled} every={d.loyalty_discount_every} percent={d.loyalty_discount_percent} field={field} />
      </div>
      <Button type="submit" disabled={busy}><Save />{busy ? t('sending') : t('a_save')}</Button>
      {saved && <p role="status" className="text-sm text-primary">{t('a_saved')}</p>}
      {error && <p role="alert">{t('a_error')}</p>}
    </form>}
  </section>;
}

function RuleFields({ prefix, title, enabled, every, percent, field }: { prefix: 'quantity' | 'loyalty'; title: string; enabled: boolean; every: number; percent: number; field: string }) {
  const { t } = useLang();
  return <fieldset className="rounded-xl border border-border bg-card p-4">
    <legend className="px-1 text-sm font-medium text-primary">{title}</legend>
    <label className="flex items-center gap-2 text-sm"><input name={`${prefix}_discount_enabled`} type="checkbox" defaultChecked={enabled} className="size-4 accent-primary" />{t('a_rule_enabled')}</label>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <label className="text-xs">{t('a_rule_every')}<input name={`${prefix}_discount_every`} type="number" min={2} max={100} defaultValue={every} className={field} /></label>
      <label className="text-xs">{t('a_discount_percent')}<input name={`${prefix}_discount_percent`} type="number" min={0} max={100} defaultValue={percent} className={field} /></label>
    </div>
  </fieldset>;
}
