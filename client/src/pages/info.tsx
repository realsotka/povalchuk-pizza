import { SITE } from "@shared/site";
import { DELIVERY_FEE, FREE_DELIVERY_FROM } from "@shared/menu";
import { Clock, Phone, MapPin, Mail, Truck, Wallet, Store } from "lucide-react";

function Wrap({ title, kicker, children }: { title: string; kicker: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-6 md:py-14">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#1F6FB2]">{kicker}</p>
      <h1 className="mt-2 font-display text-5xl md:text-6xl">{title}</h1>
      <div className="mt-10">{children}</div>
    </main>
  );
}

export function About() {
  return (
    <Wrap kicker="Про нас" title="Піцерія Povalchuk">
      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div className="space-y-4 text-[17px] leading-relaxed text-foreground/80">
          <p>Ми — сімейна піцерія, де кожну піцу роблять руками. Тісто доходить 48 годин, тому воно легке і хрустке, а соус ми варимо з італійських томатів.</p>
          <p>Особлива гордість — морська колекція: піци з лососем, креветками та мідіями. Звідси й риба на нашому логотипі.</p>
          <p>Замовляйте доставку або забирайте самі — ми працюємо щодня з {SITE.hours.replace(" – ", " до ")}.</p>
        </div>
        <img src="./img/banner-2.webp" alt="Піца з морепродуктами" className="aspect-[4/3] w-full rounded-3xl object-cover object-[75%_50%]" />
      </div>
    </Wrap>
  );
}

export function Delivery() {
  const cards = [
    { Icon: Truck, t: "Доставка", d: `Безкоштовно при замовленні від ${FREE_DELIVERY_FROM} грн. Інакше — ${DELIVERY_FEE} грн. Привозимо до 60 хвилин.` },
    { Icon: Store, t: "Самовивіз", d: `Забирайте замовлення за адресою ${SITE.address}. Готуємо за 20–25 хвилин.` },
    { Icon: Wallet, t: "Оплата", d: "Готівкою або карткою кур'єру при отриманні. Онлайн-оплату додамо найближчим часом." },
    { Icon: Clock, t: "Час роботи", d: `Щодня з ${SITE.hours}. Замовлення на певний час приймаємо до 21:30.` },
  ];
  return (
    <Wrap kicker="Клієнтам" title="Доставка та оплата">
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map(({ Icon, t, d }) => (
          <div key={t} className="rounded-3xl bg-white p-7 shadow-card">
            <Icon className="h-8 w-8 text-[#1F6FB2]" strokeWidth={1.5} />
            <h2 className="mt-4 text-xl font-bold">{t}</h2>
            <p className="mt-2 text-foreground/75">{d}</p>
          </div>
        ))}
      </div>
    </Wrap>
  );
}

export function Contacts() {
  const rows = [
    { Icon: Phone, t: "Телефон", d: SITE.phone, href: SITE.phoneHref },
    { Icon: MapPin, t: "Адреса", d: SITE.address },
    { Icon: Clock, t: "Графік", d: `Пн – Нд: ${SITE.hours}` },
    { Icon: Mail, t: "Пошта", d: SITE.email, href: `mailto:${SITE.email}` },
  ];
  return (
    <Wrap kicker="Контакти" title="Ми на зв'язку">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map(({ Icon, t, d, href }) => (
          <div key={t} className="bg-white p-6 shadow-card">
            <Icon className="h-6 w-6 text-[#1F6FB2]" strokeWidth={1.75} />
            <div className="mt-4 text-sm text-muted-foreground">{t}</div>
            {href ? <a href={href} className="mt-1 block font-semibold">{d}</a> : <div className="mt-1 font-semibold">{d}</div>}
          </div>
        ))}
      </div>
    </Wrap>
  );
}
