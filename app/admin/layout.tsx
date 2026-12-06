"use client";

import { useStore } from "@/hooks/use-store";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { demoRole } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (demoRole !== undefined && demoRole !== "admin") router.replace("/login");
  }, [demoRole, router]);

  if (demoRole !== "admin") {
    return <p role="status" className="section-shell py-12 text-center text-neutral-600">Comprobando la sesión de demostración…</p>;
  }

  return children;
}
