import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AirMap — Breathe Smart. Live Safe.",
  description: "Real-time air quality monitoring powered by AI, advanced sensors, and intelligent environmental analytics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
