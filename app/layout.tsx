import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NightShift",
  description: "A full-screen ambient music player app designed for late night coding sessions with Apple glassmorphism aesthetic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen w-screen overflow-hidden bg-black select-none">
        {children}
      </body>
    </html>
  );
}
