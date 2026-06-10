import "./globals.css";

import TopBar from "@/components/layout/TopBar";
import MainHeader from "@/components/layout/MainHeader";
import Navbar from "@/components/layout/Navbar";
import NewsTicker from "@/components/layout/NewsTicker";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ACS Consultancy | NGO Registration & Compliance Services",
  description:
    "Trust Registration, Society Registration, Section 8 Company, 12A Registration, 80G Registration, CSR-1 Registration, NGO Darpan, FCRA & Compliance Services.",
  keywords: [
    "NGO Registration",
    "Trust Registration",
    "Society Registration",
    "Section 8 Company",
    "12A Registration",
    "80G Registration",
    "CSR-1 Registration",
    "NGO Darpan",
    "FCRA Registration",
    "ACS Consultancy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 overflow-x-hidden">

        {/* Top Information Bar */}
        <TopBar />

        {/* Main Header */}
        <MainHeader />

        {/* Navigation */}
        <Navbar />

        {/* Running News */}
        <NewsTicker />

        {/* Main Content */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* WhatsApp Floating Button */}
        <WhatsAppButton />

        {/* Footer */}
        <Footer />

      </body>
    </html>
  );
}