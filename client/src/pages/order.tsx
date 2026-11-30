import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { uah } from "@/lib/cart";
import { SITE } from "@shared/site";
import type { OrderItem } from "@shared/schema";
import { ClipboardCheck, ChefHat, Bike, PackageCheck, XCircle, Store } from "lucide-react";

type Status = { id: number; status: string; deliveryType: string; total: number; items: OrderItem[]; createdAt: string };

export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const q = useQuery<Status>({ queryKey: ["/api/orders", id, "status"], refetchInterval: 10000 });
  const pickup = q.data?.deliveryType === "pickup";
  const steps = [
    { key: "new", label: "Прийнято", Icon: ClipboardCheck },
    { key: "cooking", label: "Готується", Icon: ChefHat },
    { key: "delivering", label: pickup ? "Готове до видачі" : "Кур'єр у дорозі", Icon: pickup ? Store : Bike },
    { key: "done", label: pickup ? "Видано" : "Доставлено", Icon: PackageCheck },
  ];
  const cur = steps.findIndex((s) => s.key === q.data?.status);
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:py-14">
      {q.isLoading ? (
        <div className="space-y-4"><div className="h-9 w-64 animate-pulse rounded-xl bg-muted" /><div className="h-40 animate-pulse rounded-3xl bg-muted" /></div>
      ) : q.isError || !q.data ? (
        <div className="rounded-3xl bg-[#F1F7FD] p-10 text-center">
          <h1 className="font-display text-2xl font-bold">Замовлення не знайдено</h1>
          <Link href="/" className="mt-4 inline-block font-semibold text-[#1F6FB2]">До меню</Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">Статус оновлюється автоматично</p>
          <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl" data-testid="text-order-title">Замовлення №{q.data.id}</h1>
          {q.data.status === "cancelled" ? (
            <div className="mt-8 flex items-center gap-3 rounded-3xl bg-red-50 p-6 text-red-800"><XCircle className="h-6 w-6" />Замовлення скасовано. Якщо це помилка — зателефонуйте нам: {SITE.phone}</div>
          ) : (
            <ol className="mt-8 grid grid-cols-4 gap-2" data-testid="status-steps">
              {steps.map((s, i) => {
                const done = i <= cur;
                return (
                  <li key={s.key} className="flex flex-col items-center text-center">
                    <div className={`grid h-14 w-14 place-items-center rounded-full transition-colors md:h-16 md:w-16 ${done ? "bg-[#76BCF3] text-[#1E1E1E]" : "bg-muted text-muted-foreground"} ${i === cur ? "ring-4 ring-[#C7E4F8]" : ""}`}>
                      <s.Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span className={`mt-2 text-xs font-semibold md:text-sm ${done ? "" : "text-muted-foreground"}`}>{s.label}</span>
                  </li>
                );
              })}
            </ol>
          )}
          <div className="mt-10 rounded-3xl border p-6">
            <h2 className="mb-3 font-bold">Склад замовлення</h2>
            <ul className="divide-y text-sm">
              {q.data.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-4 py-2.5">
                  <span>{it.name}{it.variantLabel ? `, ${it.variantLabel}` : ""} × {it.qty}</span>
                  <span className="tabular">{uah(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t pt-3 font-bold"><span>Разом</span><span className="tabular">{uah(q.data.total)}</span></div>
          </div>
        </>
      )}
    </main>
  );
}
