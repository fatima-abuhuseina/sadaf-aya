import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-muslim-serif",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-muslim-sans",
  display: "swap",
});

const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-muslim-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raja Sadaf & Mabrouk Aya · Nikah Invitation",
  description:
    "Raja Sadaf & Mabrouk Aya — Sunday, 24 January 2027 · Rome. Digital Nikah Invitation.",
};

export const viewport: Viewport = {
  themeColor: "#efe7d8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} ${amiri.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
