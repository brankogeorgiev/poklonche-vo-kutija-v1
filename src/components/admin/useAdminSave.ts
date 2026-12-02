import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";

/** Runs an admin write, shows a result toast and refreshes the given cached lists. */
export function useAdminSave() {
  const qc = useQueryClient();
  const { t } = useLang();
  return async (keys: string[][], run: () => PromiseLike<{ error: unknown }>) => {
    const { error } = await run();
    if (error) { toast.error(t("a_error")); return false; }
    await Promise.all(keys.map((k) => qc.invalidateQueries({ queryKey: k })));
    toast.success(t("a_saved"));
    return true;
  };
}
export const field = "w-full rounded-lg border border-input bg-card px-3 py-2 text-sm";
