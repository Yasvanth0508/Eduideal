import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Providers } from "./providers";
import { typographyCssVariablesText } from "@/styles/typography";
import "./globals.css";
import "katex/dist/katex.min.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Learnova — The Digitalized Learning World | Class 12 CBSE",
  description:
    "Explore interactive concepts, visual learning, formulas, notes, and practice questions designed for CBSE Class 12 students. Powered by EDUiDEAL Academy.",
  icons: {
    icon: [
      { url: "/assets/titlebar-logo.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/assets/titlebar-logo.png",
    shortcut: "/assets/titlebar-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <style
          id="eduideal-centralized-typography"
          dangerouslySetInnerHTML={{ __html: typographyCssVariablesText }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-black selection:bg-[#C0222E] selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
