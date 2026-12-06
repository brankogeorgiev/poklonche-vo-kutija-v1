import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BoxPrice } from "@/components/BoxPrice";
import { boxesOptions } from "@/lib/catalog";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/boxes")({
  head: () => ({
    meta: [
      { title: "Кутии со подароци | Поклонче" },
      { name: "description", content: "Сите рачно составени кутии со подароци од Поклонче, со цени." },
      { property: "og:title", content: "Кутии со подароци | Поклонче" },
      { property: "og:description", content: "Изберете ја вашата кутија со подароци." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Boxes,
});

function Boxes() {
  const { t, lang } = useLang();
  const boxes = (useQuery(boxesOptions).data ?? []).filter((b) => b.active);
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-5xl text-primary text-center">{t("boxes_title")}</h1>
      <p className="text-center text-foreground/70 mt-3 mb-10">{t("boxes_text")}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {boxes.map((box) => (
          <article key={box.id} className="rounded-2xl bg-card overflow-hidden shadow-sm flex flex-col">
            <img src={box.img} alt={box.name[lang]} className="aspect-[4/5] object-cover w-full" />
            <div className="p-5 flex flex-col flex-1">
              <h2 className="text-2xl">{box.name[lang]}</h2>
              <p className="text-foreground/70 text-sm mt-1 flex-1">{box.desc[lang]}</p>
              <div className="mt-4 flex items-center justify-between">
                <BoxPrice price={box.price} discountPercent={box.discountPercent} />
                <Link to="/order" search={{ box: box.id }} className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90">{t("order_this")}</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
