import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import { PortfolioMotionProvider } from "@/components/PortfolioMotionProvider";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0F0E47",
};

export const metadata: Metadata = {
  title: "Tanbin Ahamed Bhuyan | CSE Student & Web Application Developer",
  description:
    "Personal developer portfolio of Tanbin Ahamed Bhuyan — Computer Science and Engineering student at BAIUST, aspiring competitive programmer, web application developer, and BAIUST CSE Fest 2025 Hackathon winner.",
  keywords: [
    "Tanbin Ahamed Bhuyan",
    "Developer Portfolio",
    "BAIUST CSE",
    "Competitive Programming",
    "Web Application Developer",
    "Next.js",
    "Django",
    "C++",
  ],
  authors: [{ name: "Tanbin Ahamed Bhuyan" }],
  openGraph: {
    title: "Tanbin Ahamed Bhuyan — Developer Portfolio",
    description:
      "CSE Student at BAIUST | Aspiring Competitive Programmer | Web Application Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-[family-name:var(--font-inter)] antialiased bg-[#0F0E47] text-[#F4F5FB] selection:bg-[#505081] selection:text-white">
        <PortfolioMotionProvider>{children}</PortfolioMotionProvider>
      </body>
    </html>
  );
}
