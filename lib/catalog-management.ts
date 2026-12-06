import { products as initialProducts } from "@/data/products";
import type { Category, Product } from "@/types";

export const catalogStorageKey = "perushop-catalog-changes";
export const productCategories: readonly Category[] = ["Mujer", "Hombre", "Accesorios"];

export interface ProductFields {
  name: string;
  price: string;
  stock: string;
  category: string;
}

export type ProductErrors = Partial<Record<keyof ProductFields, string>>;

export function mergeCatalog(changes: Product[]): Product[] {
  const changedIds = new Set(changes.map((product) => product.id));
  return [...changes, ...initialProducts.filter((product) => !changedIds.has(product.id))];
}

export function readCatalogChanges(): Product[] {
  const stored: unknown = JSON.parse(localStorage.getItem(catalogStorageKey) ?? "[]");
  if (!Array.isArray(stored)) throw new Error("El catálogo local no tiene el formato esperado.");
  return stored as Product[];
}

export function validateProduct(fields: ProductFields, catalog: Product[], editingId?: string) {
  const name = fields.name.trim().replace(/\s+/g, " ");
  const priceText = fields.price.trim().replace(",", ".");
  const price = Number(priceText);
  const stockText = fields.stock.trim();
  const stock = Number(stockText);
  const category = productCategories.find((option) => option === fields.category);
  const errors: ProductErrors = {};

  if (!name || name.length > 100) {
    errors.name = "Ingresa un nombre de 1 a 100 caracteres.";
  } else if (/[<>]/.test(name)) {
    errors.name = "Usa un nombre sin etiquetas HTML.";
  } else if (catalog.some((product) => product.id !== editingId && product.name.toLocaleLowerCase("es") === name.toLocaleLowerCase("es"))) {
    errors.name = "El nombre del producto ya existe.";
  }
  if (!/^\d+(\.\d{1,2})?$/.test(priceText) || price <= 0 || !Number.isSafeInteger(Math.round(price * 100))) {
    errors.price = "Ingresa un precio mayor a cero con hasta dos decimales.";
  }
  if (!/^\d+$/.test(stockText) || !Number.isSafeInteger(stock)) {
    errors.stock = "Ingresa un stock entero de cero o más unidades.";
  }
  if (!category) errors.category = "Selecciona una categoría.";

  if (Object.keys(errors).length || !category) return { errors };
  return { fields: { name, price, stock, category } };
}

export function buildProduct(fields: Pick<Product, "name" | "price" | "stock" | "category">, existing?: Product, photo?: string): Product {
  const id = existing?.id ?? `local-${crypto.randomUUID()}`;
  const originalPrice = existing?.originalPrice && existing.originalPrice > fields.price ? existing.originalPrice : undefined;

  return {
    id,
    slug: existing?.slug ?? id,
    description: existing?.description ?? "",
    subcategory: existing?.category === fields.category ? existing.subcategory : fields.category,
    sizes: existing?.sizes ?? ["Única"],
    colors: existing?.colors ?? ["Sin especificar"],
    image: photo ?? existing?.image ?? "",
    imagePosition: photo === undefined ? existing?.imagePosition ?? "" : "",
    tags: existing ? existing.tags.filter((tag) => tag !== "Oferta" || originalPrice !== undefined) : ["Nuevo"],
    originalPrice,
    ...fields,
  };
}
