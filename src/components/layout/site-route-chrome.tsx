"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export function SiteRouteChrome({
  children,
  locale,
  siteHeader,
  siteFooter,
  dentalClinicHeader,
  dentalClinicFooter,
  hrSystemHeader,
  hrSystemFooter,
}: {
  children: ReactNode;
  locale: Locale;
  siteHeader: ReactNode;
  siteFooter: ReactNode;
  dentalClinicHeader: ReactNode;
  dentalClinicFooter: ReactNode;
  hrSystemHeader: ReactNode;
  hrSystemFooter: ReactNode;
}) {
  const pathname = usePathname();
  const normalizedPathname = pathname.replace(/\/+$/, "");
  const dentalClinicPath =
    locale === "ar" ? "/ar/projects/dental-clinic" : "/projects/dental-clinic";
  const isDentalClinicPage = normalizedPathname === dentalClinicPath;
  const hrSystemPath = locale === "ar" ? "/ar/projects/hr-system" : "/projects/hr-system";
  const isHrSystemPage = normalizedPathname === hrSystemPath;

  const header = isDentalClinicPage
    ? dentalClinicHeader
    : isHrSystemPage
      ? hrSystemHeader
      : siteHeader;
  const footer = isDentalClinicPage
    ? dentalClinicFooter
    : isHrSystemPage
      ? hrSystemFooter
      : siteFooter;

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
