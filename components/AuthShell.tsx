import Link from "next/link";

export function AuthShell({ title, intro, footer, children }: { title: string; intro: string; footer: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid min-h-[720px] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-[url('/images/hero-maniquies.png')] bg-cover bg-right lg:block"><div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" /><div className="absolute bottom-12 left-12 max-w-md text-white"><p className="font-serif text-4xl leading-tight">Tus favoritos en un solo lugar.</p></div></div>
      <div className="flex items-center justify-center px-5 py-16 sm:px-10"><div className="w-full max-w-md"><Link href="/" className="text-sm font-semibold tracking-[.25em]">PERUSHOP</Link><h1 className="mt-10 font-serif text-5xl">{title}</h1><p className="mt-4 text-sm leading-6 text-neutral-500">{intro}</p><div className="mt-8">{children}</div><div className="mt-8 border-t border-neutral-200 pt-6 text-center text-sm text-neutral-600">{footer}</div></div></div>
    </div>
  );
}
