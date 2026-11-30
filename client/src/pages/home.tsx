import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { categories, products, FREE_DELIVERY_FROM, type CategoryId, type Product } from "@shared/menu";
import { ProductCard, ProductDialog } from "@/components/shop";
import { catIcon } from "@/components/site";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ChefHat, Leaf, MapPin, Timer, ChevronLeft, ChevronRight } from "lucide-react";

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

function Hero() {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState<Promo | null>(null);
  useEffect(() => {
    if (!api) return;
    const on = () => setIdx(api.selectedScrollSnap());
    api.on("select", on);
    const t = setInterval(() => api.scrollNext(), 6500);
    return () => { clearInterval(t); api.off("select", on); };
  }, [api]);
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-3 md:px-6" aria-label="Акції">
      <div className="relative">
        <div className="overflow-hidden rounded-[28px]" ref={ref}>
          <div className="flex">
            {promos.map((p, i) => (
              <div key={p.img} className="relative min-w-0 flex-[0_0_100%]" data-testid={`slide-promo-${i}`}>
                <img src={`./img/${p.img}.webp`} alt="" className={`h-[420px] w-full object-cover md:h-[440px] ${p.pos}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent md:bg-gradient-to-r md:from-white/90 md:via-white/40 md:to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:inset-y-0 md:left-0 md:right-auto md:flex md:max-w-[520px] md:flex-col md:justify-center md:p-14">
                  <span className="inline-flex w-fit rounded-full bg-[#1E1E1E] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{p.kicker}</span>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] md:text-5xl">{p.title}</h2>
                  <div className="mt-2 flex items-baseline gap-3 md:mt-4">
                    <span className="font-display text-5xl font-extrabold text-[#1F6FB2] md:text-7xl">{p.big}</span>
                    {p.small && <span className="text-sm font-medium text-foreground/70 md:text-base">{p.small}</span>}
                  </div>
                  <button onClick={() => setOpen(p)} data-testid={`button-promo-${i}`}
                    className="mt-4 w-fit rounded-full bg-[#1E1E1E] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-black md:mt-7">
                    Дізнатися деталі
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={prev} aria-label="Попередній слайд" className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow md:grid lg:-left-5"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={next} aria-label="Наступний слайд" className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow md:grid lg:-right-5"><ChevronRight className="h-5 w-5" /></button>
        <div className="absolute bottom-4 right-5 flex gap-1.5 md:bottom-6 md:right-8">
          {promos.map((_, i) => (
            <button key={i} aria-label={`Слайд ${i + 1}`} onClick={() => api?.scrollTo(i)}
              className={`h-2 rounded-full transition-all ${i === idx ? "w-7 bg-[#1E1E1E]" : "w-2 bg-[#1E1E1E]/30"}`} />
          ))}
        </div>
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-lg rounded-3xl sm:rounded-3xl">
          {open && (
            <>
              <DialogTitle className="font-display text-2xl font-bold">{open.title}</DialogTitle>
              <DialogDescription asChild>
                <ul className="mt-2 space-y-3 text-[15px] text-foreground/80">
                  {open.details.map((d) => <li key={d} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#76BCF3]" />{d}</li>)}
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
    <section className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-4 gap-y-8 px-4 py-14 md:grid-cols-4 md:px-6 md:py-16">
      {features.map(({ Icon, t, d }) => (
        <div key={t} className="flex flex-col items-center text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-[#F1F7FD]"><Icon className="h-7 w-7 text-[#1F6FB2]" strokeWidth={1.5} /></div>
          <h3 className="mt-4 text-[15px] font-bold md:text-base">{t}</h3>
          <p className="mt-1.5 max-w-[240px] text-xs text-muted-foreground md:text-sm">{d}</p>
        </div>
      ))}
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
      <Features />
      <div className="mx-auto max-w-[1280px] space-y-16 px-4 md:space-y-20 md:px-6">
        {categories.map((c) => {
          const Icon = catIcon[c.id];
          const items = products.filter((p) => p.category === c.id);
          return (
            <section key={c.id} id={`cat-${c.id}`} aria-labelledby={`h-${c.id}`}>
              <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-center md:gap-5">
                <h2 id={`h-${c.id}`} className="flex items-center gap-3 font-display text-3xl font-bold md:text-4xl">
                  <Icon className="h-8 w-8 text-[#76BCF3]" strokeWidth={1.75} />{c.name}
                </h2>
                <p className="text-sm text-muted-foreground">{c.tagline}</p>
              </div>
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 min-[420px]:grid-cols-2 lg:grid-cols-4">
                {items.map((p) => <ProductCard key={p.id} p={p} onChoose={setChosen} />)}
              </div>
            </section>
          );
        })}
      </div>
      <ProductDialog p={chosen} onClose={() => setChosen(null)} />
    </>
  );
}
