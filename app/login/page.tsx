"use client";

import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useStore } from "@/hooks/use-store";
import { adminDemoEmail, getBuyerReturnPath } from "@/lib/demo-account";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const adminDemoPassword = "PeruShop2026!";

export default function LoginPage() {
  const [error, setError] = useState("");
  const { demoRole, startDemoSession, notify } = useStore();
  const router = useRouter();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const password = String(data.get("password") ?? "");
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) {
      setError("Revisa el correo y usa una contraseña de al menos 6 caracteres.");
      return;
    }

    const isAdmin = email === adminDemoEmail;
    if (isAdmin && password !== adminDemoPassword) {
      setError("La contraseña de la cuenta admin de demostración es incorrecta.");
      return;
    }
    if (!startDemoSession(isAdmin ? { role: "admin" } : { role: "buyer", email })) {
      setError("No se pudo iniciar la sesión de demostración en este navegador.");
      return;
    }

    setError("");
    notify(isAdmin ? "Sesión de vendedor iniciada" : "Sesión de comprador iniciada");
    router.replace(isAdmin ? "/admin/productos" : getBuyerReturnPath());
  }

  return (
    <AuthShell
      title="Bienvenido de nuevo"
      intro="Inicia sesión para acceder a la tienda o al panel del vendedor."
      footer={<>¿Aún no tienes cuenta? <Link href="/registro" className="font-semibold text-black underline">Crear cuenta</Link></>}
    >
      <form onSubmit={submit} className="space-y-5">
        <Input name="email" type="email" autoComplete="username" label="Correo electrónico" placeholder="tu@correo.com" required />
        <Input name="password" type="password" autoComplete="current-password" label="Contraseña" placeholder="Mínimo 6 caracteres" required minLength={6} />
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <Button type="submit" fullWidth disabled={demoRole === undefined}>Iniciar sesión</Button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">Para consultar tus pedidos de demostración, vuelve a ingresar con el mismo correo.</p>
      <div className="mt-6 border border-neutral-200 bg-[#f7f4ef] p-4 text-sm text-neutral-700">
        <p className="font-semibold text-neutral-950">Cuenta admin de demostración</p>
        <p className="mt-2">Correo <span className="font-medium">{adminDemoEmail}</span></p>
        <p className="mt-1">Contraseña <span className="font-medium">{adminDemoPassword}</span></p>
      </div>
    </AuthShell>
  );
}
