import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "@/app/components/app-providers";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CardioCheck | Cardiovascular information", template: "%s · CardioCheck" },
  description: "Explore how CardioCheck categorizes a hypothetical set of cardiovascular measurements. Informational use only; not a diagnosis or personal risk estimate.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
