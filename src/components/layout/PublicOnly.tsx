"use client";

import { usePathname } from "next/navigation";

export function PublicOnly({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return path === "/admin-login" || path.startsWith("/admin-login/") ? null : children;
}
