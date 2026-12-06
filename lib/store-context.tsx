"use client";

import { Toast } from "@/components/ui/Toast";
import { buildProduct, catalogStorageKey, mergeCatalog, readCatalogChanges, validateProduct, type ProductErrors, type ProductFields } from "@/lib/catalog-management";
import type { CartLine, Product } from "@/types";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type DemoRole = "admin" | "buyer";
const demoSessionKey = "perushop-demo-role";
type DemoSession = { role: "admin" } | { role: "buyer"; email?: string };
type NewDemoSession = { role: "admin" } | { role: "buyer"; email: string };

interface StoreContextValue {
  demoRole: DemoRole | null | undefined;
  buyerEmail: string | undefined;
  startDemoSession: (session: NewDemoSession) => boolean;
  endDemoSession: () => boolean;
  products: Product[];
  catalogReady: boolean;
  saveProduct: (fields: ProductFields, editingId?: string, photo?: string) => { product?: Product; errors?: ProductErrors; message?: string };
  cart: CartLine[];
  favorites: string[];
  cartCount: number;
  cartHasStockIssues: boolean;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
  clearCart: () => void;
  notify: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [demoSession, setDemoSession] = useState<DemoSession | null>();
  const demoRole = demoSession === undefined ? undefined : demoSession?.role ?? null;
  const buyerEmail = demoSession?.role === "buyer" ? demoSession.email : undefined;
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [catalogChanges, setCatalogChanges] = useState<Product[]>([]);
  const [catalogReady, setCatalogReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const products = useMemo(() => mergeCatalog(catalogChanges), [catalogChanges]);
  const cartHasStockIssues = useMemo(() => products.some((product) => {
    const quantity = cart.reduce((total, line) => total + (line.productId === product.id ? line.quantity : 0), 0);
    return quantity > product.stock;
  }), [cart, products]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = sessionStorage.getItem(demoSessionKey);
        if (stored === "admin" || stored === "buyer") {
          setDemoSession({ role: stored });
          return;
        }
        const session = JSON.parse(stored ?? "null");
        if (session?.role === "admin") setDemoSession({ role: "admin" });
        else if (session?.role === "buyer" && typeof session.email === "string" && session.email) setDemoSession(session);
        else setDemoSession(null);
      } catch {
        setDemoSession(null);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const startDemoSession = useCallback((session: NewDemoSession) => {
    try {
      sessionStorage.setItem(demoSessionKey, JSON.stringify(session));
      setDemoSession(session);
      return true;
    } catch {
      return false;
    }
  }, []);

  const endDemoSession = useCallback(() => {
    try {
      sessionStorage.removeItem(demoSessionKey);
      setDemoSession(null);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    function syncCatalog() {
      try {
        setCatalogChanges(readCatalogChanges());
      } catch {
        setCatalogChanges([]);
      }
      setCatalogReady(true);
    }

    const frame = window.requestAnimationFrame(syncCatalog);
    const handleStorage = (event: StorageEvent) => {
      if (event.key === catalogStorageKey || event.key === null) syncCatalog();
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setCart(JSON.parse(localStorage.getItem("perushop-cart") ?? "[]"));
        setFavorites(JSON.parse(localStorage.getItem("perushop-favorites") ?? "[]"));
      } catch {
        localStorage.removeItem("perushop-cart");
        localStorage.removeItem("perushop-favorites");
      } finally {
        setHydrated(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("perushop-cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem("perushop-favorites", JSON.stringify(favorites));
  }, [favorites, hydrated]);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const saveProduct = useCallback<StoreContextValue["saveProduct"]>((fields, editingId, photo) => {
    if (demoRole !== "admin") return { message: "Inicia sesión como vendedor para guardar productos." };

    try {
      const changes = readCatalogChanges();
      const catalog = mergeCatalog(changes);
      const existing = editingId ? catalog.find((product) => product.id === editingId) : undefined;
      if (editingId && !existing) return { message: "Ya no se encuentra el producto que estás editando." };

      const result = validateProduct(fields, catalog, editingId);
      if (!result.fields) return { errors: result.errors };

      const product = buildProduct(result.fields, existing, photo);
      const next = [product, ...changes.filter((item) => item.id !== product.id)];
      localStorage.setItem(catalogStorageKey, JSON.stringify(next));
      setCatalogChanges(next);
      notify(existing ? "Producto actualizado satisfactoriamente" : "Producto registrado satisfactoriamente");
      return { product };
    } catch (error) {
      if (error instanceof DOMException && error.name === "QuotaExceededError") {
        return { message: "El navegador se quedó sin espacio. Prueba con una foto más pequeña." };
      }
      return { message: "No se pudo guardar el producto en este navegador." };
    }
  }, [demoRole, notify]);

  const addToCart = useCallback((product: Product, size?: string, color?: string, quantity = 1) => {
    if (product.stock < 1) return;
    const inCart = cart.reduce((total, line) => total + (line.productId === product.id ? line.quantity : 0), 0);
    const added = Math.min(quantity, product.stock - inCart);
    if (added < 1) {
      notify("Ya agregaste las unidades disponibles de este producto");
      return;
    }
    const selectedSize = size ?? product.sizes[0];
    const selectedColor = color ?? product.colors[0];
    const key = `${product.id}-${selectedSize}-${selectedColor}`;
    setCart((current) => {
      const currentTotal = current.reduce((total, line) => total + (line.productId === product.id ? line.quantity : 0), 0);
      const amount = Math.min(added, product.stock - currentTotal);
      if (amount < 1) return current;
      const line = current.find((item) => item.key === key);
      if (line) return current.map((item) => item.key === key ? { ...item, quantity: item.quantity + amount } : item);
      return [...current, { key, productId: product.id, size: selectedSize, color: selectedColor, quantity: amount }];
    });
    notify(`${product.name} se agregó al carrito`);
  }, [cart, notify]);

  const removeFromCart = useCallback((key: string) => {
    setCart((current) => current.filter((item) => item.key !== key));
    notify("Producto eliminado del carrito");
  }, [notify]);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((current) => {
      const line = current.find((item) => item.key === key);
      if (!line) return current;
      const stock = products.find((product) => product.id === line.productId)?.stock ?? 0;
      const otherUnits = current.reduce((total, item) => total + (item.productId === line.productId && item.key !== key ? item.quantity : 0), 0);
      if (quantity > line.quantity && quantity + otherUnits > stock) return current;
      return current.map((item) => item.key === key ? { ...item, quantity } : item);
    });
  }, [products]);

  const toggleFavorite = useCallback((product: Product) => {
    setFavorites((current) => {
      const exists = current.includes(product.id);
      notify(exists ? "Eliminado de favoritos" : "Guardado en favoritos");
      return exists ? current.filter((id) => id !== product.id) : [...current, product.id];
    });
  }, [notify]);

  const value = useMemo(() => ({
    demoRole,
    buyerEmail,
    startDemoSession,
    endDemoSession,
    products,
    catalogReady,
    saveProduct,
    cart,
    favorites,
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    cartHasStockIssues,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleFavorite,
    isFavorite: (productId: string) => favorites.includes(productId),
    clearCart: () => setCart([]),
    notify,
  }), [demoRole, buyerEmail, startDemoSession, endDemoSession, products, catalogReady, saveProduct, cart, favorites, cartHasStockIssues, addToCart, removeFromCart, updateQuantity, toggleFavorite, notify]);

  return <StoreContext.Provider value={value}>{children}<Toast message={toast} /></StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore debe utilizarse dentro de StoreProvider");
  return context;
}
