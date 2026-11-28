// Custom gift box builder options. Prices in MKD are placeholders — replace with real ones.
export type Opt = { id: string; price: number; mk: string; en: string };
export type Step = { id: "box" | "alcohol" | "sweets" | "decoration" | "flowers"; multi: boolean; mk: string; en: string; options: Opt[] };

export const steps: Step[] = [
  { id: "box", multi: false, mk: "Тип на кутија", en: "Type of box", options: [
    { id: "tin", price: 400, mk: "Лимена кофичка", en: "Tin bucket" },
    { id: "wood", price: 500, mk: "Дрвена кутија", en: "Wooden crate" },
    { id: "bag", price: 350, mk: "Торбичка со рачки", en: "Gift bag" },
    { id: "round", price: 450, mk: "Тркалезна кутија", en: "Round hat box" },
  ]},
  { id: "alcohol", multi: false, mk: "Пијалок", en: "Drink", options: [
    { id: "none", price: 0, mk: "Без алкохол", en: "No alcohol" },
    { id: "wine_rose", price: 700, mk: "Розе вино", en: "Rosé wine" },
    { id: "wine_red", price: 700, mk: "Црвено вино", en: "Red wine" },
    { id: "prosecco", price: 900, mk: "Просеко", en: "Prosecco" },
    { id: "gin", price: 1200, mk: "Џин", en: "Gin" },
    { id: "whiskey", price: 1500, mk: "Виски", en: "Whiskey" },
  ]},
  { id: "sweets", multi: true, mk: "Слатки", en: "Sweets", options: [
    { id: "pralines", price: 300, mk: "Пралини", en: "Pralines" },
    { id: "chocolate", price: 200, mk: "Чоколадо", en: "Chocolate bar" },
    { id: "macarons", price: 400, mk: "Макарони", en: "Macarons" },
    { id: "candy", price: 150, mk: "Бонбони", en: "Candies" },
  ]},
  { id: "decoration", multi: true, mk: "Декорација", en: "Decoration", options: [
    { id: "tree", price: 250, mk: "Мала елка", en: "Mini tree" },
    { id: "ornaments", price: 200, mk: "Новогодишни топчиња", en: "Ornaments" },
    { id: "plush", price: 350, mk: "Плишана фигура", en: "Plush figure" },
    { id: "ribbon", price: 100, mk: "Сатенска машна", en: "Satin ribbon" },
    { id: "candle", price: 250, mk: "Мирисна свеќа", en: "Scented candle" },
  ]},
  { id: "flowers", multi: false, mk: "Цвеќе", en: "Flowers", options: [
    { id: "none", price: 0, mk: "Без цвеќе", en: "No flowers" },
    { id: "roses", price: 600, mk: "Рози", en: "Roses" },
    { id: "mixed", price: 500, mk: "Мешан букет", en: "Mixed bouquet" },
    { id: "dried", price: 400, mk: "Суво цвеќе", en: "Dried flowers" },
  ]},
];

export type Selection = Record<Step["id"], string[]>;
export const emptySelection = (): Selection => ({ box: [], alcohol: [], sweets: [], decoration: [], flowers: [] });

export function totalPrice(sel: Selection): number {
  return steps.reduce((sum, s) => sum + s.options.filter((o) => sel[s.id].includes(o.id)).reduce((a, o) => a + o.price, 0), 0);
}

export function describe(sel: Selection, lang: "mk" | "en"): string[] {
  return steps.map((s) => {
    const names = s.options.filter((o) => sel[s.id].includes(o.id)).map((o) => o[lang]);
    return `${s[lang]}: ${names.length ? names.join(", ") : "—"}`;
  });
}
