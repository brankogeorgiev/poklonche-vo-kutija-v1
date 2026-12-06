import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { BoxPrice } from "@/components/BoxPrice";
import { boxesOptions } from "@/lib/catalog";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Поклонче — кутии со подароци | Gift boxes" },
      { name: "description", content: "Нарачајте рачно составени кутии со подароци од Поклонче. Order handmade gift boxes." },
      { property: "og:title", content: "Поклонче — кутии со подароци" },
      { property: "og:description", content: "Рачно составени кутии со подароци за секој повод." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, lang } = useLang();
  const boxes = (useQuery(boxesOptions).data ?? []).filter((x) => x.active);
  const [a, b, c] = boxes;
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground mb-4">— {t("tagline")} —</p>
          <h1 className="text-5xl md:text-6xl leading-tight text-primary">{t("hero_title")}</h1>
          <p className="mt-6 text-lg text-foreground/75 max-w-md">{t("hero_text")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/boxes" className="rounded-full bg-primary px-6 py-3 text-primary-foreground hover:bg-primary/90">{t("hero_cta")}</Link>
            <Link to="/order" search={{ box: undefined }} className="rounded-full border border-primary px-6 py-3 text-primary hover:bg-secondary">{t("order_now")}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={a?.img} alt={a?.name[lang]} className="rounded-2xl aspect-[3/4] object-cover row-span-2 h-full shadow-lg" />
          <img src={b?.img} alt={b?.name[lang]} className="rounded-2xl aspect-square object-cover shadow-lg" />
          <img src={c?.img} alt={c?.name[lang]} className="rounded-2xl aspect-square object-cover shadow-lg" />
        </div>
      </section>

      <section className="bg-secondary/60 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-4xl text-center text-primary mb-10">{t("steps_title")}</h2>
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {(["step1", "step2", "step3"] as const).map((k, i) => (
              <div key={k} className="rounded-2xl bg-card p-8">
                <p className="font-display text-5xl text-accent">{i + 1}</p>
                <p className="mt-2 text-lg">{t(k)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-4xl text-primary mb-8">{t("featured")}</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {(boxes.length > 3 ? boxes.slice(3, 6) : boxes).map((box) => (
            <Link key={box.id} to="/order" search={{ box: box.id }} className="group">
              <img src={box.img} alt={box.name[lang]} className="rounded-2xl aspect-[4/5] object-cover w-full group-hover:opacity-90" />
              <p className="mt-3 font-display text-2xl">{box.name[lang]}</p>
              <BoxPrice price={box.price} discountPercent={box.discountPercent} className="mt-1" />
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/boxes"
            className="group inline-flex items-center gap-3 rounded-full bg-brand-gradient px-9 py-4 text-base font-medium tracking-[0.06em] text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {t("see_all")}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
