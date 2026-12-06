import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { canEditPickupAddress } from "@/lib/order-validation";

// The app's sign-in surface: the admin page renders its own login form when nobody is signed in.
export const SIGN_IN_PATH = "/admin";

type AuthState = {
  session: Session | null;
  ready: boolean;
  isAdmin: boolean;
  signOut: (destination?: "/admin" | "/account") => Promise<void>;
};

const Ctx = createContext<AuthState>({
  session: null,
  ready: false,
  isAdmin: false,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      setSession(next);
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const userId = session?.user.id;
    if (!userId) {
      setIsAdmin(false);
      return;
    }
    let active = true;
    supabase.rpc("has_role", { _user_id: userId, _role: "admin" }).then(({ data }) => {
      if (active) setIsAdmin(canEditPickupAddress(data === true ? "admin" : null));
    });
    return () => {
      active = false;
    };
  }, [session?.user.id]);

  async function signOut(destination: "/admin" | "/account" = SIGN_IN_PATH) {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: destination, replace: true });
  }

  return (
    <Ctx.Provider value={{ session, ready, isAdmin, signOut }}>{children}</Ctx.Provider>
  );
}

export const useAuthSession = () => useContext(Ctx);
