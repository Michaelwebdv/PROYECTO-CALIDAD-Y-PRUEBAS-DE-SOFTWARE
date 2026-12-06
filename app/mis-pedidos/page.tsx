import type { Metadata } from "next";
import { OrderHistory } from "@/components/checkout/OrderHistory";

export const metadata: Metadata = { title: "Mis pedidos" };

export default function OrdersPage() {
  return <OrderHistory />;
}
