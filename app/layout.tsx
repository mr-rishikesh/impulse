import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Impulse Branding Solutions | Civil Contracting & Print Branding",
    template: "%s | Impulse Branding Solutions",
  },
  description:
    "From civil construction to LED signage, Impulse Branding offers complete Civil Contracting and Print Branding Solutions for every business need.",
  metadataBase: new URL("https://impulsebranding.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
