import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import logo from "@/assets/logo.png.asset.json";
import { AuthButton } from "@/components/AuthButton";
import { useLang } from "@/lib/i18n";

export function SiteShell({ children }: { children: ReactNode }) {
  const { t, lang, setLang } = useLang();
  const link = "text-sm tracking-wide text-foreground/80 hover:text-primary transition-colors";
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border/60 bg-background/90 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center"><img src={logo.url} alt="Поклонче" className="h-14 w-28 object-cover" /></Link>
          <nav className="hidden sm:flex items-center gap-6">
            <Link to="/" className={link} activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>{t("nav_home")}</Link>
            <Link to="/boxes" className={link} activeProps={{ className: "text-primary" }}>{t("nav_boxes")}</Link>
            <Link to="/custom" className={link} activeProps={{ className: "text-primary" }}>{t("nav_custom")}</Link>
            <Link to="/about" className={link} activeProps={{ className: "text-primary" }}>{t("nav_about")}</Link>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex rounded-full border border-border text-xs overflow-hidden">
              {(["mk", "en"] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} className={`px-3 py-1 uppercase ${lang === l ? "bg-primary text-primary-foreground" : "text-foreground/70"}`}>{l}</button>
              ))}
            </div>
            <Link to="/order" search={{ box: undefined }} className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90">{t("nav_order")}</Link>
            <AuthButton />
          </div>
        </div>
        <nav className="sm:hidden flex justify-center gap-6 pb-2">
          <Link to="/" className={link}>{t("nav_home")}</Link>
          <Link to="/boxes" className={link}>{t("nav_boxes")}</Link>
          <Link to="/custom" className={link}>{t("nav_custom")}</Link>
          <Link to="/about" className={link}>{t("nav_about")}</Link>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        <p className="font-display text-xl text-primary">Поклонче</p>
        <p>{t("footer")} · <a className="underline" href="https://www.instagram.com/poklonche.vo.kutija/" target="_blank" rel="noreferrer">@poklonche.vo.kutija</a></p>
      </footer>
    </div>
  );
}
