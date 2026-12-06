import type { Product } from "@/types";

const image = "/images/catalogo-maniquies.png";
const positions = [
  "0% 0%", "33.333% 0%", "66.666% 0%", "100% 0%",
  "0% 25%", "33.333% 25%", "66.666% 25%", "100% 25%",
  "0% 50%", "33.333% 50%", "66.666% 50%", "100% 50%",
  "0% 75%", "33.333% 75%", "66.666% 75%", "100% 75%",
  "0% 100%", "33.333% 100%", "66.666% 100%", "100% 100%",
];

const base: Omit<Product, "image" | "imagePosition">[] = [
  { id: "1", slug: "vestido-lino-marfil", name: "Vestido de Algodón Marfil", description: "Vestido de manga corta y corte suelto, cómodo para los días de calor.", price: 59, category: "Mujer", subcategory: "Vestidos", sizes: ["XS", "S", "M", "L"], colors: ["Marfil", "Negro"], stock: 12, tags: ["Nuevo"] },
  { id: "2", slug: "blazer-sastrero-noche", name: "Casaca Ligera Azul Noche", description: "Casaca ligera con cierre frontal y puños elásticos. Fácil de combinar con un polo y jeans.", price: 89, category: "Hombre", subcategory: "Casacas", sizes: ["S", "M", "L", "XL"], colors: ["Azul noche", "Negro"], stock: 9, tags: [] },
  { id: "3", slug: "chompa-alpaca-camel", name: "Chompa de Punto Camel", description: "Chompa de punto con cuello redondo, de corte cómodo para usar sobre un polo.", price: 69, category: "Mujer", subcategory: "Tejidos", sizes: ["S", "M", "L"], colors: ["Camel", "Crema"], stock: 16, tags: ["Nuevo"] },
  { id: "4", slug: "sobrecamisa-olivo", name: "Sobrecamisa Olivo", description: "Sobrecamisa de algodón con botones, bolsillos delanteros y corte recto.", price: 75, category: "Hombre", subcategory: "Camisas", sizes: ["S", "M", "L", "XL"], colors: ["Olivo", "Arena"], stock: 22, tags: [] },
  { id: "5", slug: "vestido-cruzado-borgona", name: "Vestido Casual Borgoña", description: "Vestido ligero de manga corta con lazo en la cintura, ideal para el día a día.", price: 55, originalPrice: 75, category: "Mujer", subcategory: "Vestidos", sizes: ["XS", "S", "M", "L"], colors: ["Borgoña", "Negro"], stock: 8, tags: ["Oferta"] },
  { id: "6", slug: "tote-cuero-cacao", name: "Bolso de Lona Cacao", description: "Bolso de lona con dos asas largas y espacio para llevar los útiles o las compras pequeñas.", price: 35, category: "Accesorios", subcategory: "Bolsos", sizes: ["Única"], colors: ["Cacao", "Negro"], stock: 11, tags: [] },
  { id: "7", slug: "camisa-denim-clasica", name: "Camisa Denim Clásica", description: "Camisa de denim ligero con botones y corte recto. Úsala abierta sobre un polo o abotonada.", price: 65, category: "Hombre", subcategory: "Camisas", sizes: ["S", "M", "L", "XL"], colors: ["Denim", "Índigo"], stock: 18, tags: [] },
  { id: "8", slug: "abrigo-lana-negro", name: "Casaca Negra con Capucha", description: "Casaca casual con cierre, capucha y bolsillos delanteros para los días frescos.", price: 89, originalPrice: 119, category: "Mujer", subcategory: "Casacas", sizes: ["S", "M", "L"], colors: ["Negro", "Camel"], stock: 6, tags: ["Oferta"] },
  { id: "9", slug: "zapatillas-costa-blancas", name: "Zapatillas de Lona Blancas", description: "Zapatillas casuales de lona con pasadores y suela de goma.", price: 69, category: "Accesorios", subcategory: "Calzado", sizes: ["36", "37", "38", "39", "40", "41", "42"], colors: ["Blanco", "Arena"], stock: 25, tags: ["Nuevo"] },
  { id: "10", slug: "top-punto-negro", name: "Polo Negro de Manga Larga", description: "Polo básico de algodón acanalado, fácil de combinar con jeans o una falda.", price: 29, category: "Mujer", subcategory: "Polos", sizes: ["XS", "S", "M", "L"], colors: ["Negro", "Crema"], stock: 30, tags: [] },
  { id: "11", slug: "chompa-trenzada-crudo", name: "Chompa Trenzada Crudo", description: "Chompa tejida con trenzas, cuello redondo y puños acanalados.", price: 75, category: "Hombre", subcategory: "Tejidos", sizes: ["S", "M", "L", "XL"], colors: ["Crudo", "Gris"], stock: 14, tags: ["Nuevo"] },
  { id: "12", slug: "vestido-satin-salvia", name: "Vestido Casual Verde Salvia", description: "Vestido midi de algodón y manga corta. Su corte sencillo es cómodo para caminar y salir.", price: 49, originalPrice: 65, category: "Mujer", subcategory: "Vestidos", sizes: ["XS", "S", "M", "L"], colors: ["Salvia", "Champán"], stock: 10, tags: ["Oferta"] },
  { id: "13", slug: "casaca-gamuza-cafe", name: "Casaca de Gabardina Café", description: "Casaca de algodón con cuello camisero, de corte recto para usar a diario.", price: 85, category: "Hombre", subcategory: "Casacas", sizes: ["S", "M", "L", "XL"], colors: ["Café", "Negro"], stock: 7, tags: [] },
  { id: "14", slug: "camisa-popelina-blanca", name: "Camisa Blanca de Algodón", description: "Camisa de manga larga con botones y corte relajado, fácil de usar con jeans.", price: 49, category: "Mujer", subcategory: "Camisas", sizes: ["XS", "S", "M", "L"], colors: ["Blanco", "Celeste"], stock: 24, tags: [] },
  { id: "15", slug: "botas-altas-cacao", name: "Botines Casuales Cacao", description: "Botines bajos con pasadores y suela plana, pensados para caminar a diario.", price: 99, category: "Accesorios", subcategory: "Calzado", sizes: ["36", "37", "38", "39", "40"], colors: ["Cacao", "Negro"], stock: 8, tags: ["Nuevo"] },
  { id: "16", slug: "sweater-merino-borgona", name: "Polera Básica Borgoña", description: "Polera de algodón con cuello redondo y puños elásticos, cómoda para los días frescos.", price: 55, category: "Hombre", subcategory: "Poleras", sizes: ["S", "M", "L", "XL"], colors: ["Borgoña", "Carbón"], stock: 17, tags: [] },
  { id: "17", slug: "traje-relajado-arena", name: "Conjunto de Buzo Arena", description: "Conjunto de polera y jogger de felpa ligera, cómodo para salir o descansar.", price: 105, category: "Mujer", subcategory: "Conjuntos", sizes: ["S", "M", "L"], colors: ["Arena", "Tabaco"], stock: 5, tags: ["Nuevo"] },
  { id: "18", slug: "polo-pima-negro", name: "Polo de Algodón Negro", description: "Polo de manga corta con cuello clásico y botones, fácil de combinar a diario.", price: 39, category: "Hombre", subcategory: "Polos", sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Blanco", "Olivo"], stock: 35, tags: [] },
  { id: "19", slug: "falda-plisada-cacao", name: "Falda Midi Cacao", description: "Falda de algodón con corte en A y largo midi, fácil de combinar con un polo básico.", price: 49, originalPrice: 69, category: "Mujer", subcategory: "Faldas", sizes: ["XS", "S", "M", "L"], colors: ["Cacao", "Negro"], stock: 13, tags: ["Oferta"] },
  { id: "20", slug: "cartera-estructurada-negra", name: "Bolso Cruzado Negro", description: "Bolso de nailon con cierre y correa para llevar el celular y las llaves.", price: 39, category: "Accesorios", subcategory: "Bolsos", sizes: ["Única"], colors: ["Negro", "Borgoña"], stock: 10, tags: ["Nuevo"] },
];

export const products: Product[] = base.map((product, index) => ({
  ...product,
  image,
  imagePosition: positions[index],
}));

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug);

export function getProductPhoto(product: Product, color?: string): Pick<Product, "image" | "imagePosition"> {
  const original = products.find((item) => item.id === product.id);
  if (original && color === original.colors[1]) {
    return { image: "/images/catalogo-colores.png", imagePosition: original.imagePosition };
  }
  if (product.id === "18" && color === "Olivo") {
    return { image: "/images/polo-olivo.png", imagePosition: "" };
  }
  return { image: product.image, imagePosition: product.imagePosition };
}

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", minimumFractionDigits: Number.isInteger(price) ? 0 : 2 }).format(price);
