"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// previews of platforms that only ship light; the ecommerce marketplace is one (DESIGN.md, Experience)
const LIGHT_ONLY = ["/templates/ecommerce-01/preview"];

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const pathname = usePathname();

  return (
    <NextThemesProvider {...props} forcedTheme={LIGHT_ONLY.includes(pathname) ? "light" : undefined}>
      {children}
    </NextThemesProvider>
  );
}
