"use client";

import { CategoryCard } from "@/components/CategoryCard";
import { HeroBanner } from "@/components/HeroBanner";
import { ProductGrid } from "@/components/ProductGrid";
import { useStore } from "@/hooks/use-store";
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const { products } = useStore();
  const featured = ["1", "3", "7", "9"].flatMap((id) => {
    const product = products.find((item) => item.id === id);
    return product ? [product] : [];
  });

  return (
    <>
      <HeroBanner />

      <section className="section-shell py-20 sm:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#79543b]">Encuentra tu estilo</p><h2 className="mt-3 font-serif text-4xl sm:text-5xl">Compra por categoría</h2></div>
          <Link href="/productos" className="hidden items-center gap-2 border-b border-black pb-1 text-xs font-semibold uppercase tracking-[0.12em] sm:flex">Ver todo <ArrowRight size={15} /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {[
            { title: "Mujer", subtitle: "Vestidos y básicos", imageId: "17" },
            { title: "Hombre", subtitle: "Polos, camisas y casacas", imageId: "4" },
            { title: "Accesorios", subtitle: "Bolsos y calzado", imageId: "20" },
          ].map(({ title, subtitle, imageId }) => {
            const product = products.find((item) => item.id === imageId && item.category === title)
              ?? products.find((item) => item.category === title);
            return product ? <CategoryCard key={title} title={title} subtitle={subtitle} href={`/productos?categoria=${title}`} product={product} /> : null;
          })}
        </div>
      </section>

      <section className="bg-[#f5f2ed] py-20 sm:py-24">
        <div className="section-shell">
          <div className="mb-10 text-center"><p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#79543b]">Selección PeruShop</p><h2 className="mt-3 font-serif text-4xl sm:text-5xl">Destacados de la semana</h2></div>
          <ProductGrid products={featured} compact />
          <div className="mt-12 text-center"><Link href="/productos" className="inline-flex min-h-12 items-center gap-3 border border-neutral-950 px-7 text-xs font-semibold uppercase tracking-[0.14em] transition hover:bg-black hover:text-white">Explorar colección <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="grid min-h-[650px] lg:grid-cols-2">
        <div className="min-h-[380px] bg-[url('/images/hero-maniquies.png')] bg-cover bg-right sm:min-h-[520px] lg:min-h-full" />
        <div className="flex items-center bg-[#7b5b43] px-7 py-20 text-white sm:px-16 lg:px-20">
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">Nueva colección</p>
            <h2 className="mt-5 font-serif text-5xl leading-[1.02] sm:text-6xl">Básicos fáciles de combinar</h2>
            <p className="mt-7 max-w-lg text-sm leading-7 text-white/80">Polos de algodón, prendas de denim y capas ligeras para salir, estudiar o descansar.</p>
            <Link href="/productos?orden=novedades" className="mt-9 inline-flex items-center gap-3 border-b border-white pb-2 text-xs font-semibold uppercase tracking-[0.15em]">Descubrir novedades <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-28">
        <div className="mb-10 flex items-end justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#9a3d2d]">Hasta 30% menos</p><h2 className="mt-3 font-serif text-4xl sm:text-5xl">Últimas oportunidades</h2></div><Link href="/productos?ofertas=true" className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] sm:flex">Ver ofertas <ArrowRight size={15} /></Link></div>
        <ProductGrid products={products.filter((product) => product.tags.includes("Oferta"))} compact />
      </section>

      <section className="border-y border-neutral-200">
        <div className="section-shell grid divide-y divide-neutral-200 py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[{ icon: Truck, title: "Envío a todo el Perú", text: "Entrega segura a tu puerta" }, { icon: RotateCcw, title: "Cambios sencillos", text: "Hasta 15 días para cambiar" }, { icon: ShieldCheck, title: "Compra protegida", text: "Experiencia segura y transparente" }].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 px-5 py-7 sm:justify-center"><Icon strokeWidth={1.4} /><div><p className="text-sm font-medium">{title}</p><p className="mt-1 text-xs text-neutral-500">{text}</p></div></div>
          ))}
        </div>
      </section>
    </>
  );
}
