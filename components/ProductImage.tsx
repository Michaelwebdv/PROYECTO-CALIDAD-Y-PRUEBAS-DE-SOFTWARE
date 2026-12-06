import type { Product } from "@/types";
import { Package } from "lucide-react";

// The source image is 1122 × 1402 pixels, divided into 4 columns and 5 rows.
const tileAspectRatio = (1122 / 4) / (1402 / 5);

interface ProductImageProps {
  product: Pick<Product, "name" | "image" | "imagePosition">;
  className?: string;
  priority?: boolean;
}

export function ProductImage({ product, className = "" }: ProductImageProps) {
  if (!product.image) {
    return (
      <div role="img" aria-label={`Sin foto de ${product.name}`} className={`grid place-items-center bg-[#eee7dc] text-neutral-600 ${className}`}>
        <div className="flex flex-col items-center gap-2 px-2 text-center text-xs"><Package size={28} strokeWidth={1.25} aria-hidden="true" />Sin foto</div>
      </div>
    );
  }

  if (!product.imagePosition) {
    return (
      <div
        role="img"
        aria-label={product.name}
        className={`bg-[#eae4dc] bg-contain bg-center bg-no-repeat ${className}`}
        style={{ backgroundImage: `url("${product.image}")` }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={product.name}
      className={`grid place-items-center overflow-hidden bg-[#eae4dc] ${className}`}
      style={{ containerType: "size" }}
    >
      <div
        className="bg-no-repeat"
        style={{
          aspectRatio: tileAspectRatio,
          width: `min(100cqw, calc(100cqh * ${tileAspectRatio}))`,
          backgroundImage: `url(${product.image})`,
          backgroundPosition: product.imagePosition,
          backgroundSize: "400% 500%",
        }}
      />
    </div>
  );
}
