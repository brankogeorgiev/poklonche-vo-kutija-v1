import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { Settings, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useLang } from '@/lib/i18n';
import { pickupAddressSchema } from '@/lib/order-validation';
import { pickupSettingsOptions } from '@/lib/pickup-settings';

export function PickupSettings() {
  const { t } = useLang();
  const query = useQuery(pickupSettingsOptions);
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaved(false); setError(false);
    const result = pickupAddressSchema.safeParse(new FormData(event.currentTarget).get('pickup_address'));
    if (!result.success) { setError(true); return; }
    setBusy(true);
    const response = await supabase.from('shop_settings').update({ pickup_address: result.data }).eq('id', 'shop').select('pickup_address').single();
    setBusy(false);
    if (response.error) { setError(true); return; }
    qc.setQueryData(pickupSettingsOptions.queryKey, response.data.pickup_address);
    setSaved(true);
  }
  return <section className="mb-8 border-b border-border pb-8">
    <h2 className="mb-4 flex items-center gap-2 text-3xl text-primary"><Settings className="size-5" />{t('settings_title')}</h2>
    {query.isPending ? <p>{t('sending')}</p> : query.isError ? <p role="alert">{t('settings_error')}</p> : <form onSubmit={save} className="max-w-xl space-y-3">
      <label className="block"><span className="text-sm">{t('pickup_address')}</span><textarea key={query.data} defaultValue={query.data} name="pickup_address" rows={2} maxLength={300} className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2" /></label>
      <Button type="submit" disabled={busy}><Save />{busy ? t('sending') : t('settings_save')}</Button>
      {saved && <p role="status" className="text-sm text-primary">{t('settings_saved')}</p>}
      {error && <p role="alert">{t('settings_error')}</p>}
    </form>}
  </section>;
}
