"use client";

import { useStore } from "@/hooks/use-store";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export function SignOutButton({
  children = "Cerrar sesión",
  className,
  onSignOut,
}: {
  children?: ReactNode;
  className?: string;
  onSignOut?: () => void;
}) {
  const { endDemoSession, notify } = useStore();
  const router = useRouter();

  function signOut() {
    if (!endDemoSession()) {
      notify("No se pudo cerrar la sesión de demostración.");
      return;
    }
    onSignOut?.();
    router.replace("/login");
  }

  return (
    <button type="button" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={signOut} className={className}>
      {children}
    </button>
  );
}
