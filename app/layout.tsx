import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Character OOP Visualizer",
  description: "Class inheritance and polymorphism visualizer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
