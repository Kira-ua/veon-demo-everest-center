// Real channels of the client only (veon/client.json → company.contacts, socials with status confirmed).
export const PHONE = { href: "tel:+380982400200", label: "(098) 2-400-200" } as const;
export const EMAIL = { href: "mailto:info@everest-center.com", label: "info@everest-center.com" } as const;
export const EMAIL_ORDER = "mailto:info@everest-center.com?subject=%D0%A0%D0%BE%D0%B7%D1%80%D0%B0%D1%85%D1%83%D0%BD%D0%BE%D0%BA%20%D0%BF%D0%B5%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%B4%D1%83";
export const TELEGRAM = { href: "https://t.me/everest_translate", label: "@everest_translate" } as const;
export const ADDRESS = { street: "вул. Коперника, 16", city: "Львів" } as const;
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вул. Коперника, 16");
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/everest_lviv/" },
  { name: "Facebook", href: "https://www.facebook.com/buro.perekladiv.lviv.everest/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCcLnEY5CDPMxVxFzQFuN5Nw" },
  { name: "Telegram", href: "https://t.me/everest_translate" },
] as const;
export const NAV = [
  { href: "#services", label: "Послуги" },
  { href: "#languages", label: "Мови" },
  { href: "#prices", label: "Ціни" },
  { href: "#order", label: "Як замовити" },
  { href: "#contacts", label: "Контакти" },
] as const;
export const SOON = "Розділ у розробці";
