import type { Express } from "express";
import type { Server } from "node:http";
import { storage } from "./storage";
import { createOrderSchema, type OrderItem } from "@shared/schema";
import { products, priceOf, deliveryFeeFor } from "@shared/menu";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Створення замовлення з сайту. Ціни рахуються на сервері з меню, а не з клієнта.
  app.post("/api/orders", async (req, res) => {
    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Помилка даних" });
    }
    const d = parsed.data;
    if (d.deliveryType === "delivery" && (!d.address || d.address.length < 5)) {
      return res.status(400).json({ message: "Вкажіть адресу доставки" });
    }
    const items: OrderItem[] = [];
    for (const it of d.items) {
      const p = products.find((x) => x.id === it.productId);
      if (!p) return res.status(400).json({ message: "Позицію не знайдено" });
      const v = p.variants?.find((x) => x.id === it.variantId) ?? p.variants?.[0];
      items.push({
        productId: p.id,
        variantId: v?.id,
        name: p.name,
        variantLabel: v?.label,
        price: priceOf(p, v?.id),
        qty: it.qty,
      });
    }
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const deliveryFee = deliveryFeeFor(subtotal, d.deliveryType);
    const order = await storage.createOrder({
      customerName: d.customerName,
      phone: d.phone,
      deliveryType: d.deliveryType,
      address: d.deliveryType === "delivery" ? d.address ?? null : null,
      deliveryTime: d.deliveryTime || null,
      paymentMethod: d.paymentMethod,
      comment: d.comment || null,
      items: JSON.stringify(items),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      status: "new",
      courierId: null,
      createdAt: new Date().toISOString(),
    });
    res.status(201).json(order);
  });

  // Публічний статус замовлення для клієнта (без персональних даних)
  app.get("/api/orders/:id/status", async (req, res) => {
    const o = await storage.getOrder(Number(req.params.id));
    if (!o) return res.status(404).json({ message: "Замовлення не знайдено" });
    res.json({
      id: o.id,
      status: o.status,
      deliveryType: o.deliveryType,
      total: o.total,
      items: JSON.parse(o.items),
      createdAt: o.createdAt,
    });
  });

  return httpServer;
}
