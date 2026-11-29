import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OrderForm, ThankYou } from "@/components/OrderForm";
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

function Order() {
  const { t, lang } = useLang();
  const { box } = Route.useSearch();
  const [boxId, setBoxId] = useState(box && boxes.some((b) => b.id === box) ? box : boxes[0]?.id ?? "box1");
  const [done, setDone] = useState(false);
  const selected = boxes.find((b) => b.id === boxId);
  if (done) return <ThankYou onReset={() => setDone(false)} />;
  const field = "w-full rounded-lg border border-input bg-card px-3 py-2";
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
      <OrderForm boxId={boxId} totalPrice={selected?.price ?? 0} onDone={() => setDone(true)}>
        <label className="block"><span className="text-sm">{t("f_box")}</span>
          <select value={boxId} onChange={(e) => setBoxId(e.target.value)} className={field}>
            {boxes.map((b) => <option key={b.id} value={b.id}>{b.name[lang]} — {formatPrice(b.price)}</option>)}
          </select></label>
      </OrderForm>
    </section>
  );
}
