export const adminDemoEmail = "admin@perushop.pe";

export function getBuyerReturnPath(): string {
  const next = new URLSearchParams(window.location.search).get("next");
  return next === "/mis-pedidos" || next === "/checkout" ? next : "/";
}
