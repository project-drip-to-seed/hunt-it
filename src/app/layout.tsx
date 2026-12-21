import type { Metadata } from "next";
import { Baloo_2 } from "next/font/google";
import "./globals.css";
import { config } from "@/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const baloo = Baloo_2({ subsets: ["latin"], display: "swap", variable: "--font-baloo" });

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: `${config.siteName} – Christmas 3D Endless Runner`, template: `%s | ${config.siteName}` },
  description: config.description,
  openGraph: {
    title: `${config.siteName} – Christmas 3D Endless Runner`,
    description: config.description,
    siteName: config.siteName,
    type: "website",
    images: [{ url: "/feature.png", width: 1024, height: 500 }],
  },
  twitter: { card: "summary_large_image", images: ["/feature.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={baloo.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
