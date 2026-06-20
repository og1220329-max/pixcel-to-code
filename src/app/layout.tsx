import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pixcel To Code | Digital Agency - Software Development",
  description:
    "Transforming Ideas Into Powerful Digital Products. We build websites, applications, and automation systems that help businesses scale faster.",
  keywords: [
    "web development",
    "mobile apps",
    "software agency",
    "UI/UX design",
    "business automation",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "Pixcel To Code | Digital Agency",
    description:
      "We build websites, applications, and automation systems that help businesses scale faster.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-primary text-light antialiased">
        {children}
      </body>
    </html>
  );
}
