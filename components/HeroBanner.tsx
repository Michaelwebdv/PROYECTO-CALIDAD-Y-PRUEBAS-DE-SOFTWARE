import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#eee6d9] lg:min-h-[min(46vw,760px)]">
      <div className="section-shell relative z-10 flex items-center py-10 sm:py-14 lg:min-h-[min(46vw,760px)] lg:py-16">
        <div className="max-w-md lg:max-w-[43%]">
          <h1 className="animate-fade-up font-serif text-[46px] leading-[1.02] tracking-[-0.04em] text-neutral-950 sm:text-6xl xl:text-[76px]">
            Ropa para todos los días
          </h1>
          <p className="animate-fade-up-delay mt-4 max-w-sm text-sm leading-6 text-neutral-700 sm:text-base sm:leading-7">Polos, camisas, casacas y básicos cómodos a precios accesibles.</p>
          <Link href="/productos" className="animate-fade-up-delay mt-6 inline-flex min-h-12 items-center gap-4 bg-neutral-950 px-7 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#79543b]">
            Comprar ahora <ArrowRight size={17} />
          </Link>
        </div>
      </div>
      <div aria-hidden="true" className="aspect-[5/4] bg-[url('/images/hero-maniquies.png')] bg-cover bg-right sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto lg:bg-center" />
    </section>
  );
}
