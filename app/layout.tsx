import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { loadContent } from "@/lib/loadContent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const content = loadContent();

export const metadata: Metadata = {
  title: content.business_name,
  description: content.tagline || `Welcome to ${content.business_name}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
