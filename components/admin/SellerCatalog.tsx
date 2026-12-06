"use client";

import { ProductImage } from "@/components/ProductImage";
import { SignOutButton } from "@/components/SignOutButton";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { productCategories, type ProductErrors, type ProductFields } from "@/lib/catalog-management";
import { prepareProductPhoto, productPhotoFormats } from "@/lib/product-photo";
import type { Product } from "@/types";
import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

const emptyFields: ProductFields = { name: "", price: "", stock: "", category: "" };
const controlClass = "min-h-11 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 outline-none focus:border-[#79543b] aria-invalid:border-red-700";

export function SellerCatalog() {
  const { products, catalogReady, saveProduct } = useStore();
  const [editing, setEditing] = useState<Product>();
  const [fields, setFields] = useState(emptyFields);
  const [errors, setErrors] = useState<ProductErrors>({});
  const [message, setMessage] = useState<string>();
  const [savedProduct, setSavedProduct] = useState<Product>();
  const [photo, setPhoto] = useState<string>();
  const [photoError, setPhotoError] = useState<string>();
  const [preparingPhoto, setPreparingPhoto] = useState(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const photoRequest = useRef(0);

  function resetPhoto() {
    photoRequest.current += 1;
    setPhoto(undefined);
    setPhotoError(undefined);
    setPreparingPhoto(false);
    if (photoInput.current) photoInput.current.value = "";
  }

  async function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    const request = ++photoRequest.current;
    setPreparingPhoto(true);
    setPhotoError(undefined);
    setMessage(undefined);
    setSavedProduct(undefined);
    try {
      const prepared = await prepareProductPhoto(file);
      if (request === photoRequest.current) setPhoto(prepared);
    } catch (error) {
      if (request !== photoRequest.current) return;
      setPhotoError(error instanceof Error ? error.message : "No se pudo preparar la foto.");
      input.value = "";
    } finally {
      if (request === photoRequest.current) setPreparingPhoto(false);
    }
  }

  function updateField(field: keyof ProductFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setMessage(undefined);
    setSavedProduct(undefined);
  }

  function startEditing(product: Product) {
    resetPhoto();
    setEditing(product);
    setFields({ name: product.name, price: String(product.price), stock: String(product.stock), category: product.category });
    setErrors({});
    setMessage(undefined);
    setSavedProduct(undefined);
    nameInput.current?.focus();
  }

  function resetForm() {
    resetPhoto();
    setEditing(undefined);
    setFields(emptyFields);
    setErrors({});
    setMessage(undefined);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preparingPhoto) return;
    const result = saveProduct(fields, editing?.id, photo);
    if (!result.product) {
      setErrors(result.errors ?? {});
      setMessage(result.message);
      const invalidField = result.errors && Object.keys(result.errors)[0];
      if (invalidField) {
        event.currentTarget.querySelector<HTMLElement>(`[name="${invalidField}"]`)?.focus();
      }
      return;
    }
    resetForm();
    setSavedProduct(result.product);
  }

  const orderedProducts = [...products].sort((a, b) => a.name.localeCompare(b.name, "es"));
  const photoPreview = {
    name: fields.name.trim() || "Foto del producto",
    image: photo ?? editing?.image ?? "",
    imagePosition: photo === undefined ? editing?.imagePosition ?? "" : "",
  };

  return (
    <div className="section-shell py-10 sm:py-14">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl">Catálogo del vendedor</h1>
          <p className="mt-3 text-neutral-600">Registra productos y actualiza sus fotos, precios y existencias.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/productos" className="inline-flex min-h-11 items-center rounded-md border border-neutral-300 px-4 text-sm font-medium hover:border-neutral-950">Ver catálogo público</Link>
          <SignOutButton className="min-h-11 rounded-md px-3 text-sm font-medium text-neutral-700 underline hover:text-black" />
        </div>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
        <section className="rounded-lg border border-neutral-200 bg-[#f7f4ef] p-5 sm:p-6">
          <h2 className="font-serif text-2xl">{editing ? "Editar producto" : "Registrar producto"}</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">Modo demostración. Los cambios se guardan en este navegador.</p>
          <form onSubmit={submit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="productName" className="mb-1.5 block text-sm font-medium">Nombre</label>
              <input ref={nameInput} id="productName" name="name" required maxLength={100} value={fields.name} onChange={(event) => updateField("name", event.target.value)} autoComplete="off" placeholder="Ej. Polo básico terracota" className={controlClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? "productName-error" : undefined} />
              {errors.name && <p id="productName-error" className="mt-1 text-sm text-red-800">{errors.name}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="price" className="mb-1.5 block text-sm font-medium">Precio (S/)</label>
                <input id="price" name="price" required inputMode="decimal" value={fields.price} onChange={(event) => updateField("price", event.target.value)} placeholder="39.90" className={controlClass} aria-invalid={!!errors.price} aria-describedby={errors.price ? "price-error" : undefined} />
                {errors.price && <p id="price-error" className="mt-1 text-sm text-red-800">{errors.price}</p>}
              </div>
              <div>
                <label htmlFor="stock" className="mb-1.5 block text-sm font-medium">Stock</label>
                <input id="stock" name="stock" required inputMode="numeric" value={fields.stock} onChange={(event) => updateField("stock", event.target.value)} placeholder="15" className={controlClass} aria-invalid={!!errors.stock} aria-describedby={errors.stock ? "stock-error" : undefined} />
                {errors.stock && <p id="stock-error" className="mt-1 text-sm text-red-800">{errors.stock}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="category" className="mb-1.5 block text-sm font-medium">Categoría</label>
              <select id="category" name="category" required value={fields.category} onChange={(event) => updateField("category", event.target.value)} className={controlClass} aria-invalid={!!errors.category} aria-describedby={errors.category ? "category-error" : undefined}>
                <option value="">Selecciona una categoría</option>
                {productCategories.map((category) => <option key={category}>{category}</option>)}
              </select>
              {errors.category && <p id="category-error" className="mt-1 text-sm text-red-800">{errors.category}</p>}
            </div>
            <div>
              <label htmlFor="productPhoto" className="mb-1.5 block text-sm font-medium">{photoPreview.image ? "Cambiar foto" : "Foto del producto (opcional)"}</label>
              {photoPreview.image && <ProductImage product={photoPreview} className="mb-2 aspect-square w-36 rounded-md" />}
              <input
                ref={photoInput}
                id="productPhoto"
                name="photo"
                type="file"
                accept={productPhotoFormats}
                onChange={selectPhoto}
                className={`${controlClass} text-sm file:mr-2 file:rounded-sm file:border-0 file:bg-neutral-100 file:px-2 file:py-1`}
                aria-describedby="photo-help"
              />
              <p id="photo-help" className="mt-1 text-sm text-neutral-600">JPG, PNG o WebP de hasta 10 MB.</p>
              {preparingPhoto && <p role="status" className="mt-1 text-sm text-neutral-700">Preparando foto…</p>}
              {photoError && <p role="alert" className="mt-1 text-sm text-red-800">{photoError}</p>}
              {photo && <button type="button" disabled={preparingPhoto} onClick={resetPhoto} className="min-h-11 text-sm font-medium underline disabled:opacity-50">Descartar foto seleccionada</button>}
            </div>
            {message && <p role="alert" className="text-sm text-red-800">{message}</p>}
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={!catalogReady || preparingPhoto} className="rounded-md">{editing ? "Guardar cambios" : "Guardar producto"}</Button>
              {editing && <button type="button" onClick={resetForm} className="min-h-11 px-2 text-sm underline">Cancelar edición</button>}
            </div>
            {savedProduct && (
              <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
                <Link href={`/productos/${savedProduct.slug}`} className="font-medium underline">Ver {savedProduct.name} en la tienda</Link>
              </p>
            )}
          </form>
        </section>

        <section className="overflow-hidden rounded-lg border border-neutral-200">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-4 py-4 sm:px-5">
            <h2 className="font-serif text-2xl">Productos del catálogo</h2>
            <span aria-live="polite" className="text-sm text-neutral-600">{products.length} productos</span>
          </div>
          <ul className="divide-y divide-neutral-200">
            {orderedProducts.map((product) => (
              <li key={product.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
                <ProductImage product={product} className="size-14 shrink-0 rounded-sm" />
                <div className="min-w-0 flex-1">
                  <Link href={`/productos/${product.slug}`} className="break-words font-medium hover:underline">{product.name}</Link>
                  <p className="mt-1 text-sm text-neutral-600">{product.category} · {formatPrice(product.price)} · {product.stock === 0 ? "Agotado" : `Stock: ${product.stock}`}</p>
                </div>
                <button type="button" disabled={!catalogReady} aria-label={`Editar ${product.name}`} onClick={() => startEditing(product)} className="min-h-11 rounded-md border border-neutral-300 px-4 text-sm hover:border-neutral-950 disabled:opacity-50">Editar</button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
