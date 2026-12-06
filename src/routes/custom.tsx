import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { emptySelection, totalPrice, describe, toggleOption, type Selection } from "@/lib/custom";
import { builderOptions, shopSettingsOptions } from "@/lib/catalog";
import { formatPrice } from "@/lib/boxes";
import { useLang } from "@/lib/i18n";
import { OrderForm, ThankYou } from "@/components/OrderForm";

export const Route = createFileRoute("/custom")({
  head: () => ({
    meta: [
      { title: "Направи своја кутија | Поклонче" },
      { name: "description", content: "Составете сопствена кутија со подароци: кутија, пијалок, слатки, декорација, цвеќе и порака." },
      { property: "og:title", content: "Направи своја кутија | Поклонче" },
      { property: "og:description", content: "Составете подарок чекор по чекор." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Custom,
});

function Custom() {
  const { t, lang } = useLang();
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<Selection>(emptySelection());
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const steps = useQuery(builderOptions).data ?? [];
  const shop = useQuery(shopSettingsOptions).data;
  const customDiscount = shop?.custom_discount_percent ?? 0;
  const total = totalPrice(steps, sel);
  const labels = [...steps.map((s) => s[lang]), t("step_message"), t("step_review")];
  const step = steps[i];

  if (done) return <ThankYou onReset={() => { setDone(false); setI(0); setSel(emptySelection()); setMessage(""); }} />;

  function toggle(id: string) {
    if (!step) return;
    setSel((p) => toggleOption(step, p, id));
  }
  const canNext = !step || step.multi || (sel[step.id] ?? []).length > 0;

  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="text-5xl text-primary text-center">{t("custom_title")}</h1>
      <p className="text-center text-foreground/70 mt-2">{t("custom_text")}</p>
      <ol className="mt-8 flex flex-wrap justify-center gap-2 text-xs">
        {labels.map((l, n) => (
          <li key={l}><button onClick={() => n < i && setI(n)} className={`rounded-full px-3 py-1 ${n === i ? "bg-primary text-primary-foreground" : n < i ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"}`}>{n + 1}. {l}</button></li>
        ))}
      </ol>

      <div className="mt-10 grid md:grid-cols-[1.5fr_1fr] gap-8">
        <div>
          {step && (
            <>
              <h2 className="text-3xl">{step[lang]}</h2>
              <p className="text-sm text-muted-foreground mb-4">{step.multi ? t("pick_many") : t("pick_one")}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {step.options.map((o) => {
                  const on = (sel[step.id] ?? []).includes(o.id);
                  return (
                    <button key={o.id} onClick={() => toggle(o.id)} className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${on ? "border-primary bg-secondary" : "border-border bg-card hover:border-accent"}`}>
                      <span className="min-w-0">
                        <p className="font-medium">{o[lang]}</p>
                        <p className="text-sm text-muted-foreground">{o.price ? `+ ${formatPrice(o.price)}` : "—"}</p>
                      </span>
                      {o.img && <img src={o.img} alt="" className="ml-auto size-16 shrink-0 rounded-lg object-cover" />}
                    </button>
                  );
                })}
              </div>
            </>
          )}
          {i === steps.length && (
            <>
              <h2 className="text-3xl mb-4">{t("f_message")}</h2>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} rows={5} className="w-full rounded-lg border border-input bg-card px-3 py-2" />
            </>
          )}
          {i === steps.length + 1 && (
            <OrderForm boxId="custom" totalPrice={total} discountPercent={customDiscount} customDetails={describe(steps, sel, "mk")} hideMessage giftMessage={message} onDone={() => setDone(true)} />
          )}
          <div className="mt-6 flex justify-between">
            <button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-full border border-primary px-5 py-2 text-primary disabled:opacity-40">{t("back")}</button>
            {i <= steps.length && <button disabled={!canNext} onClick={() => setI(i + 1)} className="rounded-full bg-primary px-5 py-2 text-primary-foreground disabled:opacity-40">{t("next")}</button>}
          </div>
        </div>
        <aside className="rounded-2xl bg-card p-6 h-fit md:sticky md:top-24">
          <h3 className="text-2xl text-primary">{t("custom_box")}</h3>
          <ul className="mt-3 space-y-1 text-sm">{describe(steps, sel, lang).map((l) => <li key={l}>{l}</li>)}</ul>
          {message && <p className="mt-3 text-sm italic">„{message}“</p>}
          <p className="mt-4 border-t border-border pt-3 flex justify-between"><span>{t("total")}</span><span className="text-primary font-medium">{formatPrice(total)}</span></p>
          {customDiscount > 0 && <p className="mt-1 text-right text-sm text-primary">{t("discount")} {customDiscount}%</p>}
        </aside>
      </div>
    </section>
  );
}
