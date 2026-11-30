import { useEffect, useState } from "react";
import { categories, products, FREE_DELIVERY_FROM, type CategoryId, type Product } from "@shared/menu";
import { ProductCard, ProductDialog } from "@/components/shop";
import { catIcon } from "@/components/site";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ChefHat, Leaf, MapPin, Timer, ArrowRight } from "lucide-react";
import { Reveal, FishPattern } from "@/components/motion";

type Promo = { img: string; kicker: string; title: string; big: string; small?: string; details: string[]; pos: string };
const promos: Promo[] = [
  {
    img: "banner-2", kicker: "Новинка в меню", title: "Морська колекція", big: "−15%", small: "на перше замовлення",
    pos: "object-[75%_50%]",
    details: [
      "Нові піци «Вершкова з лососем» та «Морська» — зі слабосоленим лососем, креветками й мідіями.",
      "Знижка 15% діє на перше замовлення будь-якої піци з морської колекції.",
      "Акція демонстраційна — умови уточнюються перед запуском.",
    ],
  },
  {
    img: "banner-1", kicker: "Подарунок до свята", title: "Знижка на день народження", big: "10%", small: "на все замовлення",
    pos: "object-[70%_50%]",
    details: [
      "Даруємо знижку 10% на замовлення у ваш день народження та 3 дні до і після нього.",
      "Повідомте оператору про акцію під час підтвердження та майте при собі документ.",
      "Знижка не сумується з іншими акціями.",
    ],
  },
  {
    img: "banner-3", kicker: "Вигідно компанією", title: "Комбо для друзів", big: "до 18%", small: "економії",
    pos: "object-[80%_50%]",
    details: [
      "Дві великі піци, картопля фрі та два лимонади — дешевше, ніж окремо.",
      "Комбо-набори з'являться в меню разом із фінальним асортиментом.",
    ],
  },
];

let firstLoad = true;

function Hero() {
  const [B] = useState(() => (firstLoad ? 2100 : 0));
  useEffect(() => { firstLoad = false; }, []);
  const toMenu = () => document.getElementById("cat-pizza")?.scrollIntoView({ behavior: "smooth" });
  const toPromos = () => document.getElementById("promos")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="relative overflow-hidden" aria-label="Головна">
      <FishPattern opacity={0.16} size={150} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 pb-16 pt-10 md:grid-cols-[1fr_1.05fr] md:gap-8 md:px-6 md:pb-24 md:pt-16">
        <div className="order-2 md:order-1">
          <p className="fade-up text-xs font-semibold uppercase tracking-[0.2em] text-[#1F6FB2]" style={{ ["--d" as string]: `${B + 200}ms` }}>Піцерія · Житомир</p>
          <h1 className="mt-4 font-display text-[44px] leading-[1.04] text-[#1E1E1E] sm:text-[56px] lg:text-[76px]">
            {["Піца, яку", "хочеться", "повторити"].map((l, i) => (
              <span key={l} className="line-mask"><span style={{ ["--d" as string]: `${B + 250 + i * 120}ms` }}>{l}</span></span>
            ))}
          </h1>
          <p className="fade-up mt-5 max-w-md text-lg text-muted-foreground" style={{ ["--d" as string]: `${B + 650}ms` }}>
            Тісто 48 годин, печемо при 400°. Привеземо гарячою до 60 хвилин.
          </p>
          <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: `${B + 800}ms` }}>
            <button onClick={toMenu} data-testid="button-hero-order"
              className="group inline-flex items-center gap-3 bg-[#76BCF3] px-8 py-4 text-[15px] font-semibold text-[#1E1E1E] transition-colors hover:bg-[#5FAEEC]">
              Замовити <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button onClick={toPromos} data-testid="button-hero-promos"
              className="btn-sweep btn-sweep-deep border border-[#1F6FB2] px-6 py-4 text-[15px] font-semibold">
              Акції тижня
            </button>
          </div>
          <dl className="fade-up mt-12 grid max-w-md grid-cols-3 border-t border-[#D9E9F6] pt-6" style={{ ["--d" as string]: `${B + 950}ms` }}>
            {[["48 год", "дозрівання тіста"], ["60 хв", "доставка"], ["500 грн", "безкоштовно від"]].map(([a, b]) => (
              <div key={a}><dt className="font-display text-2xl text-[#1E1E1E] md:text-[28px]">{a}</dt><dd className="mt-1 text-xs text-muted-foreground">{b}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative order-1 md:order-2">
          <div className="block-in absolute inset-y-[4%] left-[22%] right-0 bg-[#C7E4F8]/80" style={{ ["--d" as string]: `${B + 100}ms` }} />
          <div className="hero-pizza-in relative ml-auto mr-[2%] aspect-square w-[84%]" style={{ ["--d" as string]: `${B + 250}ms` }}>
            <img src="./img/pizza-seafood.webp" alt="Піца з морепродуктами" width={640} height={640} className="spin-slow h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(31,111,178,0.25)]" />
          </div>
          <div className="float-y absolute bottom-[4%] left-0 hidden bg-white px-5 py-4 shadow-card sm:block md:left-[2%]">
            <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Новинка</div>
            <div className="mt-1 font-semibold">Морська колекція</div>
            <div className="text-sm text-[#1F6FB2]">−15% на перше замовлення</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Promos() {
  const [open, setOpen] = useState<Promo | null>(null);
  return (
    <section id="promos" className="mx-auto max-w-[1280px] px-4 md:px-6" aria-labelledby="h-promos">
      <Reveal className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F6FB2]">Акції</p>
          <h2 id="h-promos" className="mt-2 font-display text-4xl md:text-5xl">Вигідні пропозиції</h2>
        </div>
      </Reveal>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {promos.map((p, i) => (
          <Reveal key={p.img} delay={i * 110} as="article" className="p-card group flex w-[82%] shrink-0 snap-start flex-col bg-white shadow-card hover:shadow-card-hover md:w-auto" data-testid={`card-promo-${i}`}>
            <div className="relative aspect-[16/9] overflow-hidden">
              <img src={`./img/${p.img}.webp`} alt="" loading="lazy" className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 ${p.pos}`} />
              <span className="absolute left-0 top-4 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">{p.kicker}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl text-[#1F6FB2]">{p.big}</span>
                {p.small && <span className="text-sm text-muted-foreground">{p.small}</span>}
              </div>
              <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
              <button onClick={() => setOpen(p)} data-testid={`button-promo-${i}`}
                className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#1F6FB2]">
                Детальніше <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-lg">
          {open && (
            <>
              <DialogTitle className="font-display text-3xl">{open.title}</DialogTitle>
              <DialogDescription asChild>
                <ul className="mt-2 space-y-3 text-[15px] text-foreground/80">
                  {open.details.map((d) => <li key={d} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#76BCF3]" />{d}</li>)}
                </ul>
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

const features = [
  { Icon: ChefHat, t: "Авторські рецепти", d: "Тісто доходить 48 годин — легке, з хрусткою скоринкою" },
  { Icon: Leaf, t: "Свіжі продукти", d: "Справжня моцарела, овочі щоранку від місцевих фермерів" },
  { Icon: MapPin, t: "Зручне розташування", d: "Ми в центрі міста — швидко довозимо в будь-який район" },
  { Icon: Timer, t: "Швидка доставка", d: `Привеземо гарячою до 60 хвилин. Від ${FREE_DELIVERY_FROM} грн — безкоштовно` },
];

function Features() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-6 md:py-24">
      <div className="grid grid-cols-1 border-y border-[#D9E9F6] sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ Icon, t, d }, i) => (
          <Reveal key={t} delay={i * 90} className={`group flex gap-4 px-2 py-8 sm:px-6 ${i > 0 ? "border-t border-[#D9E9F6] sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""} border-[#D9E9F6]`}>
            <div className="grid h-12 w-12 shrink-0 place-items-center bg-white shadow-card transition-transform duration-500 group-hover:-translate-y-1">
              <Icon className="h-6 w-6 text-[#1F6FB2]" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function Home({ onActive }: { onActive: (c: CategoryId | null) => void }) {
  const [chosen, setChosen] = useState<Product | null>(null);
  useEffect(() => {
    const els = categories.map((c) => document.getElementById(`cat-${c.id}`)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) onActive(vis[0].target.id.replace("cat-", "") as CategoryId);
      },
      { rootMargin: "-120px 0px -55% 0px" },
    );
    els.forEach((e) => obs.observe(e));
    return () => { obs.disconnect(); onActive(null); };
  }, [onActive]);
  return (
    <>
      <Hero />
      <Promos />
      <Features />
      <div className="mx-auto max-w-[1280px] space-y-20 px-4 md:space-y-28 md:px-6">
        {categories.map((c) => {
          const Icon = catIcon[c.id];
          const items = products.filter((p) => p.category === c.id);
          return (
            <section key={c.id} id={`cat-${c.id}`} aria-labelledby={`h-${c.id}`}>
              <Reveal className="mb-8 flex flex-col gap-2 border-b border-[#D9E9F6] pb-5 md:mb-10 md:flex-row md:items-end md:justify-between">
                <h2 id={`h-${c.id}`} className="flex items-center gap-4 font-display text-4xl md:text-5xl">
                  <Icon className="h-7 w-7 text-[#76BCF3]" strokeWidth={1.5} />{c.name}
                </h2>
                <p className="text-sm text-muted-foreground">{c.tagline}</p>
              </Reveal>
              <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {items.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 90} className="flex"><ProductCard p={p} onChoose={setChosen} /></Reveal>)}
              </div>
            </section>
          );
        })}
      </div>
      <ProductDialog p={chosen} onClose={() => setChosen(null)} />
    </>
  );
}
