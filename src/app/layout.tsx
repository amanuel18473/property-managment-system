import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import QueryProvider from "@/components/providers/QueryProvider";
import { MachineryFilterProvider } from "@/context/machinery-filter-provider";
import { AuthProvider } from "@/context/auth-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "700"],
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} bg-background text-foreground`}
      >
        <Toaster position="top-center" reverseOrder={false} />

        <div className="font-poppins">
          <AuthProvider>
            <QueryProvider>
              <MachineryFilterProvider>{children}</MachineryFilterProvider>
            </QueryProvider>
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
