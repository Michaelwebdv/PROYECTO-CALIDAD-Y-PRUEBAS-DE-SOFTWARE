"use client";

import { formatPrice } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { orderStoragePrefix, paymentLabels, readDemoOrders, type DemoOrder } from "@/lib/demo-orders";
import { ChevronDown, Package } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const orderDate = new Intl.DateTimeFormat("es-PE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Lima",
});
const actionClass = "inline-flex min-h-11 items-center bg-neutral-950 px-5 text-sm font-medium text-white hover:bg-[#79543b]";

export function OrderHistory() {
  const { buyerEmail, demoRole } = useStore();

  return (
    <div className="section-shell max-w-4xl py-12 sm:py-16">
      <h1 className="font-serif text-4xl sm:text-5xl">Mis pedidos</h1>
      {buyerEmail ? (
        <BuyerOrders key={buyerEmail} email={buyerEmail} />
      ) : demoRole === undefined ? (
        <p role="status" className="mt-5 text-neutral-600">Cargando sesión…</p>
      ) : (
        <div className="mt-8 border border-neutral-200 bg-[#f7f4ef] p-6 sm:p-8">
          <p className="mb-4">Inicia sesión como comprador para consultar tus pedidos.</p>
          <Link href="/login?next=/mis-pedidos" className={actionClass}>Iniciar sesión</Link>
        </div>
      )}
    </div>
  );
}

function BuyerOrders({ email }: { email: string }) {
  const [orders, setOrders] = useState<DemoOrder[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    function loadOrders() {
      try {
        setOrders(readDemoOrders(email));
        setError(false);
      } catch {
        setOrders(undefined);
        setError(true);
      }
    }
    const frame = window.requestAnimationFrame(loadOrders);
    const prefix = orderStoragePrefix(email);
    function syncOrders(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(prefix)) loadOrders();
    }
    window.addEventListener("storage", syncOrders);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", syncOrders);
    };
  }, [email]);

  return (
    <>
      <p className="mt-3 break-words text-neutral-600">Compras de demostración de <strong>{email}</strong> en este navegador.</p>
      {error && <p role="alert" className="mt-6 text-red-800">No se pudo leer el historial de este navegador.</p>}
      {!orders && !error && <p role="status" className="mt-6 text-neutral-600">Cargando pedidos…</p>}
      {orders?.length === 0 && (
        <div className="mt-8 border border-neutral-200 bg-[#f7f4ef] p-6 sm:p-8">
          <Package aria-hidden="true" className="mb-4" />
          <h2 className="font-serif text-2xl">Todavía no tienes pedidos</h2>
          <Link href="/productos" className={`mt-5 ${actionClass}`}>Explorar productos</Link>
        </div>
      )}
      {!!orders?.length && (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <details key={order.code} className="group rounded-md border border-neutral-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-5 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                  <p className="font-semibold">Pedido {order.code}</p>
                  <time dateTime={order.createdAt} className="mt-1 block text-sm text-neutral-600">{orderDate.format(new Date(order.createdAt))}</time>
                </div>
                <span className="flex shrink-0 items-center gap-2 font-semibold">
                  {formatPrice(order.total)} <ChevronDown size={17} aria-hidden="true" className="group-open:rotate-180" />
                </span>
              </summary>
              <div className="border-t border-neutral-200 p-4 sm:p-5">
                <p className="mb-3 text-sm text-neutral-600">Pago simulado · {paymentLabels[order.payment]}</p>
                <ul className="divide-y divide-neutral-200">
                  {order.lines.map((line, index) => (
                    <li key={index} className="flex justify-between gap-4 py-3">
                      <div>
                        <p className="font-medium">{line.name}</p>
                        <p className="mt-1 text-sm text-neutral-600">{line.size} · {line.color} · Cantidad {line.quantity}</p>
                      </div>
                      <p className="shrink-0 text-sm">{formatPrice(line.unitPrice * line.quantity)}</p>
                    </li>
                  ))}
                </ul>
                <dl className="mt-3 space-y-2 border-t border-neutral-200 pt-3 text-sm">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
                  <div className="flex justify-between"><dt>Envío</dt><dd>{order.shipping ? formatPrice(order.shipping) : "Gratis"}</dd></div>
                  <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
                </dl>
              </div>
            </details>
          ))}
        </div>
      )}
    </>
  );
}
