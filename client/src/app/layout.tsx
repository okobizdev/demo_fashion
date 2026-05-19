import type { Metadata } from "next";
import "./globals.css";
import { jost } from "./font";
import NextTopLoader from "nextjs-toploader";

export const metadata: Metadata = {
  title: "Fashion",
  description: "Anarkali",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jost.className} antialiased`}>
        <NextTopLoader showSpinner={false} color="#D4A373" />
        {children}
      </body>
    </html>
  );
}
