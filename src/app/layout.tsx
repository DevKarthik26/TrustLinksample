import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trustlink.ae"),
  title: {
    default: "Trust Link | Heavy Equipment & Truck Spare Parts UAE",
    template: "%s | Trust Link",
  },
  description:
    "Trust Link – Leading UAE supplier of aftermarket spare parts for heavy machinery, trucks, and quarry equipment. Fast delivery across Middle East.",
  keywords: [
    "heavy equipment parts",
    "truck parts",
    "off-road tires",
    "quarry equipment",
    "UAE spare parts",
    "aftermarket parts",
  ],
  authors: [{ name: "Trust Link Heavy Equipment Spare Parts Trading LLC" }],
  creator: "Trust Link",
  publisher: "Trust Link",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://trustlink.ae",
    siteName: "Trust Link",
    title: "Trust Link | Heavy Equipment & Truck Spare Parts UAE",
    description:
      "Trust Link delivers premium aftermarket parts for heavy machinery, trucks, and quarry equipment across UAE & Middle East.",
    images: [
      {
        url: "/images/Hero_img.avif",
        width: 1920,
        height: 1080,
        alt: "Trust Link - Heavy Equipment Spare Parts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trust Link | Heavy Equipment & Truck Spare Parts UAE",
    description:
      "Trust Link delivers premium aftermarket parts for heavy machinery, trucks, and quarry equipment across UAE & Middle East.",
    images: ["/images/Hero_img.avif"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1C2F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}