import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Trees Software - Custom Web & Mobile Development from Uruguay",
  description: "Professional software development company from Uruguay. We transform your ideas into powerful web applications, mobile apps, and SaaS platforms. Expert developers delivering quality solutions worldwide.",
  keywords: "software development, web development, mobile apps, Uruguay, custom software, SaaS, e-commerce",
  authors: [{ name: "Trees Software" }],
  openGraph: {
    title: "Trees Software - Custom Development Solutions",
    description: "Transform your ideas into powerful software solutions with Trees Software from Uruguay",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trees Software - Custom Development Solutions",
    description: "Transform your ideas into powerful software solutions with Trees Software from Uruguay",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
