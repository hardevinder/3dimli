// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "3dimli — Discover, Buy & Sell Digital Products",
  description:
    "Buy once, download anytime. Sell for free and pay only when you earn. Instant payouts with full control.",
  icons: {
    // favicon(s)
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },      
      { url: "/3DIMLI_LOGO.svg", type: "image/svg+xml" },
    ],

  },
  
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Background glows */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute left-1/4 top-1/3 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(253,164,175,0.55),rgba(253,164,175,0.0))] blur-2xl" />
          <div className="absolute right-1/4 top-1/2 h-[44rem] w-[44rem] translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(110,231,183,0.45),rgba(110,231,183,0.0))] blur-2xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-transparent" />
        </div>

        <Navbar />
        <main className="pt-2 min-h-[calc(100vh-4rem)]">{children}</main>
      </body>
    </html>
  );
}
