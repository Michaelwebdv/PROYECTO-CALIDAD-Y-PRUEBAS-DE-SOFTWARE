import type { Prisma } from "@prisma/client";
import type { Product } from "@/types";

export type ProductoConRelaciones = Prisma.ProductoGetPayload<{
  include: {
    categoria: true;
    subcategoria: true;
    variantes: true;
  };
}>;

export function mapProductoToProduct(row: ProductoConRelaciones): Product {
  const sizesFromVariants = Array.from(
    new Set(row.variantes.map((v) => v.talla).filter(Boolean))
  );
  const colorsFromVariants = Array.from(
    new Set(row.variantes.map((v) => v.color).filter(Boolean))
  );

  return {
    id: row.id,
    slug: row.slug,
    name: row.nombre,
    description: row.descripcion,
    price: Number(row.precio),
    originalPrice:
      row.precioOriginal !== null ? Number(row.precioOriginal) : undefined,
    category: row.categoria.nombre as Product["category"],
    subcategory: row.subcategoria.nombre as Product["subcategory"],
    sizes: sizesFromVariants.length > 0 ? sizesFromVariants : ["Única"],
    colors: colorsFromVariants.length > 0 ? colorsFromVariants : ["Estándar"],
    stock: row.stockTotal,
    tags: row.etiquetas as Product["tags"],
    image: row.imagenUrl,
    imagePosition: row.imagenPosicion,
  };
}
