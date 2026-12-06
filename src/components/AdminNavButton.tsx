import { Link } from "@tanstack/react-router";
import { Settings } from "lucide-react";
import { useAuthSession } from "@/lib/auth-session";
import { useLang } from "@/lib/i18n";

// Admins get a gear in the top bar so the admin area is one click away from any page.
export function AdminNavButton() {
  const { t } = useLang();
  const { ready, isAdmin } = useAuthSession();

  // Nothing shows until the session and the role have been read, so it never flashes at customers.
  if (!ready || !isAdmin) return null;

  return (
    <Link
      to="/admin"
      aria-label={t("nav_admin")}
      title={t("nav_admin")}
      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground/80 transition-colors hover:border-primary hover:text-primary"
    >
      <Settings className="size-4" />
    </Link>
  );
}
