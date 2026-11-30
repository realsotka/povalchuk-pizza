import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Logo } from "./Logo";
import { useCart, uah } from "@/lib/cart";
import { categories, FREE_DELIVERY_FROM, type CategoryId } from "@shared/menu";
import { SITE } from "@shared/site";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import {
  Pizza, Salad, CakeSlice, CupSoda, Popcorn, ShoppingBag, Phone, Menu, Clock, Truck, MapPin, Mail, Instagram, Send,
} from "lucide-react";

export const catIcon: Record<CategoryId, typeof Pizza> = {
  pizza: Pizza, snacks: Popcorn, salads: Salad, desserts: CakeSlice, drinks: CupSoda,
};

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setHidden(true), reduce ? 500 : 2100);
    const t2 = setTimeout(() => setGone(true), reduce ? 1100 : 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = hidden ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [hidden]);
  if (gone) return null;
  return (
    <div className={`pv-preloader ${hidden ? "is-hidden" : ""}`} aria-hidden={hidden} data-testid="preloader">
      <div className="flex flex-col items-center gap-8">
        <Logo animated className="w-56 sm:w-72 h-auto" />
        <div className="h-[3px] w-40 overflow-hidden rounded-full bg-white/70">
          <div className="pv-bar h-full w-full rounded-full bg-[#76BCF3]" />
        </div>
      </div>
    </div>
  );
}

const navLinks = [
  { href: "/about", label: "Про нас" },
  { href: "/delivery", label: "Доставка та оплата" },
  { href: "/contacts", label: "Контакти" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="bg-white">
      <div className="mx-auto flex max-w-[1280px] items-center gap-4 px-4 py-3 md:px-6 md:py-4">
        <Link href="/" data-testid="link-home" className="shrink-0" aria-label="Povalchuk — на головну">
          <Logo className="h-12 w-auto md:h-14" />
        </Link>
        <nav className="ml-8 hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} data-testid={`link-nav-${l.href.slice(1)}`}
              className="text-sm text-foreground/80 transition-colors hover:text-[#1F6FB2]">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-8 md:flex">
          <div className="text-right text-sm leading-tight">
            <div className="text-muted-foreground">Без вихідних</div>
            <div className="font-semibold tabular">{SITE.hours}</div>
          </div>
          <div className="text-right text-sm leading-tight">
            <div className="text-muted-foreground">Доставка від <b className="text-foreground">{FREE_DELIVERY_FROM} грн</b></div>
            <div className="font-semibold text-[#1F6FB2]">БЕЗКОШТОВНО</div>
          </div>
          <a href={SITE.phoneHref} data-testid="link-phone" className="text-right text-sm leading-tight">
            <div className="text-muted-foreground">Замовлення за телефоном</div>
            <div className="font-semibold tabular">{SITE.phone}</div>
          </a>
        </div>
        <div className="ml-auto flex items-center gap-1 md:hidden">
          <a href={SITE.phoneHref} aria-label="Подзвонити" data-testid="link-phone-mobile"
            className="grid h-11 w-11 place-items-center rounded-full bg-muted text-foreground">
            <Phone className="h-5 w-5" />
          </a>
          <button onClick={() => setMenuOpen(true)} aria-label="Меню" data-testid="button-menu"
            className="grid h-11 w-11 place-items-center rounded-full text-foreground">
            <Menu className="h-6 w-6" />
          </button>
        </div>
        <button onClick={() => setMenuOpen(true)} aria-label="Меню" className="hidden h-11 w-11 place-items-center rounded-full md:grid lg:hidden">
          <Menu className="h-6 w-6" />
        </button>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[300px]">
          <SheetTitle className="sr-only">Меню</SheetTitle>
          <Logo className="mb-8 h-14 w-auto" />
          <nav className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium hover:bg-muted">{l.label}</Link>
            ))}
          </nav>
          <div className="mt-8 space-y-3 border-t pt-6 text-sm">
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#1F6FB2]" />Без вихідних {SITE.hours}</div>
            <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-[#1F6FB2]" />Безкоштовна доставка від {FREE_DELIVERY_FROM} грн</div>
            <a href={SITE.phoneHref} className="flex items-center gap-2 font-semibold"><Phone className="h-4 w-4 text-[#1F6FB2]" />{SITE.phone}</a>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

/** Липка панель категорій із віджетом кошика — як у референсі. */
export function CategoryBar({ active }: { active?: CategoryId | null }) {
  const cart = useCart();
  const [location, navigate] = useLocation();
  const go = (id: CategoryId) => {
    if (location !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1280px] px-2 py-2 md:px-6">
        <div className="flex items-center gap-2 rounded-2xl bg-[#F1F7FD] p-1.5 md:p-2">
          <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            {categories.map((c) => {
              const Icon = catIcon[c.id];
              const on = active === c.id;
              return (
                <button key={c.id} onClick={() => go(c.id)} data-testid={`button-cat-${c.id}`}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold uppercase tracking-wide transition-colors md:px-4 ${on ? "bg-white text-[#1F6FB2] shadow-sm" : "text-foreground/80 hover:text-[#1F6FB2]"}`}>
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  {c.name}
                </button>
              );
            })}
          </div>
          <button onClick={() => cart.setOpen(true)} data-testid="button-cart"
            className="hidden shrink-0 items-center gap-3 rounded-xl bg-[#C7E4F8] py-1.5 pl-4 pr-1.5 md:flex">
            <span className="text-left text-xs leading-tight">
              <b className="block tabular" data-testid="text-cart-total">{uah(cart.subtotal)}</b>
              <span className="text-foreground/70"><b className="tabular" data-testid="text-cart-count">{cart.count}</b> {plural(cart.count)}</span>
            </span>
            <span key={cart.pulse} className={`grid h-10 w-10 place-items-center rounded-lg bg-[#1E1E1E] text-white ${cart.pulse ? "pv-pop" : ""}`}>
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function plural(n: number) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "продукт";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "продукти";
  return "продуктів";
}

export function MobileCartButton() {
  const cart = useCart();
  if (cart.count === 0) return null;
  return (
    <button onClick={() => cart.setOpen(true)} data-testid="button-cart-mobile"
      className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-2xl bg-[#1E1E1E] px-5 py-3.5 text-white shadow-xl md:hidden">
      <span className="flex items-center gap-3">
        <span key={cart.pulse} className="pv-pop relative">
          <ShoppingBag className="h-5 w-5" />
          <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-[#76BCF3] px-1 text-[11px] font-bold text-[#1E1E1E]">{cart.count}</span>
        </span>
        <span className="font-semibold">Кошик</span>
      </span>
      <span className="font-semibold tabular">{uah(cart.subtotal)}</span>
    </button>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-[#1E1E1E] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:px-6">
        <div>
          <Logo tone="white" className="h-16 w-auto" />
          <p className="mt-5 max-w-xs text-sm text-white/60">Піцерія з характером. Печемо щодня зі свіжих продуктів і привозимо гарячою.</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#76BCF3]">Меню</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {categories.map((c) => <li key={c.id}>{c.name}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#76BCF3]">Клієнтам</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {navLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#76BCF3]">Контакти</h3>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#76BCF3]" />Пн – Нд: {SITE.hours}</li>
            <li><a href={SITE.phoneHref} className="flex gap-2 font-semibold text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#76BCF3]" />{SITE.phone}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#76BCF3]" />{SITE.address}</li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#76BCF3]" />{SITE.email}</li>
          </ul>
          <div className="mt-5 flex gap-2">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Instagram className="h-4 w-4" /></a>
            <a href={SITE.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Send className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-2 px-4 py-5 text-xs text-white/40 md:flex-row md:px-6">
          <span>© {new Date().getFullYear()} Povalchuk. Усі права захищені.</span>
          <span>Демо-версія сайту: меню та контакти тестові</span>
        </div>
      </div>
    </footer>
  );
}
