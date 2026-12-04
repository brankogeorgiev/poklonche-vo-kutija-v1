// Custom gift box builder logic. Steps and options are managed by admins in the database.
export type Opt = { id: string; price: number; sort: number; mk: string; en: string; img?: string };
export type Step = { id: string; multi: boolean; sort: number; mk: string; en: string; options: Opt[] };

export type Selection = Record<string, string[]>;
export const emptySelection = (): Selection => ({});
const picked = (sel: Selection, id: string) => sel[id] ?? [];

export function totalPrice(steps: Step[], sel: Selection): number {
  return steps.reduce((sum, s) => sum + s.options.filter((o) => picked(sel, s.id).includes(o.id)).reduce((a, o) => a + o.price, 0), 0);
}

export function describe(steps: Step[], sel: Selection, lang: "mk" | "en"): string[] {
  return steps.map((s) => {
    const names = s.options.filter((o) => picked(sel, s.id).includes(o.id)).map((o) => o[lang]);
    return `${s[lang]}: ${names.length ? names.join(", ") : "—"}`;
  });
}

export function toggleOption(step: Step, sel: Selection, id: string): Selection {
  const cur = picked(sel, step.id);
  return { ...sel, [step.id]: step.multi ? (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]) : [id] };
}
