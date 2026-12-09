import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INDOVA — Industrial Knowledge Transfer Platform",
  description: "Smart bridge for industrial knowledge transfer and localization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <body className="antialiased">{children}</body>
    </html>
  );
}
