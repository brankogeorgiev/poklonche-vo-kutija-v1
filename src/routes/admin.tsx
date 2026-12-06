import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuthSession } from "@/lib/auth-session";
import { PickupSettings } from '@/components/PickupSettings';
import { canEditPickupAddress } from '@/lib/order-validation';
import { useQuery } from "@tanstack/react-query";
import { boxesOptions } from "@/lib/catalog";
import { useLang } from "@/lib/i18n";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminBoxes } from "@/components/admin/AdminBoxes";
import { AdminBuilder } from "@/components/admin/AdminBuilder";
import { AdminTexts } from "@/components/admin/AdminTexts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Нарачки — админ | Поклонче" },
      { name: "description", content: "Преглед на нарачките за Поклонче." },
      { property: "og:title", content: "Нарачки — админ | Поклонче" },
      { property: "og:description", content: "Админ преглед на нарачки." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

type OrderRow = { id: string; box_id: string; customer_name: string; phone: string; email: string | null; address: string; delivery_date: string | null; gift_message: string | null; notes: string | null; status: string; created_at: string; fulfillment: string; total_price: number | null; custom_details: unknown; quantity: number; discount_percent: number; discount_amount: number };
const statuses = ["new", "in_progress", "delivered"] as const;
const statusDots: Record<string, string> = { new: "bg-accent", in_progress: "bg-secondary-foreground", delivered: "bg-primary" };

function Admin() {
  const { session, ready } = useAuthSession();
  if (!ready) return null;
  return session ? <Orders /> : <Login />;
}

function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email")), password = String(fd.get("password"));
    setBusy(true);
    const { error } = mode === "in"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
    setBusy(false);
    if (error) toast.error(error.message);
    else if (mode === "up") toast.success("Проверете ја е-поштата за потврда.");
  }
  const field = "w-full rounded-lg border border-input bg-card px-3 py-2";
  return (
    <section className="mx-auto max-w-sm px-4 py-20">
      <h1 className="text-4xl text-primary text-center mb-6">Админ</h1>
      <form onSubmit={submit} className="space-y-3">
        <input name="email" type="email" required placeholder="Е-пошта" className={field} />
        <input name="password" type="password" required minLength={6} placeholder="Лозинка" className={field} />
        <button disabled={busy} className="w-full rounded-full bg-primary py-3 text-primary-foreground">{mode === "in" ? "Најава" : "Креирај сметка"}</button>
      </form>
      <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-4 w-full text-sm text-muted-foreground underline">
        {mode === "in" ? "Немате сметка? Регистрирајте се" : "Имате сметка? Најавете се"}
      </button>
    </section>
  );
}

function Orders() {
  const [rows, setRows] = useState<OrderRow[] | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  async function load() {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) { setIsAdmin(false); return; }
    const { data: admin } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
    setIsAdmin(canEditPickupAddress(admin ? 'admin' : null));
    if (!admin) return;
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    setRows((data ?? []) as OrderRow[]);
  }
  useEffect(() => { load(); }, []);
  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) toast.error(error.message); else setRows((r) => r?.map((o) => (o.id === id ? { ...o, status } : o)) ?? null);
  }
  const { signOut } = useAuthSession();
  const { t } = useLang();
  const statusLabel: Record<string, string> = { new: t("status_new"), in_progress: t("status_in_progress"), delivered: t("status_delivered") };
  const boxes = useQuery(boxesOptions).data ?? [];
  if (isAdmin === false) return (
    <section className="mx-auto max-w-md px-4 py-20 text-center">
      <p>Оваа сметка нема пристап до нарачките.</p>
      <button onClick={() => void signOut()} className="mt-4 underline">Одјава</button>
    </section>
  );
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl text-primary">Нарачки</h1>
        <button onClick={() => void signOut()} className="text-sm underline">Одјава</button>
      </div>
      {isAdmin && <Tabs defaultValue="orders">
        <TabsList className="mb-6 flex h-auto flex-wrap">
          <TabsTrigger value="orders">{t("a_orders")}</TabsTrigger>
          <TabsTrigger value="boxes">{t("a_boxes")}</TabsTrigger>
          <TabsTrigger value="builder">{t("a_builder")}</TabsTrigger>
          <TabsTrigger value="texts">{t("a_texts")}</TabsTrigger>
          <TabsTrigger value="settings">{t("a_settings")}</TabsTrigger>
        </TabsList>
        <TabsContent value="boxes"><AdminBoxes /></TabsContent>
        <TabsContent value="builder"><AdminBuilder /></TabsContent>
        <TabsContent value="texts"><AdminTexts /></TabsContent>
        <TabsContent value="settings"><PickupSettings /></TabsContent>
        <TabsContent value="orders">
      {rows === null ? <p>...</p> : rows.length === 0 ? <p className="text-muted-foreground">Сè уште нема нарачки.</p> : (
        <div className="space-y-4">
          {rows.map((o) => (
            <div key={o.id} className="rounded-2xl bg-card p-5 grid md:grid-cols-[1fr_auto] gap-4">
              <div className="text-sm space-y-1">
                <p className="font-display text-2xl">{o.box_id === "custom" ? "Сопствена кутија" : boxes.find((b) => b.id === o.box_id)?.name.mk ?? o.box_id}{o.quantity > 1 ? ` × ${o.quantity}` : ""}{o.total_price !== null ? ` · ${o.total_price} ден.` : ""}</p>
                {o.discount_amount > 0 && <p className="text-primary">{t("discount")} {o.discount_percent}% · −{o.discount_amount} ден.</p>}
                {Array.isArray(o.custom_details) && <ul className="list-disc pl-5">{(o.custom_details as string[]).map((l) => <li key={l}>{l}</li>)}</ul>}
                <p className="font-medium">{o.fulfillment === "pickup" ? "Лично подигнување" : "Достава"}</p>
                <p><b>{o.customer_name}</b> · {o.phone}{o.email ? ` · ${o.email}` : ""}</p>
                <p>{o.address || "—"}{o.delivery_date ? ` · ${o.delivery_date}` : ""}</p>
                {o.gift_message && <p className="italic">„{o.gift_message}“</p>}
                {o.notes && <p className="text-muted-foreground">{o.notes}</p>}
                <p className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString("mk-MK")}</p>
              </div>
              <Select value={o.status} onValueChange={(status) => setStatus(o.id, status)}>
                <SelectTrigger aria-label={t("a_order_status")} className="h-11 w-full min-w-44 rounded-xl border-primary/25 bg-card px-4 shadow-sm transition hover:border-primary/50 focus:ring-2 md:w-auto">
                  <span className="flex items-center gap-2"><span className={`size-2 rounded-full ${statusDots[o.status] ?? "bg-muted-foreground"}`} /><SelectValue /></span>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-primary/20 p-1.5 shadow-glow">
                  {statuses.map((s) => <SelectItem key={s} value={s} className="cursor-pointer rounded-lg py-2.5 pl-3 focus:bg-secondary focus:text-secondary-foreground"><span className="flex items-center gap-2"><span className={`size-2 rounded-full ${statusDots[s]}`} />{statusLabel[s]}</span></SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      )}
        </TabsContent>
      </Tabs>}
    </section>
  );
}
