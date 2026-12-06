import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CalendarDays, LogOut, MapPin, Package, UserRound } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuthSession } from '@/lib/auth-session';
import { myOrdersOptions } from '@/lib/account';
import { boxesOptions } from '@/lib/catalog';
import { formatPrice } from '@/lib/boxes';
import { useLang } from '@/lib/i18n';

export const Route = createFileRoute('/account')({
  head: () => ({
    meta: [
      { title: 'Моја сметка и нарачки | Поклонче' },
      { name: 'description', content: 'Најавете се и прегледајте ја историјата на вашите нарачки од Поклонче.' },
      { property: 'og:title', content: 'Моја сметка | Поклонче' },
      { property: 'og:description', content: 'Вашата приватна историја на нарачки.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: Account,
});

const field = 'mt-1 w-full rounded-xl border border-input bg-card px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring';

function Account() {
  const { session, ready } = useAuthSession();
  if (!ready) return null;
  return session ? <OrderHistory /> : <AccountLogin />;
}

function AccountLogin() {
  const { t } = useLang();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    const email = String(fd.get('email'));
    const password = String(fd.get('password'));
    const { error } = mode === 'in'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/account` } });
    setBusy(false);
    if (error) toast.error(error.message);
    else if (mode === 'up') toast.success(t('account_check_email'));
  }
  return <section className="mx-auto max-w-md px-4 py-16">
    <div className="rounded-3xl bg-card p-7 shadow-sm sm:p-9">
      <span className="mb-5 flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><UserRound className="size-6" /></span>
      <h1 className="text-4xl text-primary">{mode === 'in' ? t('account_login') : t('account_register')}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{t('account_auth_text')}</p>
      <form onSubmit={submit} className="mt-7 space-y-4">
        <label className="block text-sm">{t('a_email')}<input name="email" type="email" autoComplete="email" required className={field} /></label>
        <label className="block text-sm">{t('account_password')}<input name="password" type="password" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} required minLength={6} className={field} /></label>
        <Button type="submit" disabled={busy} className="w-full rounded-full py-5">{busy ? t('sending') : mode === 'in' ? t('login') : t('account_register')}</Button>
      </form>
      <button onClick={() => setMode(mode === 'in' ? 'up' : 'in')} className="mt-5 w-full text-sm text-primary underline underline-offset-4">{mode === 'in' ? t('account_need_one') : t('account_have_one')}</button>
    </div>
  </section>;
}

function OrderHistory() {
  const { t, lang } = useLang();
  const { session, signOut } = useAuthSession();
  const userId = session!.user.id;
  const orders = useQuery(myOrdersOptions(userId));
  const rows = orders.data ?? [];
  const boxes = useQuery(boxesOptions).data ?? [];
  const statusLabel: Record<string, string> = { new: t('status_new'), in_progress: t('status_in_progress'), delivered: t('status_delivered') };
  return <section className="mx-auto max-w-5xl px-4 py-12">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{t('account')}</p><h1 className="mt-1 text-5xl text-primary">{t('order_history')}</h1><p className="mt-2 text-sm text-muted-foreground">{session!.user.email}</p></div>
      <Button variant="outline" onClick={() => void signOut('/account')} className="rounded-full"><LogOut />{t('logout')}</Button>
    </div>
    <div className="mt-10">
      {orders.isPending ? <p>{t('sending')}</p> : orders.isError ? <p role="alert">{t('err')}</p> : !rows.length ? <div className="rounded-3xl bg-card px-6 py-16 text-center"><Package className="mx-auto size-10 text-accent" /><h2 className="mt-4 text-3xl">{t('no_orders')}</h2><p className="mt-2 text-muted-foreground">{t('no_orders_text')}</p><Link to="/boxes" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground">{t('see_all')}<ArrowRight className="size-4" /></Link></div> : <div className="space-y-4">{rows.map((o) => {
        const box = boxes.find((b) => b.id === o.box_id);
        return <article key={o.id} className="rounded-2xl bg-card p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="font-display text-3xl">{o.box_id === 'custom' ? t('custom_box') : box?.name[lang] ?? o.box_id}{o.quantity > 1 ? ` × ${o.quantity}` : ''}</h2><p className="mt-1 text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString(lang === 'mk' ? 'mk-MK' : 'en-GB')}</p></div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">{statusLabel[o.status] ?? o.status}</span>
          </div>
          {Array.isArray(o.custom_details) && <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">{(o.custom_details as string[]).map((line) => <li key={line}>{line}</li>)}</ul>}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><span className="flex items-center gap-1.5"><MapPin className="size-4" />{t(o.fulfillment === 'pickup' ? 'pickup' : 'delivery')}</span>{o.delivery_date && <span className="flex items-center gap-1.5"><CalendarDays className="size-4" />{o.delivery_date}</span>}</div>
          <div className="mt-5 flex items-end justify-between border-t border-border pt-4"><div>{o.discount_percent > 0 && <p className="text-sm text-primary">{t('discount')} {o.discount_percent}% · −{formatPrice(o.discount_amount)}</p>}<p className="text-xs text-muted-foreground">{o.fulfillment === 'pickup' ? t('pickup_info') : o.address}</p></div><strong className="text-xl text-primary">{formatPrice(o.total_price ?? 0)}</strong></div>
        </article>;
      })}</div>}
    </div>
  </section>;
}
