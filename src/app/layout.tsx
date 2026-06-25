import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Place an ad – Adverts.ie",
  description: "Enter your ad details",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
