import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientWrapper from "@/components/ClientWrapper"; // เดี๋ยวเราจะสร้างไฟล์นี้

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ย้าย Metadata มาไว้ที่นี่ (Server Component เท่านั้น)
export const metadata: Metadata = {
  title: "AMNHScheduler",
  description: "This Schedule is for mine AMNH",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* ส่งต่อให้ ClientWrapper จัดการเรื่อง UI และ Theme */}
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}