import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Time Travel Interface",
  description: "Futuristic timeline experience",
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