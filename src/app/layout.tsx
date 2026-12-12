import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

import { description } from "@/components/marketing/content";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-dm-sans" });
const title = "Contourna | AI manuals, mobile forms and operations analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://contourna.com"),
  title: { default: title, template: "%s | Contourna" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "https://contourna.com", siteName: "Contourna", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={body.variable}>
      <body>{children}</body>
    </html>
  );
}
