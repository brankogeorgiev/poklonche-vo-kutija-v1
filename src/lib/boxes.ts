import b1 from "@/assets/box1.jpg.asset.json";
import b2 from "@/assets/box2.jpg.asset.json";
import b3 from "@/assets/box3.jpg.asset.json";
import b4 from "@/assets/box4.jpg.asset.json";
import b5 from "@/assets/box5.jpg.asset.json";
import b6 from "@/assets/box6.jpg.asset.json";

export type Box = { id: string; img: string; price: number; name: { mk: string; en: string }; desc: { mk: string; en: string } };

// Placeholder names and prices — replace with the real ones.
export const boxes: Box[] = [
  { id: "box1", img: b1.url, price: 1800, name: { mk: "Зимска бајка", en: "Winter Tale" }, desc: { mk: "Џин, слатки и новогодишни украси во лимена кофичка.", en: "Gin, chocolates and festive decorations in a tin bucket." } },
  { id: "box2", img: b2.url, price: 1500, name: { mk: "Нежен поздрав", en: "Gentle Hello" }, desc: { mk: "Мала кутија со слатки и декорација.", en: "A small box with sweets and decoration." } },
  { id: "box3", img: b3.url, price: 2200, name: { mk: "Празнична радост", en: "Holiday Joy" }, desc: { mk: "Богата кутија за празниците.", en: "A generous box for the holidays." } },
  { id: "box4", img: b4.url, price: 1700, name: { mk: "Со љубов", en: "With Love" }, desc: { mk: "За некој посебен.", en: "For someone special." } },
  { id: "box5", img: b5.url, price: 2000, name: { mk: "Слатко изненадување", en: "Sweet Surprise" }, desc: { mk: "Полна со омилени слатки.", en: "Filled with favourite treats." } },
  { id: "box6", img: b6.url, price: 2500, name: { mk: "Луксузна кутија", en: "Deluxe Box" }, desc: { mk: "Нашата најбогата комбинација.", en: "Our most generous combination." } },
];
export const formatPrice = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ден.`;
