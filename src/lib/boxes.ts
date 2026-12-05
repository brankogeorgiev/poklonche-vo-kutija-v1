// Gift boxes are managed by admins in the database (see src/lib/catalog.ts).
export type Box = { id: string; img: string; price: number; discountPercent: number; active: boolean; sort: number; name: { mk: string; en: string }; desc: { mk: string; en: string } };
export const formatPrice = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ден.`;
