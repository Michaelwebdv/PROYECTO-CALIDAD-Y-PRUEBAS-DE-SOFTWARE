import { prisma } from "@/lib/prisma";
import { mapProductoToProduct, type ProductoConRelaciones } from "@/lib/product-mapper";
import type { Product } from "@/types";

const catalogInclude = {
  categoria: true,
  subcategoria: true,
  variantes: true,
} satisfies Parameters<typeof prisma.producto.findMany>[0] extends infer T
  ? T extends { include?: infer I }
    ? I
    : never
  : never;

export async function getCatalogProducts(): Promise<Product[]> {
  const rows = await prisma.producto.findMany({
    where: {
      estadoVisibilidad: true,
      categoria: { activa: true },
    },
    include: catalogInclude,
    orderBy: { createdAt: "asc" },
  });

  return rows.map((row) => mapProductoToProduct(row as ProductoConRelaciones));
}

export async function getCatalogProductBySlug(
  slug: string
): Promise<Product | null> {
  const row = await prisma.producto.findFirst({
    where: {
      slug,
      estadoVisibilidad: true,
    },
    include: catalogInclude,
  });

  if (!row) return null;
  return mapProductoToProduct(row as ProductoConRelaciones);
}
