import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import Footer from "@/components/Footer";
import CopyScript from "@/components/CopyScript";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Alya Dev Trip API — Docs, SDKs & Guides",
    template: "%s · Alya Dev Trip",
  },
  description:
    "Documentation Alya Dev Trip × HotelDZ Tech — hôtels, vols, expériences. Comptes API sandbox & production, Postman, OpenAPI et SDKs.",
  keywords: [
    "Alya Dev Trip",
    "AlyaTrip",
    "HotelDZ Tech",
    "hotel booking API",
    "travel API",
    "OpenAPI",
    "SDK",
  ],
  openGraph: {
    title: "Alya Dev Trip API — Docs, SDKs & Guides",
    description:
      "Docs développeur AlyaTrip — endpoints, Postman, OpenAPI, partenaires hôtels & GDS aériens.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <CopyScript />
        <AppShell>{children}</AppShell>
        <Footer />
      </body>
    </html>
  );
}
