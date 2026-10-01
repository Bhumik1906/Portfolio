import type { Metadata } from "next";
import "./globals.css";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "BHUMIK — Video Editor & Creative Web Developer",
  description:
    "Portfolio of Bhumik. Creating things that look good, move well, and work. Specializing in cinematic video editing, motion design, and interactive web development.",
  keywords: [
    "Bhumik",
    "Creative Developer",
    "Video Editor",
    "Motion Designer",
    "3D Web",
    "Interactive Portfolio",
    "Frontend Engineer",
  ],
  authors: [{ name: "Bhumik" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-[#f5f5f5] min-h-screen">
        {children}
      </body>
    </html>
  );
}
