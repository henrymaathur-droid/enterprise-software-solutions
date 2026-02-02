import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Enterprise Software Solutions | Microsoft Licensing Optimization",
  description: "Stop overpaying Microsoft. We audit your licenses, find the waste, and cut your spend by 20-25%. 1,000+ reviews at 4.9 stars. Trusted by the U.S. Navy and BP.",
  keywords: "Microsoft licensing, M365 optimization, Azure cost reduction, Dynamics 365 licensing, Microsoft partner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
