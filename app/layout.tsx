import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Les Gardiennes de la Liberté — Édition 2026",
  description:
    "Une journée de mémoire, de culture et de transmission le 14 août 2026 à Nanterre : conférence, exposition Fanm Vanyan, associations et espace enfants.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
