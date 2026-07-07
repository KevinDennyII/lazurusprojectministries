import type { Metadata } from "next";
import { Archivo_Black, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const heading = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Lazarus Project | Father–Son Biblical Manhood Journey",
    template: "%s | The Lazarus Project",
  },
  description:
    "Helping young men rise into biblical manhood through Courage, Discipline, Faith, and Integrity.",
  metadataBase: new URL("https://www.lazarusprojectministries.org"),
  openGraph: {
    title: "The Lazarus Project",
    description:
      "A father and son journey into biblical manhood.",
    siteName: "Lazarus Project Ministries",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
