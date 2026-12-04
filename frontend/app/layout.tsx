import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "@/app/components/app-providers";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CardioCheck | Intelligent cardiovascular insights", template: "%s · CardioCheck" },
  description: "Explore how a machine-learning model classifies a sample from a public cardiovascular dataset. Educational use only.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><AppProviders><SiteHeader />{children}<SiteFooter /></AppProviders></body></html>;
}
