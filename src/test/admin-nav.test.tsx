import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode, Ref } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/lib/auth-session";
import { AdminNavButton } from "@/components/AdminNavButton";
import { LangProvider } from "@/lib/i18n";

// The button is rendered outside a router here, so the router pieces it uses are stood in for:
// a plain anchor that keeps the label a screen reader and a hover tooltip would read.
const h = vi.hoisted(() => ({
  navigate: vi.fn(),
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    ref,
    ...rest
  }: {
    children: ReactNode;
    to: string;
    ref?: unknown;
    "aria-label"?: string;
    title?: string;
  }) => (
    <a
      href={to}
      ref={ref as Ref<HTMLAnchorElement>}
      aria-label={rest["aria-label"]}
      title={rest.title}
    >
      {children}
    </a>
  ),
  useNavigate: () => h.navigate,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: h.getSession,
      onAuthStateChange: h.onAuthStateChange,
      signOut: vi.fn(),
    },
    rpc: h.rpc,
  },
}));

const signedIn = { user: { id: "u-1", email: "branko@poklonche.mk" } };

function renderNav() {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <LangProvider>
        <AuthProvider>
          <AdminNavButton />
        </AuthProvider>
      </LangProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  h.onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe: () => {} } } });
  h.getSession.mockResolvedValue({ data: { session: null } });
  h.rpc.mockResolvedValue({ data: false });
});

describe("Header admin settings button", () => {
  it("links an admin account to the admin area", async () => {
    h.getSession.mockResolvedValue({ data: { session: signedIn } });
    h.rpc.mockResolvedValue({ data: true });

    renderNav();

    const link = await screen.findByRole("link", { name: "Админ" });
    expect(link).toHaveAttribute("href", "/admin");
  });

  it("shows nothing while the session is still being read", async () => {
    let resolveSession: (value: unknown) => void = () => {};
    h.getSession.mockReturnValue(
      new Promise((resolve) => {
        resolveSession = resolve;
      }),
    );

    renderNav();

    expect(screen.queryByRole("link", { name: "Админ" })).toBeNull();
    resolveSession({ data: { session: signedIn } });
    await waitFor(() => expect(h.rpc).toHaveBeenCalled());
    expect(screen.queryByRole("link", { name: "Админ" })).toBeNull();
  });

  it("hides the gear from accounts without the admin role", async () => {
    h.getSession.mockResolvedValue({ data: { session: signedIn } });

    renderNav();

    await waitFor(() => expect(h.rpc).toHaveBeenCalled());
    expect(screen.queryByRole("link", { name: "Админ" })).toBeNull();
  });
});
