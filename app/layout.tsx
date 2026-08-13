import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NightShift",
  description: "A full-screen ambient lo-fi music player app with liquid glass Apple screen clock and Hindi typography.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="antialiased min-h-screen w-screen overflow-hidden bg-black select-none">
        {children}
      </body>
    </html>
  );
}

