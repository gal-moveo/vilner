import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "VILNÉR | Handmade Knitted Pieces",
  description: "פריטים סרוגים בעבודת יד | Handmade knitted bags and accessories by the Vilner family. Made in Israel.",
  keywords: ["knitted bags", "handmade", "Israel", "תיקים סרוגים", "עבודת יד", "VILNÉR"],
  openGraph: {
    title: "VILNÉR | Handmade Knitted Pieces",
    description: "Handmade knitted bags and accessories by the Vilner family.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" className="h-full antialiased">
      <body className="min-h-full flex flex-col" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
