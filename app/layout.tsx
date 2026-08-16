import type { Metadata } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SavorScope Soln | Creative, Digital & Security Solutions in Kisii, Kenya",
    template: "%s | SavorScope Soln",
  },
  description:
    "SavorScope Soln is a creative technology company in Kisii, Kenya — photography, videography, graphic design, web development, web applications, CCTV installation and digital solutions.",
  metadataBase: new URL("https://savorscopesoln.co.ke"),
  openGraph: {
    title: "SavorScope Soln — We Create. Capture. Connect. Secure.",
    description:
      "Creative media, digital experiences and security solutions for businesses, institutions and organizations in Kenya.",
    url: "https://savorscopesoln.co.ke",
    siteName: "SavorScope Soln",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body bg-bg text-text-primary">{children}</body>
    </html>
  );
}
