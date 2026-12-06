import { Link } from "@tanstack/react-router";
import { ChevronDown, ClipboardList, LogIn, LogOut, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthSession } from "@/lib/auth-session";
import { useLang } from "@/lib/i18n";

export function AuthButton() {
  const { t } = useLang();
  const { session, ready, isAdmin, signOut } = useAuthSession();

  // The session is read from the browser after the page loads, so showing the
  // signed-out control before that would flash "Sign in" at people already signed in.
  if (!ready) {
    return <span aria-hidden className="h-8 w-8 rounded-full border border-border/40 sm:w-28" />;
  }

  if (!session) {
    return (
      <Link
        to="/account"
        className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-sm text-foreground/80 transition-colors hover:border-primary hover:text-primary sm:px-3"
      >
        <LogIn className="size-4" />
        <span className="hidden sm:inline">{t("login")}</span>
      </Link>
    );
  }

  const email = session.user.email ?? t("account");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-sm text-foreground/80 transition-colors hover:border-primary hover:text-primary sm:px-3">
        <User className="size-4" />
        <span className="hidden max-w-[9rem] truncate sm:inline">{email}</span>
        <ChevronDown className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuLabel className="truncate text-xs font-normal text-muted-foreground">
          {email}
        </DropdownMenuLabel>
        {isAdmin && (
          <DropdownMenuItem asChild>
            <Link to="/admin" className="flex items-center gap-2">
              <ClipboardList className="size-4" />
              {t("nav_orders")}
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <Link to="/account" className="flex items-center gap-2"><User className="size-4" />{t("account")}</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          data-testid="sign-out"
          onSelect={() => void signOut(isAdmin ? "/admin" : "/account")}
          className="flex items-center gap-2"
        >
          <LogOut className="size-4" />
          {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
