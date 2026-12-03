import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "react-hot-toast";
import { DM_Sans, Manrope, Playfair_Display } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: { default: "GoodTogether — Local good, together.", template: "%s | GoodTogether" },
  description: "Find local community events, lend a hand, and make your neighbourhood a little kinder.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${manrope.variable} ${playfair.variable} min-h-screen bg-paper text-ink font-sans text-[15px] leading-[1.65] transition-colors duration-200 [&_h1]:[font-family:var(--font-manrope)] [&_h2]:[font-family:var(--font-manrope)] [&_h3]:[font-family:var(--font-manrope)] [&_h4]:[font-family:var(--font-manrope)] [&_em]:[font-family:var(--font-playfair)] [&_em]:[font-weight:500] [&_em]:[font-style:italic]`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster position="top-center" toastOptions={{ duration: 3500, style: { borderRadius: "14px", fontSize: "14px" } }} />
        </ThemeProvider>
      </body>
    </html>
  );
}
