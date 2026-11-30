import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "mk" | "en";

const dict = {
  mk: {
    pickup_pending: "Локацијата за подигнување ќе биде потврдена со нарачката.",
    settings_title: "Поставки", pickup_address: "Адреса за подигнување", settings_save: "Зачувај адреса",
    settings_saved: "Адресата е зачувана.", settings_error: "Адресата не може да се зачува или вчита. Обидете се повторно.",

    nav_custom: "Направи своја", custom_title: "Направи своја кутија", custom_text: "Состави подарок чекор по чекор.",
    next: "Следно", back: "Назад", pick_one: "Изберете една опција", pick_many: "Изберете колку сакате (опционално)",
    step_message: "Порака", step_review: "Преглед и нарачка", total: "Вкупно", custom_box: "Сопствена кутија",
    f_fulfillment: "Начин на преземање", delivery: "Достава на адреса", pickup: "Лично подигнување",
    pickup_info: "Адреса за подигнување", f_pickup_date: "Датум за подигнување",
    nav_home: "Почетна", nav_boxes: "Кутии", nav_order: "Нарачај", nav_about: "За нас",
    login: "Најава", logout: "Одјава", nav_orders: "Нарачки", account: "Сметка",
    tagline: "подароци со љубов",
    hero_title: "Подарок што кажува сè без зборови",
    hero_text: "Рачно составени кутии со подароци за празници, родендени и секој посебен момент. Ние ги пакуваме, вие ги дарувате.",
    hero_cta: "Погледни ги кутиите", order_now: "Нарачај сега",
    featured: "Наши омилени", see_all: "Сите кутии",
    steps_title: "Како функционира", step1: "Избери кутија", step2: "Пополни ја нарачката", step3: "Ние ја доставуваме",
    boxes_title: "Кутии со подароци", boxes_text: "Секоја кутија е составена рачно. Можеме да ја прилагодиме по ваша желба.",
    from: "Цена", order_this: "Нарачај ја оваа",
    order_title: "Нарачка", order_text: "Пополнете ги деталите и ќе ве контактираме за потврда.",
    f_box: "Кутија", f_name: "Име и презиме", f_phone: "Телефон", f_email: "Е-пошта (опционално)",
    f_address: "Адреса за достава", f_date: "Датум за достава", f_message: "Порака на картичка", f_notes: "Забелешки",
    submit: "Испрати нарачка", sending: "Се испраќа...",
    thanks_title: "Ви благодариме!", thanks_text: "Нарачката е примена. Наскоро ќе ве контактираме.", new_order: "Нова нарачка",
    err: "Проверете ги полињата и обидете се повторно.",
    about_title: "За Поклонче",
    about_text: "Поклонче е мала работилница за подароци. Секоја кутија ја составуваме со внимание: пијалок, слатки, украси и мала нежна порака. Следете нè на Instagram за нови идеи.",
    follow: "Следете нè на Instagram",
    footer: "Рачно составени подароци",
  },
  en: {
    pickup_pending: "The pickup location will be confirmed with your order.",
    settings_title: "Settings", pickup_address: "Pickup address", settings_save: "Save address",
    settings_saved: "Address saved.", settings_error: "The address could not be saved or loaded. Please try again.",

    nav_custom: "Build your own", custom_title: "Build your own box", custom_text: "Put together a gift step by step.",
    next: "Next", back: "Back", pick_one: "Pick one option", pick_many: "Pick as many as you like (optional)",
    step_message: "Message", step_review: "Review and order", total: "Total", custom_box: "Custom box",
    f_fulfillment: "How to receive it", delivery: "Delivery to address", pickup: "Pickup",
    pickup_info: "Pickup address", f_pickup_date: "Pickup date",
    nav_home: "Home", nav_boxes: "Gift boxes", nav_order: "Order", nav_about: "About",
    login: "Sign in", logout: "Sign out", nav_orders: "Orders", account: "Account",
    tagline: "gifts made with love",
    hero_title: "A gift that says it all without words",
    hero_text: "Handmade gift boxes for holidays, birthdays and every special moment. We wrap them, you give them.",
    hero_cta: "See the boxes", order_now: "Order now",
    featured: "Our favourites", see_all: "All boxes",
    steps_title: "How it works", step1: "Pick a box", step2: "Fill in the order", step3: "We deliver it",
    boxes_title: "Gift boxes", boxes_text: "Every box is put together by hand. We can tailor it to your wishes.",
    from: "Price", order_this: "Order this one",
    order_title: "Order", order_text: "Fill in the details and we'll contact you to confirm.",
    f_box: "Box", f_name: "Full name", f_phone: "Phone", f_email: "Email (optional)",
    f_address: "Delivery address", f_date: "Delivery date", f_message: "Card message", f_notes: "Notes",
    submit: "Send order", sending: "Sending...",
    thanks_title: "Thank you!", thanks_text: "Your order is in. We'll contact you shortly.", new_order: "New order",
    err: "Please check the fields and try again.",
    about_title: "About Poklonche",
    about_text: "Poklonche is a small gift workshop. We put every box together with care: a drink, sweets, decorations and a little heartfelt note. Follow us on Instagram for new ideas.",
    follow: "Follow us on Instagram",
    footer: "Handmade gifts",
  },
};
export type Key = keyof typeof dict.mk;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "mk", setLang: () => {}, t: (k) => dict.mk[k],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("mk");
  useEffect(() => {
    const s = localStorage.getItem("lang");
    if (s === "en" || s === "mk") setLangState(s);
  }, []);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("lang", l); };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
