import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bilow — Read deeply. Understand better.",
  description: "A thoughtful home for books, guided learning, and your next idea.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
