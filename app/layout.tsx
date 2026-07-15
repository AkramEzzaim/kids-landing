import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { ButtonHoverInit } from "@/components/layout/button-hover-init";
import { BottomBlur } from "@/components/layout/bottom-blur";
import SmoothScroll from "@/components/layout/smooth-scroll";
import "./globals.css";

// Headings — real Gotham (files in app/fonts). Weights map: Book 400, Medium 500,
// Bold 700, Black 900. Used for display headlines (reference uses Bold/Black, tight).
const gotham = localFont({
  variable: "--font-gotham",
  display: "swap",
  src: [
    { path: "./fonts/Gotham-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Gotham-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Gotham-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Gotham-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Gotham-Black.woff2", weight: "900", style: "normal" },
  ],
});

// Body — Inter 400/500.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bridgeway Design Lab",
  description: "Draft gallery, not production.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${gotham.variable} ${inter.variable}`}>
      <body>
        <ButtonHoverInit />
        <SmoothScroll />
        {children}
        <BottomBlur />
      </body>
    </html>
  );
}
