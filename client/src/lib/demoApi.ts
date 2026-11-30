/**
 * Демо-режим для статичного хостингу (GitHub Pages), де немає сервера.
 * Замовлення зберігаються в браузері (localStorage), ціни рахуються з меню так само, як на сервері.
 * Статус замовлення в демо сам просувається з часом, щоб було видно, як працює відстеження.
 */
import { createOrderSchema, type OrderItem } from "@shared/schema";
import { products, priceOf, deliveryFeeFor } from "@shared/menu";

export const STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === "1";

const KEY = "pv-demo-orders";
type DemoOrder = Record<string, unknown> & { id: number; createdAt: string; items: string; deliveryType: string; total: number };

function load(): DemoOrder[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function save(list: DemoOrder[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* приватний режим — ігноруємо */ }
}
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

function demoStatus(createdAt: string) {
  const min = (Date.now() - new Date(createdAt).getTime()) / 60000;
  if (min < 1) return "new";
  if (min < 3) return "cooking";
  if (min < 6) return "delivering";
  return "done";
}

export async function demoFetch(method: string, url: string, data?: unknown): Promise<Response> {
  if (method === "POST" && url === "/api/orders") {
    const parsed = createOrderSchema.safeParse(data);
    if (!parsed.success) return json(400, { message: parsed.error.issues[0]?.message ?? "Помилка даних" });
    const d = parsed.data;
    if (d.deliveryType === "delivery" && (!d.address || d.address.length < 5)) return json(400, { message: "Вкажіть адресу доставки" });
    const items: OrderItem[] = [];
    for (const it of d.items) {
      const p = products.find((x) => x.id === it.productId);
      if (!p) return json(400, { message: "Позицію не знайдено" });
      const v = p.variants?.find((x) => x.id === it.variantId) ?? p.variants?.[0];
      items.push({ productId: p.id, variantId: v?.id, name: p.name, variantLabel: v?.label, price: priceOf(p, v?.id), qty: it.qty });
    }
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const deliveryFee = deliveryFeeFor(subtotal, d.deliveryType);
    const list = load();
    const order: DemoOrder = {
      id: (list.at(-1)?.id ?? 0) + 1,
      customerName: d.customerName, phone: d.phone, deliveryType: d.deliveryType,
      address: d.deliveryType === "delivery" ? d.address ?? null : null,
      deliveryTime: d.deliveryTime || null, paymentMethod: d.paymentMethod, comment: d.comment || null,
      items: JSON.stringify(items), subtotal, deliveryFee, total: subtotal + deliveryFee,
      status: "new", courierId: null, createdAt: new Date().toISOString(),
    };
    save([...list, order]);
    return json(201, order);
  }
  const m = url.match(/^\/api\/orders\/(\d+)\/status$/);
  if (method === "GET" && m) {
    const o = load().find((x) => x.id === Number(m[1]));
    if (!o) return json(404, { message: "Замовлення не знайдено" });
    return json(200, { id: o.id, status: demoStatus(o.createdAt), deliveryType: o.deliveryType, total: o.total, items: JSON.parse(o.items), createdAt: o.createdAt });
  }
  return json(404, { message: "Не знайдено" });
}
