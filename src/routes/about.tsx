import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { boxesOptions, shopSettingsOptions } from "@/lib/catalog";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "За нас | Поклонче" },
      { name: "description", content: "Запознајте го Поклонче — мала работилница за рачно составени подароци." },
      { property: "og:title", content: "За нас | Поклонче" },
      { property: "og:description", content: "Мала работилница за подароци со љубов." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useLang();
  const boxes = (useQuery(boxesOptions).data ?? []).filter((b) => b.active);
  const shop = useQuery(shopSettingsOptions).data;
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
      <img src={boxes[1]?.img} alt="" className="rounded-2xl aspect-[4/5] object-cover w-full" />
      <div>
        <h1 className="text-5xl text-primary">{t("about_title")}</h1>
        <p className="mt-6 text-lg text-foreground/75">{t("about_text")}</p>
        <a href={shop?.instagram_url || "https://www.instagram.com/poklonche.vo.kutija/"} target="_blank" rel="noreferrer" className="inline-block mt-8 rounded-full bg-primary px-6 py-3 text-primary-foreground">{t("follow")}</a>
        {(shop?.phone || shop?.email) && <p className="mt-6 text-foreground/75">{t("a_contact")}: {[shop.phone, shop.email].filter(Boolean).join(" · ")}</p>}
      </div>
    </section>
  );
}
