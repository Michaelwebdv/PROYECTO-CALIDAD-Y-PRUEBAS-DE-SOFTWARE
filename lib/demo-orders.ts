export const paymentLabels = {
  tarjeta: "Tarjeta",
  yape: "Yape / Plin",
  transferencia: "Transferencia",
};

export type PaymentMethod = keyof typeof paymentLabels;

export interface DemoOrder {
  code: string;
  createdAt: string;
  payment: PaymentMethod;
  lines: {
    name: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
}

export function orderStoragePrefix(email: string): string {
  return `perushop-order:${encodeURIComponent(email.toLowerCase())}:`;
}

export function saveDemoOrder(email: string, order: DemoOrder) {
  localStorage.setItem(orderStoragePrefix(email) + order.code, JSON.stringify(order));
}

export function readDemoOrders(email: string): DemoOrder[] {
  const prefix = orderStoragePrefix(email);
  return Object.keys(localStorage)
    .filter((key) => key.startsWith(prefix))
    .flatMap((key) => {
      try {
        const order = JSON.parse(localStorage.getItem(key) ?? "null") as DemoOrder | null;
        return order && Array.isArray(order.lines) && Number.isFinite(Date.parse(order.createdAt)) ? [order] : [];
      } catch {
        return [];
      }
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
