import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "@/app/components/app-providers";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CardioCheck | Cardiovascular information", template: "%s · CardioCheck" },
  description: "A simple, guided way to explore cardiovascular health information.",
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
