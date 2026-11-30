import { orders } from "@shared/schema";
import type { Order } from "@shared/schema";
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import { eq, desc } from "drizzle-orm";

const sqlite = new Database("data.db");
sqlite.pragma("journal_mode = WAL");
sqlite.exec(`CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  delivery_type TEXT NOT NULL,
  address TEXT,
  delivery_time TEXT,
  payment_method TEXT NOT NULL,
  comment TEXT,
  items TEXT NOT NULL,
  subtotal INTEGER NOT NULL,
  delivery_fee INTEGER NOT NULL,
  total INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  courier_id INTEGER,
  created_at TEXT NOT NULL
)`);

export const db = drizzle(sqlite);

export type NewOrder = Omit<Order, "id">;

export interface IStorage {
  createOrder(o: NewOrder): Promise<Order>;
  getOrder(id: number): Promise<Order | undefined>;
  listOrders(): Promise<Order[]>;
  updateStatus(id: number, status: string): Promise<Order | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createOrder(o: NewOrder) {
    return db.insert(orders).values(o).returning().get();
  }
  async getOrder(id: number) {
    return db.select().from(orders).where(eq(orders.id, id)).get();
  }
  async listOrders() {
    return db.select().from(orders).orderBy(desc(orders.id)).all();
  }
  async updateStatus(id: number, status: string) {
    return db.update(orders).set({ status }).where(eq(orders.id, id)).returning().get();
  }
}

export const storage = new DatabaseStorage();
