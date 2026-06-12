import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import MouseGlow from "@/components/MouseGlow";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yazan Kastali — Electrical Engineering Student",
  description:
    "Personal portfolio of Yazan Kastali, an Electrical Engineering student at RIT Dubai. Projects in electronics, embedded systems, digital logic, and AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-white text-[#0B1115]">
        <MouseGlow />
        {children}
      </body>
    </html>
  );
}
