export const productPhotoFormats = "image/jpeg,image/png,image/webp";
const supportedFormats = productPhotoFormats.split(",");
const maxFileSize = 10 * 1024 * 1024;

export async function prepareProductPhoto(file: File): Promise<string> {
  if (!supportedFormats.includes(file.type)) {
    throw new Error("Selecciona una imagen JPG, PNG o WebP.");
  }
  if (file.size > maxFileSize) {
    throw new Error("Selecciona una foto de hasta 10 MB.");
  }

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("No se pudo leer la imagen. Prueba con otro archivo.");
  });
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No se pudo preparar la foto en este navegador.");

    // Keep the catalog small enough for browser-local storage.
    for (const maxSide of [1000, 750, 550]) {
      const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const photo = canvas.toDataURL("image/webp", 0.76);
      if (photo.length <= 180_000) return photo;
    }
    throw new Error("La foto sigue siendo demasiado grande. Prueba con una imagen más pequeña.");
  } finally {
    bitmap.close();
  }
}
