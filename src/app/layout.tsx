import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientWrapper from "./ClientWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parallax Site",
  description: "Smooth scroll + animations powered by Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* ✅ Use global semantic colors instead of hardcoding */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg text-text`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
