import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode, Ref } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/lib/auth-session";
import { AuthButton } from "@/components/AuthButton";
import { LangProvider } from "@/lib/i18n";

// The header control is rendered outside a router in this test, so the two router
// pieces it uses are stood in for: a plain anchor for Link, a spy for navigation.
const h = vi.hoisted(() => ({
  navigate: vi.fn(),
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
  signOut: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  // The menu tracks its items through refs, so the stand-in anchor has to accept one.
  Link: ({ children, to, ref }: { children: ReactNode; to: string; ref?: unknown }) => (
    <a href={to} ref={ref as Ref<HTMLAnchorElement>}>{children}</a>
  ),
  useNavigate: () => h.navigate,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getSession: h.getSession,
      onAuthStateChange: h.onAuthStateChange,
      signOut: h.signOut,
    },
    rpc: h.rpc,
  },
}));

const signedIn = { user: { id: "u-1", email: "branko@poklonche.mk" } };

function renderAuth(client = new QueryClient()) {
  return render(
    <QueryClientProvider client={client}>
      <LangProvider>
        <AuthProvider>
          <AuthButton />
        </AuthProvider>
      </LangProvider>
    </QueryClientProvider>,
  );
}

// jsdom has no PointerEvent, so the menu is opened the way a keyboard user would.
async function openAccountMenu() {
  const trigger = await screen.findByRole("button", { name: /branko@poklonche\.mk/ });
  fireEvent.keyDown(trigger, { key: "Enter" });
}

// The account menu is left open at the end of a test otherwise, and Radix's focus
// manager then reaches for a node that the test teardown has already removed.
async function closeAccountMenu(unmount: () => void) {
  const menu = screen.queryByRole("menu");
  if (menu) fireEvent.keyDown(menu, { key: "Escape" });
  await new Promise((resolve) => setTimeout(resolve, 0));
  unmount();
  await new Promise((resolve) => setTimeout(resolve, 0));
}

beforeEach(() => {
  vi.clearAllMocks();
  h.onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe: () => {} } } });
  h.getSession.mockResolvedValue({ data: { session: null } });
  h.rpc.mockResolvedValue({ data: false });
  h.signOut.mockResolvedValue(undefined);
});

describe("Header account button", () => {
  it("shows neither sign-in nor account until the session has been read", async () => {
    let resolveSession: (value: unknown) => void = () => {};
    h.getSession.mockReturnValue(
      new Promise((resolve) => {
        resolveSession = resolve;
      }),
    );

    renderAuth();

    expect(screen.queryByRole("link", { name: /Најава/ })).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();

    resolveSession({ data: { session: null } });
    expect(await screen.findByRole("link", { name: /Најава/ })).toBeInTheDocument();
  });

  it("offers sign in to the customer account page while nobody is signed in", async () => {
    renderAuth();

    const link = await screen.findByRole("link", { name: /Најава/ });
    expect(link).toHaveAttribute("href", "/account");
    expect(screen.queryByText("Одјава")).toBeNull();
  });

  it("shows the signed-in account instead of the sign-in link", async () => {
    h.getSession.mockResolvedValue({ data: { session: signedIn } });

    const { unmount } = renderAuth();

    expect(await screen.findByText("branko@poklonche.mk")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Најава/ })).toBeNull();
    unmount();
  });

  it("clears cached data, signs out and returns to the sign-in page on Одјава", async () => {
    h.getSession.mockResolvedValue({ data: { session: signedIn } });
    const client = new QueryClient();
    const cancel = vi.spyOn(client, "cancelQueries");
    const clear = vi.spyOn(client, "clear");

    const { unmount } = renderAuth(client);
    await openAccountMenu();
    fireEvent.click(await screen.findByText("Одјава"));

    await waitFor(() => expect(h.signOut).toHaveBeenCalled());
    expect(cancel).toHaveBeenCalled();
    expect(clear).toHaveBeenCalled();
    expect(h.navigate).toHaveBeenCalledWith({ to: "/account", replace: true });
    await closeAccountMenu(unmount);
  });

  it("offers the orders link only to admin accounts", async () => {
    h.getSession.mockResolvedValue({ data: { session: signedIn } });
    h.rpc.mockResolvedValue({ data: true });

    const { unmount } = renderAuth();
    await openAccountMenu();

    expect(await screen.findByText("Нарачки")).toBeInTheDocument();
    expect(h.rpc).toHaveBeenCalledWith("has_role", { _user_id: "u-1", _role: "admin" });
    await closeAccountMenu(unmount);
  });

  it("hides the orders link from accounts without the admin role", async () => {
    h.getSession.mockResolvedValue({ data: { session: signedIn } });

    const { unmount } = renderAuth();
    await openAccountMenu();

    await screen.findByText("Одјава");
    expect(screen.queryByText("Нарачки")).toBeNull();
    await closeAccountMenu(unmount);
  });
});
