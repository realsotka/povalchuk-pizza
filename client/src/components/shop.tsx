import { useState } from "react";
import { Link } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useCart, uah, imgSrc, findProduct, lineKey } from "@/lib/cart";
import { priceOf, minPrice, deliveryFeeFor, FREE_DELIVERY_FROM, type Product } from "@shared/menu";
import type { Order } from "@shared/schema";
import { SITE } from "@shared/site";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Minus, Plus, ShoppingBag, Flame, Sparkles, Star, X, ArrowLeft, CheckCircle2, Loader2, Trash2 } from "lucide-react";

const badgeMap = {
  new: { label: "Новинка", cls: "bg-[#76BCF3] text-[#1E1E1E]", Icon: Sparkles },
  hot: { label: "Гостра", cls: "bg-[#E5484D] text-white", Icon: Flame },
  hit: { label: "Хіт", cls: "bg-[#1E1E1E] text-white", Icon: Star },
};

export function Stepper({ qty, onChange, size = "md", testid }: { qty: number; onChange: (n: number) => void; size?: "sm" | "md"; testid?: string }) {
  const s = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  return (
    <div className="inline-flex items-center rounded-full bg-[#F1F7FD]">
      <button aria-label="Менше" onClick={() => onChange(qty - 1)} data-testid={`${testid}-minus`} className={`${s} grid place-items-center rounded-full hover:bg-[#C7E4F8]`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular" data-testid={`${testid}-qty`}>{qty}</span>
      <button aria-label="Більше" onClick={() => onChange(qty + 1)} data-testid={`${testid}-plus`} className={`${s} grid place-items-center rounded-full hover:bg-[#C7E4F8]`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ProductCard({ p, onChoose }: { p: Product; onChoose: (p: Product) => void }) {
  const cart = useCart();
  const qty = p.variants ? 0 : cart.qtyOf(p.id);
  const b = p.badge ? badgeMap[p.badge] : null;
  return (
    <article className="group flex flex-col" data-testid={`card-product-${p.id}`}>
      <button onClick={() => onChoose(p)} className="relative mx-auto block aspect-square w-full max-w-[290px] overflow-hidden rounded-3xl bg-white min-[420px]:max-w-none" aria-label={p.name}>
        <img src={imgSrc(p.image)} alt={p.name} loading="lazy" width={640} height={640}
          className="h-full w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:rotate-[2deg]" />
        {b && (
          <span className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${b.cls}`}>
            <b.Icon className="h-3.5 w-3.5" />{b.label}
          </span>
        )}
      </button>
      <h3 className="mt-3 text-lg font-bold leading-snug">{p.name}</h3>
      <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <div className="leading-tight">
          <div className="text-xl font-bold tabular" data-testid={`text-price-${p.id}`}>{p.variants ? "від " : ""}{uah(minPrice(p))}</div>
          <div className="text-xs text-muted-foreground">{p.variants ? p.variants.map((v) => v.label).join(" / ") : p.weight}</div>
        </div>
        {p.variants ? (
          <button onClick={() => onChoose(p)} data-testid={`button-choose-${p.id}`}
            className="rounded-full border-2 border-[#76BCF3] px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-[#76BCF3]">
            Обрати
          </button>
        ) : qty > 0 ? (
          <Stepper qty={qty} onChange={(n) => cart.setQty(lineKey(p.id), n)} testid={`stepper-${p.id}`} />
        ) : (
          <button onClick={() => cart.add(p.id)} data-testid={`button-add-${p.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#1E1E1E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black">
            Замовити <ShoppingBag className="h-4 w-4" />
          </button>
        )}
      </div>
    </article>
  );
}

export function ProductDialog({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const cart = useCart();
  const [variant, setVariant] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const v = p?.variants?.find((x) => x.id === variant) ?? p?.variants?.[0];
  const price = p ? priceOf(p, v?.id) : 0;
  return (
    <Dialog open={!!p} onOpenChange={(o) => { if (!o) { onClose(); setVariant(undefined); setQty(1); } }}>
      <DialogContent className="max-w-3xl overflow-hidden rounded-3xl p-0 sm:rounded-3xl">
        {p && (
          <div className="grid md:grid-cols-2">
            <div className="grid place-items-center bg-[#F1F7FD] p-6">
              <img src={imgSrc(p.image)} alt={p.name}
                className={`aspect-square w-full max-w-[340px] object-contain transition-transform duration-500 ${v?.id === "40" ? "scale-100" : p.variants ? "scale-[.86]" : ""}`} />
            </div>
            <div className="flex flex-col p-6 md:p-8">
              <DialogTitle className="font-display text-2xl font-bold">{p.name}</DialogTitle>
              <DialogDescription className="mt-2 text-sm text-muted-foreground">{p.description}</DialogDescription>
              <div className="mt-1 text-xs text-muted-foreground">{v ? v.weight : p.weight}</div>
              {p.variants && (
                <div className="mt-6 grid grid-cols-2 gap-1 rounded-full bg-[#F1F7FD] p-1" role="radiogroup" aria-label="Розмір">
                  {p.variants.map((x) => {
                    const on = x.id === v?.id;
                    return (
                      <button key={x.id} role="radio" aria-checked={on} onClick={() => setVariant(x.id)} data-testid={`button-size-${x.id}`}
                        className={`rounded-full py-2.5 text-sm font-semibold transition-all ${on ? "bg-white shadow-sm" : "text-foreground/70"}`}>
                        {x.label}
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                <Stepper qty={qty} onChange={(n) => setQty(Math.max(1, Math.min(50, n)))} testid="dialog-stepper" />
                <div className="text-2xl font-bold tabular" data-testid="text-dialog-price">{uah(price * qty)}</div>
              </div>
              <button data-testid="button-dialog-add"
                onClick={() => { cart.add(p.id, v?.id, qty); onClose(); setVariant(undefined); setQty(1); }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1E1E] py-3.5 font-semibold text-white hover:bg-black">
                Додати в кошик <ShoppingBag className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

type Step = "cart" | "checkout" | "done";

const fieldCls = "w-full rounded-xl border border-input bg-white px-4 py-3 text-[15px] outline-none transition focus:border-[#76BCF3] focus:ring-2 focus:ring-[#76BCF3]/30";

export function CartSheet() {
  const cart = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [f, setF] = useState({
    customerName: "", phone: "+380", deliveryType: "delivery" as "delivery" | "pickup",
    street: "", house: "", apt: "", when: "asap", time: "", paymentMethod: "cash" as "cash" | "card", comment: "",
  });
  const set = (k: keyof typeof f, v: string) => setF((s) => ({ ...s, [k]: v }));
  const fee = deliveryFeeFor(cart.subtotal, f.deliveryType);
  const left = Math.max(0, FREE_DELIVERY_FROM - cart.subtotal);

  const mut = useMutation({
    mutationFn: async () => {
      const address = [f.street && `вул. ${f.street}`, f.house && `буд. ${f.house}`, f.apt && `кв. ${f.apt}`].filter(Boolean).join(", ");
      const res = await apiRequest("POST", "/api/orders", {
        customerName: f.customerName,
        phone: f.phone,
        deliveryType: f.deliveryType,
        address: f.deliveryType === "delivery" ? address : undefined,
        deliveryTime: f.when === "time" ? f.time : undefined,
        paymentMethod: f.paymentMethod,
        comment: f.comment || undefined,
        items: cart.lines.map((l) => ({ productId: l.productId, variantId: l.variantId, qty: l.qty })),
      });
      return (await res.json()) as Order;
    },
    onSuccess: (o) => { setOrder(o); setStep("done"); cart.clear(); },
    onError: (e: Error) => {
      const m = e.message.replace(/^\d+:\s*/, "");
      try { setError(JSON.parse(m).message); } catch { setError("Не вдалося оформити замовлення. Спробуйте ще раз."); }
    },
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (f.customerName.trim().length < 2) return setError("Вкажіть ваше ім'я");
    if (f.phone.replace(/\D/g, "").length < 12) return setError("Вкажіть номер телефону у форматі +380XXXXXXXXX");
    if (f.deliveryType === "delivery" && (!f.street.trim() || !f.house.trim())) return setError("Вкажіть вулицю та номер будинку");
    if (f.when === "time" && !f.time) return setError("Оберіть час доставки");
    mut.mutate();
  };

  const close = (o: boolean) => {
    cart.setOpen(o);
    if (!o && step === "done") setTimeout(() => { setStep("cart"); setOrder(null); }, 300);
  };

  const times = Array.from({ length: 23 }, (_, i) => {
    const h = 10 + Math.floor((i + 1) / 2), m = (i + 1) % 2 ? "30" : "00";
    return `${String(h).padStart(2, "0")}:${m}`;
  }).filter((t) => t <= "21:30");

  return (
    <Sheet open={cart.open} onOpenChange={close}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-[460px] [&>button]:hidden">
        <div className="flex items-center gap-3 border-b px-5 py-4">
          {step === "checkout" && (
            <button onClick={() => setStep("cart")} aria-label="Назад" data-testid="button-back-cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted"><ArrowLeft className="h-5 w-5" /></button>
          )}
          <SheetTitle className="font-display text-xl font-bold">
            {step === "cart" ? "Кошик" : step === "checkout" ? "Оформлення замовлення" : "Дякуємо!"}
          </SheetTitle>
          <button onClick={() => close(false)} aria-label="Закрити" data-testid="button-close-cart" className="ml-auto grid h-9 w-9 place-items-center rounded-full hover:bg-muted"><X className="h-5 w-5" /></button>
        </div>

        {step === "cart" && (cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[#F1F7FD]"><ShoppingBag className="h-9 w-9 text-[#76BCF3]" /></div>
            <h3 className="mt-5 text-lg font-bold">Кошик поки порожній</h3>
            <p className="mt-1 text-sm text-muted-foreground">Оберіть піцу або щось смачне з меню</p>
            <button onClick={() => close(false)} className="mt-6 rounded-full bg-[#76BCF3] px-6 py-3 text-sm font-semibold">До меню</button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-5">
              {cart.lines.map((l) => {
                const p = findProduct(l.productId)!;
                const v = p.variants?.find((x) => x.id === l.variantId);
                return (
                  <li key={l.key} className="flex gap-3 py-4" data-testid={`row-cart-${l.key}`}>
                    <img src={imgSrc(p.image)} alt="" className="h-20 w-20 shrink-0 rounded-2xl bg-[#F1F7FD] object-contain p-1" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold leading-snug">{p.name}</div>
                          <div className="text-xs text-muted-foreground">{v ? `${v.label}, ${v.weight}` : p.weight}</div>
                        </div>
                        <button aria-label="Видалити" onClick={() => cart.setQty(l.key, 0)} className="text-muted-foreground hover:text-foreground"><Trash2 className="h-4 w-4" /></button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <Stepper size="sm" qty={l.qty} onChange={(n) => cart.setQty(l.key, n)} testid={`cart-stepper-${p.id}`} />
                        <span className="font-semibold tabular">{uah(priceOf(p, l.variantId) * l.qty)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t bg-[#F8FBFE] px-5 py-4">
              {left > 0 ? (
                <div className="mb-4">
                  <div className="text-sm">Ще <b className="tabular">{uah(left)}</b> до безкоштовної доставки</div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#C7E4F8]">
                    <div className="h-full rounded-full bg-[#1E1E1E] transition-all" style={{ width: `${Math.min(100, (cart.subtotal / FREE_DELIVERY_FROM) * 100)}%` }} />
                  </div>
                </div>
              ) : (
                <div className="mb-4 text-sm font-semibold text-[#1F6FB2]">Доставка безкоштовна</div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="text-muted-foreground">Сума</span>
                <span className="text-2xl font-bold tabular" data-testid="text-sheet-subtotal">{uah(cart.subtotal)}</span>
              </div>
              <button onClick={() => setStep("checkout")} data-testid="button-checkout"
                className="mt-4 w-full rounded-full bg-[#1E1E1E] py-3.5 font-semibold text-white hover:bg-black">
                Оформити замовлення
              </button>
            </div>
          </>
        ))}

        {step === "checkout" && (
          <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden" noValidate>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              <div className="grid grid-cols-2 gap-1 rounded-full bg-[#F1F7FD] p-1">
                {(["delivery", "pickup"] as const).map((t) => (
                  <button type="button" key={t} onClick={() => set("deliveryType", t)} data-testid={`button-type-${t}`}
                    className={`rounded-full py-2.5 text-sm font-semibold ${f.deliveryType === t ? "bg-white shadow-sm" : "text-foreground/70"}`}>
                    {t === "delivery" ? "Доставка" : "Самовивіз"}
                  </button>
                ))}
              </div>
              <fieldset className="space-y-3">
                <legend className="mb-2 text-sm font-semibold">Контактні дані</legend>
                <input className={fieldCls} placeholder="Ваше ім'я" value={f.customerName} onChange={(e) => set("customerName", e.target.value)} data-testid="input-name" autoComplete="name" />
                <input className={fieldCls} placeholder="+380" inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} data-testid="input-phone" autoComplete="tel" />
              </fieldset>
              {f.deliveryType === "delivery" ? (
                <fieldset className="space-y-3">
                  <legend className="mb-2 text-sm font-semibold">Адреса доставки</legend>
                  <input className={fieldCls} placeholder="Вулиця" value={f.street} onChange={(e) => set("street", e.target.value)} data-testid="input-street" />
                  <div className="grid grid-cols-2 gap-3">
                    <input className={fieldCls} placeholder="Будинок" value={f.house} onChange={(e) => set("house", e.target.value)} data-testid="input-house" />
                    <input className={fieldCls} placeholder="Квартира" value={f.apt} onChange={(e) => set("apt", e.target.value)} data-testid="input-apt" />
                  </div>
                </fieldset>
              ) : (
                <div className="rounded-2xl bg-[#F1F7FD] p-4 text-sm">Забрати замовлення можна за адресою: <b>{SITE.address}</b></div>
              )}
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">{f.deliveryType === "delivery" ? "Час доставки" : "Час самовивозу"}</legend>
                <div className="flex flex-wrap gap-2">
                  {[["asap", "Якнайшвидше"], ["time", "На певний час"]].map(([k, l]) => (
                    <button type="button" key={k} onClick={() => set("when", k)} data-testid={`button-when-${k}`}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-medium ${f.when === k ? "border-[#76BCF3] bg-[#F1F7FD]" : "border-border"}`}>{l}</button>
                  ))}
                  {f.when === "time" && (
                    <select className={`${fieldCls} mt-1`} value={f.time} onChange={(e) => set("time", e.target.value)} data-testid="select-time">
                      <option value="">Оберіть час</option>
                      {times.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  )}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Оплата</legend>
                <div className="flex flex-wrap gap-2">
                  {[["cash", "Готівкою"], ["card", f.deliveryType === "delivery" ? "Карткою кур'єру" : "Карткою на касі"]].map(([k, l]) => (
                    <button type="button" key={k} onClick={() => set("paymentMethod", k)} data-testid={`button-pay-${k}`}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-medium ${f.paymentMethod === k ? "border-[#76BCF3] bg-[#F1F7FD]" : "border-border"}`}>{l}</button>
                  ))}
                </div>
              </fieldset>
              <textarea className={`${fieldCls} min-h-[84px] resize-none`} placeholder="Коментар до замовлення (необов'язково)" value={f.comment} onChange={(e) => set("comment", e.target.value)} data-testid="input-comment" />
            </div>
            <div className="border-t bg-[#F8FBFE] px-5 py-4">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Товари</span><span className="tabular">{uah(cart.subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Доставка</span><span className="tabular">{fee === 0 ? "безкоштовно" : uah(fee)}</span></div>
                <div className="flex items-baseline justify-between pt-1"><span className="font-semibold">До сплати</span><span className="text-2xl font-bold tabular" data-testid="text-checkout-total">{uah(cart.subtotal + fee)}</span></div>
              </div>
              {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700" role="alert" data-testid="text-error">{error}</p>}
              <button type="submit" disabled={mut.isPending} data-testid="button-submit-order"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1E1E] py-3.5 font-semibold text-white hover:bg-black disabled:opacity-60">
                {mut.isPending && <Loader2 className="h-4 w-4 animate-spin" />}Підтвердити замовлення
              </button>
            </div>
          </form>
        )}

        {step === "done" && order && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[#C7E4F8]"><CheckCircle2 className="h-10 w-10 text-[#1F6FB2]" /></div>
            <h3 className="mt-5 font-display text-2xl font-bold" data-testid="text-order-number">Замовлення №{order.id} прийнято</h3>
            <p className="mt-2 text-sm text-muted-foreground">Менеджер зателефонує вам найближчим часом для підтвердження. Сума: <b className="text-foreground">{uah(order.total)}</b></p>
            <Link href={`/order/${order.id}`} onClick={() => close(false)} data-testid="link-track-order"
              className="mt-6 rounded-full bg-[#1E1E1E] px-6 py-3 text-sm font-semibold text-white">Відстежити замовлення</Link>
            <button onClick={() => close(false)} className="mt-3 text-sm font-medium text-[#1F6FB2]">Повернутися до меню</button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
