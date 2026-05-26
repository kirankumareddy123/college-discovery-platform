import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "College Finder - Discover & Compare Colleges",
  description:
    "Discover your dream college with College Finder. Search, filter, compare colleges and make informed decisions.",
  keywords: [
    "college",
    "university",
    "discovery",
    "compare",
    "education",
    "India",
  ],
  openGraph: {
    title: "College Finder - Discover & Compare Colleges",
    description:
      "Discover your dream college with College Finder. Search, filter, compare colleges and make informed decisions.",
    url: "https://collegefinder.com",
    siteName: "College Finder",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
