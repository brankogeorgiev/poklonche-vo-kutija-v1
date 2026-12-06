import { useQuery } from "@tanstack/react-query";
import { siteTextsOptions } from "@/lib/catalog";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "mk" | "en";

export const dict = {
  mk: {
    a_orders: "Нарачки", a_boxes: "Кутии", a_builder: "Направи своја", a_texts: "Текстови", a_settings: "Поставки",
    a_add_box: "Додај кутија", a_name_mk: "Име (МК)", a_name_en: "Име (EN)", a_desc_mk: "Опис (МК)", a_desc_en: "Опис (EN)",
    a_price: "Цена (ден.)", a_image: "Фотографија", a_upload: "Прикачи фотографија", a_remove_image: "Премахни фотографија", a_visible: "Видлива на сајтот",
    a_save: "Зачувај", a_delete: "Избриши", a_confirm_delete: "Дали сигурно сакате да избришете?", a_saved: "Зачувано.",
    a_error: "Не може да се зачува. Обидете се повторно.", a_add_step: "Додај чекор", a_add_option: "Додај избор",
    a_options_hint: "Додајте кој било избор — на пример бренд на пијалок, Basic или Premium — задайте цена и прикачете примерна фотографија.",
    a_delivery_date_enabled: "Прикажи календар за датум на достава/подигнување",
    a_multi: "Може повеќе избори", a_sort: "Редослед", a_new: "Ново",
    a_texts_hint: "Променете кој било текст на сајтот. Празно поле го враќа оригиналниот текст.", a_search: "Пребарај текст...",
    a_instagram: "Instagram линк", a_phone: "Телефон", a_email: "Е-пошта", a_contact: "Контакт",
    pickup_pending: "Локацијата за подигнување ќе биде потврдена со нарачката.",
    settings_title: "Поставки", pickup_address: "Адреса за подигнување", settings_save: "Зачувај адреса",
    settings_saved: "Адресата е зачувана.", settings_error: "Адресата не може да се зачува или вчита. Обидете се повторно.",

    nav_custom: "Направи своја", custom_title: "Направи своја кутија", custom_text: "Состави подарок чекор по чекор.",
    next: "Следно", back: "Назад", pick_one: "Изберете една опција", pick_many: "Изберете колку сакате (опционално)",
    step_message: "Порака", step_review: "Преглед и нарачка", total: "Вкупно", custom_box: "Сопствена кутија",
    f_fulfillment: "Начин на преземање", delivery: "Достава на адреса", pickup: "Лично подигнување",
    pickup_info: "Адреса за подигнување", f_pickup_date: "Датум за подигнување",
    nav_home: "Почетна", nav_boxes: "Кутии", nav_order: "Нарачај", nav_about: "За нас",
    login: "Најава", logout: "Одјава", nav_orders: "Нарачки", account: "Моја сметка", nav_admin: "Админ",
    account_login: "Добредојдовте назад", account_register: "Креирајте сметка", account_auth_text: "Најавете се за да ја следите историјата на вашите нарачки.",
    account_password: "Лозинка", account_check_email: "Проверете ја е-поштата за потврда.", account_need_one: "Немате сметка? Регистрирајте се", account_have_one: "Имате сметка? Најавете се",
    order_history: "Мои нарачки", no_orders: "Сè уште нема нарачки", no_orders_text: "Вашите завршени и активни нарачки ќе се појават тука.",
    discount: "Попуст", f_quantity: "Количина", quantity_discount: "Попуст за секој N-ти производ", loyalty_discount: "Попуст за секоја N-та нарачка",
    a_discount_percent: "Попуст (%)", a_custom_discount: "Попуст за сопствени кутии (%)", a_quantity_rule: "Попуст на секој N-ти производ во нарачка", a_loyalty_rule: "Попуст на секоја N-та нарачка",
    a_rule_enabled: "Вклучи го правилото", a_rule_every: "Секој N-ти (најмалку 2)",
    tagline: "подароци со љубов",
    hero_title: "Подарок што кажува сè без зборови",
    hero_text: "Рачно составени кутии со подароци за празници, родендени и секој посебен момент. Ние ги пакуваме, вие ги дарувате.",
    hero_cta: "Погледни ги кутиите", order_now: "Нарачај сега",
    featured: "Наши омилени", see_all: "Сите кутии",
    steps_title: "Како функционира", step1: "Избери кутија", step2: "Пополни ја нарачката", step3: "Ние ја доставуваме",
    boxes_title: "Кутии со подароци", boxes_text: "Секоја кутија е составена рачно. Можеме да ја прилагодиме по ваша желба.",
    from: "Цена", order_this: "Нарачај ја оваа",
    order_title: "Нарачка", order_text: "Пополнете ги деталите и ќе ве контактираме за потврда.",
    f_box: "Кутија", f_name: "Име и презиме", f_phone: "Телефон", f_email: "Е-пошта",
    f_address: "Адреса за достава", f_date: "Датум за достава", f_message: "Порака на картичка", f_notes: "Забелешки",
    f_confirm_email: "Потврди е-пошта", err_email_mismatch: "Е-поштата и потврдата не се совпаѓаат.",
    a_order_status: "Статус на нарачка", status_new: "Нова", status_in_progress: "Во изработка", status_delivered: "Доставена",
    submit: "Испрати нарачка", sending: "Се испраќа...",
    thanks_title: "Ви благодариме!", thanks_text: "Нарачката е примена. Наскоро ќе ве контактираме.", new_order: "Нова нарачка",
    err: "Проверете ги полињата и обидете се повторно.",
    about_title: "За Поклонче",
    about_text: "Поклонче е мала работилница за подароци. Секоја кутија ја составуваме со внимание: пијалок, слатки, украси и мала нежна порака. Следете нè на Instagram за нови идеи.",
    follow: "Следете нè на Instagram",
    footer: "Рачно составени подароци",
  },
  en: {
    a_orders: "Orders", a_boxes: "Boxes", a_builder: "Build your own", a_texts: "Texts", a_settings: "Settings",
    a_add_box: "Add box", a_name_mk: "Name (MK)", a_name_en: "Name (EN)", a_desc_mk: "Description (MK)", a_desc_en: "Description (EN)",
    a_price: "Price (MKD)", a_image: "Photo", a_upload: "Upload photo", a_remove_image: "Remove photo", a_visible: "Visible on the site",
    a_save: "Save", a_delete: "Delete", a_confirm_delete: "Are you sure you want to delete this?", a_saved: "Saved.",
    a_error: "Could not save. Please try again.", a_add_step: "Add step", a_add_option: "Add choice",
    a_options_hint: "Add any choice — for example a drink brand, Basic or Premium — set its price and attach an example photo.",
    a_delivery_date_enabled: "Show delivery/pickup date calendar",
    a_multi: "Allow multiple choices", a_sort: "Order", a_new: "New",
    a_texts_hint: "Change any text on the site. An empty field restores the original text.", a_search: "Search texts...",
    a_instagram: "Instagram link", a_phone: "Phone", a_email: "Email", a_contact: "Contact",
    pickup_pending: "The pickup location will be confirmed with your order.",
    settings_title: "Settings", pickup_address: "Pickup address", settings_save: "Save address",
    settings_saved: "Address saved.", settings_error: "The address could not be saved or loaded. Please try again.",

    nav_custom: "Build your own", custom_title: "Build your own box", custom_text: "Put together a gift step by step.",
    next: "Next", back: "Back", pick_one: "Pick one option", pick_many: "Pick as many as you like (optional)",
    step_message: "Message", step_review: "Review and order", total: "Total", custom_box: "Custom box",
    f_fulfillment: "How to receive it", delivery: "Delivery to address", pickup: "Pickup",
    pickup_info: "Pickup address", f_pickup_date: "Pickup date",
    nav_home: "Home", nav_boxes: "Gift boxes", nav_order: "Order", nav_about: "About",
    login: "Sign in", logout: "Sign out", nav_orders: "Orders", account: "My account", nav_admin: "Admin",
    account_login: "Welcome back", account_register: "Create an account", account_auth_text: "Sign in to keep track of your order history.",
    account_password: "Password", account_check_email: "Check your email to confirm your account.", account_need_one: "Need an account? Register", account_have_one: "Already have an account? Sign in",
    order_history: "My orders", no_orders: "No orders yet", no_orders_text: "Your active and completed orders will appear here.",
    discount: "Discount", f_quantity: "Quantity", quantity_discount: "Every-Nth-item discount", loyalty_discount: "Every-Nth-order discount",
    a_discount_percent: "Discount (%)", a_custom_discount: "Custom box discount (%)", a_quantity_rule: "Discount every Nth item in one order", a_loyalty_rule: "Discount every Nth customer order",
    a_rule_enabled: "Enable this rule", a_rule_every: "Every Nth (minimum 2)",
    tagline: "gifts made with love",
    hero_title: "A gift that says it all without words",
    hero_text: "Handmade gift boxes for holidays, birthdays and every special moment. We wrap them, you give them.",
    hero_cta: "See the boxes", order_now: "Order now",
    featured: "Our favourites", see_all: "All boxes",
    steps_title: "How it works", step1: "Pick a box", step2: "Fill in the order", step3: "We deliver it",
    boxes_title: "Gift boxes", boxes_text: "Every box is put together by hand. We can tailor it to your wishes.",
    from: "Price", order_this: "Order this one",
    order_title: "Order", order_text: "Fill in the details and we'll contact you to confirm.",
    f_box: "Box", f_name: "Full name", f_phone: "Phone", f_email: "Email",
    f_address: "Delivery address", f_date: "Delivery date", f_message: "Card message", f_notes: "Notes",
    f_confirm_email: "Confirm email", err_email_mismatch: "The email addresses do not match.",
    a_order_status: "Order status", status_new: "New", status_in_progress: "In progress", status_delivered: "Delivered",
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
  const overrides = useQuery(siteTextsOptions).data;
  const t = (k: Key) => overrides?.find((o) => o.key === k)?.[lang]?.trim() || dict[lang][k];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
