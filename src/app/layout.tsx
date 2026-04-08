import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fix & Flip Loans | Fast Real Estate Investment Financing",
  description:
    "Finance your next fix and flip deal with speed and confidence. Fund up to 90% purchase + 100% renovation. Close in as little as 48 hours.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
