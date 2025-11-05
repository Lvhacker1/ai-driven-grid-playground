import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSS Grid Playground",
  description: "A visual CSS Grid playground with live preview and code generation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
