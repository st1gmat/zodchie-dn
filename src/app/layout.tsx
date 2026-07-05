import type { Metadata } from "next";
import { Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Manrope reads crisper than Geist and has full Cyrillic — nicer for Russian UI.
// Keeps the --font-geist-sans variable name so the Tailwind theme mapping and
// existing markup don't need to change.
const geistSans = Manrope({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Сантехника | Магазин сантехники и сантехнического оборудования",
  description:
    "Сантехника, смесители, душевые кабины, унитазы и оборудование для дома. Большой выбор, доставка, консультация специалиста.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}