import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoreProvider } from "@/lib/store-context";

export const metadata: Metadata = {
  title: { default: "PeruShop | Ropa para todos los días", template: "%s | PeruShop" },
  description: "Ropa casual y accesorios a precios accesibles. Descubre polos, camisas, casacas y más en PeruShop.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <StoreProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
