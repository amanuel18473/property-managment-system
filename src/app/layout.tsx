import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
<<<<<<< HEAD
import QueryProvider from "@/components/providers/QueryProvider";
=======
import { Toaster } from "react-hot-toast";
import QueryProvider from "@/components/query-provider";
>>>>>>> 69fd6a0b6c0d9506e3c88526020204ef7c302822

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trust-property-management.vercel.app"),
  title:
    "Trust Property Management | Rent & Buy Real Estate | Rent & Buy Property",
  description:
    "Discover and manage properties effortlessly with Trust Property Management – a modern, responsive platform for renting, buying, and listing real estate.",
  icons: {
    icon: "/globe.svg",
  },

  keywords: [
    "Property Management",
    "Real Estate",
    "Rent Homes",
    "Buy Property",
    "Trust Technologies",
    "Real Estate Platform",
    "Apartments",
    "Houses for Rent",
  ],
  authors: [{ name: "Trust Technologies Dev Team" }],
  creator: "Trust Technologies",
  robots: "index, follow",
  openGraph: {
    title: "Trust Property Management | Rent & Buy Real Estate",
    description:
      "Browse, filter, and manage properties with a sleek UI and powerful tools.",
    url: "https://trust-property-management.vercel.app",
    siteName: "Trust Property Management",
    images: [
      {
        url: "/images/trust-property-logo.png",
        width: 1200,
        height: 630,
        alt: "Trust Property Management Open Graph Image",
      },
      {
        url: "/images/trust-machinery-logo.png",
        width: 1200,
        height: 630,
        alt: "Trust Machinery Open Graph Image",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
<<<<<<< HEAD
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <QueryProvider>
          {children}
        </QueryProvider>
=======
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Toaster position="top-center" reverseOrder={false} />
        <QueryProvider>{children}</QueryProvider>
>>>>>>> 69fd6a0b6c0d9506e3c88526020204ef7c302822
      </body>
    </html>
  );
}
