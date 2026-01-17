import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

// 1. Load the "Luxury" Serif Font (for Headers)
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair", // We assign it a CSS variable name
  display: "swap",
});

// 2. Load the "Clean" Sans-Serif Font (for Body text)
const lato = Lato({
  weight: ["100", "300", "400", "700", "900"], // Loading multiple weights for design flexibility
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WoodLuxe Homes | Luxury Custom Builders",
  description: "Bespoke custom homes in Surrey & The Fraser Valley. Crafted by Sukhman Singh Sohi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth"> 
      <body
        // 3. Inject the font variables into the body
        className={`${playfair.variable} ${lato.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}