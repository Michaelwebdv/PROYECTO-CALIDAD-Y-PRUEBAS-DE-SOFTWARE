"use client";

import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/data/products";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";

export function YapeDemo({ total }: { total: number }) {
  const [generated, setGenerated] = useState(false);

  return (
    <div className="mt-4 rounded-md border border-[#e5d9eb] bg-[#faf6fc] p-4 sm:p-5">
      <p className="text-sm font-semibold text-[#4e2463]">Yape de demostración</p>
      <p className="mt-1 text-sm leading-6 text-neutral-700">El QR contiene el monto de la simulación y no admite pagos reales.</p>
      {generated ? (
        <figure className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center" aria-live="polite">
          <QRCodeSVG
            value={`PeruShop | Yape DEMO | PEN ${total.toFixed(2)} | SIN COBRO`}
            title="Código QR de demostración de Yape"
            size={144}
            marginSize={4}
            className="h-auto max-w-full rounded-sm"
          />
          <figcaption className="text-sm text-neutral-700">
            Monto simulado <strong className="block text-xl text-neutral-950">{formatPrice(total)}</strong>
          </figcaption>
        </figure>
      ) : (
        <Button onClick={() => setGenerated(true)} className="mt-4 rounded-md">Generar QR de prueba</Button>
      )}
    </div>
  );
}
