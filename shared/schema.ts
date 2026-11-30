import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { z } from "zod";

// Замовлення з сайту. Позиції зберігаються як JSON-текст (SQLite не має масивів).
export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  deliveryType: text("delivery_type").notNull(), // delivery | pickup
  address: text("address"),
  deliveryTime: text("delivery_time"), // null = якнайшвидше
  paymentMethod: text("payment_method").notNull(), // cash | card
  comment: text("comment"),
  items: text("items").notNull(), // JSON OrderItem[]
  subtotal: integer("subtotal").notNull(),
  deliveryFee: integer("delivery_fee").notNull(),
  total: integer("total").notNull(),
  status: text("status").notNull().default("new"), // new | cooking | delivering | done | cancelled
  courierId: integer("courier_id"),
  createdAt: text("created_at").notNull(),
});

export type Order = typeof orders.$inferSelect;

export const orderItemInput = z.object({
  productId: z.string(),
  variantId: z.string().optional(),
  qty: z.number().int().min(1).max(50),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, "Вкажіть ім'я").max(60),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{10,18}$/, "Вкажіть коректний номер телефону"),
  deliveryType: z.enum(["delivery", "pickup"]),
  address: z.string().trim().max(200).optional(),
  deliveryTime: z.string().trim().max(20).optional(),
  paymentMethod: z.enum(["cash", "card"]),
  comment: z.string().trim().max(400).optional(),
  items: z.array(orderItemInput).min(1, "Кошик порожній"),
});

export type CreateOrder = z.infer<typeof createOrderSchema>;

export type OrderItem = {
  productId: string;
  variantId?: string;
  name: string;
  variantLabel?: string;
  price: number;
  qty: number;
};
