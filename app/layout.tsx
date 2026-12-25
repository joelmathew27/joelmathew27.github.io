import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Joel Mathew | Engineering Portfolio",
  description: "Texas A&M engineering student exploring embedded systems, digital electronics, cybersecurity, and software. Projects, skills, and résumé.",
};

export const viewport: Viewport = { themeColor: "#012346" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={jetBrainsMono.variable}>{children}</body>
    </html>
  );
}
