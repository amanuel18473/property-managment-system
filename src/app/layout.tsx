import type { Metadata } from "next";
import { Poppins, Sarabun, Inter, Roboto } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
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
        url: "/images/trust-property-logo1.png",
        width: 1200,
        height: 630,
        alt: "Trust Property Management Open Graph Image",
      },
      {
        url: "/images/trust-machinery-logo1.png",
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
      <body className={`bg-background text-foreground`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
