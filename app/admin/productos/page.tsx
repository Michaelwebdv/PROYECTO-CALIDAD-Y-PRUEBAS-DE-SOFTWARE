import { SellerCatalog } from "@/components/admin/SellerCatalog";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Catálogo del vendedor" };

export default function SellerProductsPage() {
  return <SellerCatalog />;
}
