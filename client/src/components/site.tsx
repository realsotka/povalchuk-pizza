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

function useScrolled(px = 24) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const on = () => setV(window.scrollY > px);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [px]);
  return v;
}

function useGoToCategory() {
  const [location, navigate] = useLocation();
  return (id: CategoryId) => {
    const go = () => document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth" });
    if (location !== "/") { navigate("/"); setTimeout(go, 80); } else go();
  };
}

/** Липка шапка: логотип, навігація, телефон, кошик + рядок категорій. */
export function Header({ active }: { active?: CategoryId | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const cart = useCart();
  const goCat = useGoToCategory();
  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${scrolled ? "border-[#D9E9F6] bg-white/90 backdrop-blur-md" : "border-transparent bg-white/70 backdrop-blur-sm"}`}>
      <div className={`mx-auto flex max-w-[1280px] items-center gap-4 px-4 transition-[padding] duration-300 md:px-6 ${scrolled ? "py-2" : "py-3 md:py-4"}`}>
        <Link href="/" data-testid="link-home" className="shrink-0" aria-label="Povalchuk — на головну">
          <Logo className={`w-auto transition-[height] duration-300 ${scrolled ? "h-10 md:h-11" : "h-12 md:h-14"}`} />
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          <button onClick={() => goCat("pizza")} data-testid="link-nav-menu" className="tab-line px-3 py-2 text-sm text-foreground/80 transition-colors hover:text-[#1F6FB2]">Меню</button>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} data-testid={`link-nav-${l.href.slice(1)}`}
              className="tab-line px-3 py-2 text-sm text-foreground/80 transition-colors hover:text-[#1F6FB2]">
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={SITE.phoneHref} data-testid="link-phone" className="ml-auto hidden items-center gap-2 text-sm font-medium tabular transition-colors hover:text-[#1F6FB2] md:flex lg:ml-6">
          <Phone className="h-4 w-4" strokeWidth={1.75} />{SITE.phone}
        </a>
        <button onClick={() => cart.setOpen(true)} data-testid="button-cart"
          className="btn-sweep btn-sweep-deep hidden items-center gap-2 border border-[#1F6FB2] px-4 py-2.5 text-sm font-semibold md:inline-flex">
          <span key={cart.pulse} className={cart.pulse ? "pv-pop" : ""}><ShoppingBag className="h-4 w-4" strokeWidth={1.75} /></span>
          Кошик · <span className="tabular" data-testid="text-cart-total">{uah(cart.subtotal)}</span>
          <span className="sr-only" data-testid="text-cart-count">{cart.count}</span>
        </button>
        <div className="ml-auto flex items-center gap-1 md:ml-0 lg:hidden">
          <a href={SITE.phoneHref} aria-label="Подзвонити" data-testid="link-phone-mobile"
            className="grid h-11 w-11 place-items-center text-foreground md:hidden">
            <Phone className="h-5 w-5" strokeWidth={1.75} />
          </a>
          <button onClick={() => setMenuOpen(true)} aria-label="Меню" data-testid="button-menu"
            className="grid h-11 w-11 place-items-center text-foreground">
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          </button>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] px-2 md:px-6">
        <div className="no-scrollbar -mb-px flex items-center gap-1 overflow-x-auto">
          {categories.map((c) => {
            const Icon = catIcon[c.id];
            const on = active === c.id;
            return (
              <button key={c.id} onClick={() => goCat(c.id)} data-testid={`button-cat-${c.id}`} data-on={on}
                className={`tab-line flex shrink-0 items-center gap-2 px-3 py-2.5 text-[13px] font-medium transition-colors md:px-4 ${on ? "text-[#1F6FB2]" : "text-foreground/70 hover:text-[#1F6FB2]"}`}>
                <Icon className="h-4 w-4" strokeWidth={1.6} />
                {c.name}
              </button>
            );
          })}
          <span className="ml-auto hidden shrink-0 items-center gap-2 pr-1 text-xs text-muted-foreground md:flex">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />Щодня {SITE.hours}
            <span className="mx-2 h-3 w-px bg-border" />
            <Truck className="h-3.5 w-3.5" strokeWidth={1.75} />Безкоштовно від {FREE_DELIVERY_FROM} грн
          </span>
        </div>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[300px]">
          <SheetTitle className="sr-only">Меню</SheetTitle>
          <Logo className="mb-8 h-14 w-auto" />
          <nav className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="px-3 py-3 text-base font-medium hover:bg-muted">{l.label}</Link>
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
      className="fade-up fixed inset-x-4 bottom-4 z-40 flex items-center justify-between bg-[#1F6FB2] px-5 py-3.5 text-white shadow-xl md:hidden">
      <span className="flex items-center gap-3">
        <span key={cart.pulse} className="pv-pop relative">
          <ShoppingBag className="h-5 w-5" />
          <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-bold text-[#1F6FB2]">{cart.count}</span>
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
