import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jobifly.com"),
  title: "Jobifly | Remote Talent from Colombia and LATAM",
  description:
    "Jobifly helps US companies source, vet and onboard remote talent from Colombia and Latin America for technical, sales, operations and support roles.",
  openGraph: {
    title: "Jobifly | Remote Talent from Colombia and LATAM",
    description:
      "Hire vetted bilingual professionals in aligned time zones with Jobifly.",
    url: "https://www.jobifly.com",
    siteName: "Jobifly",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.jobifly.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
