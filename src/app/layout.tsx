import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'Rivo | Locally Made, Globally Minded Style',
  description: 'Discover handpicked fashion from local student-run brands. Shop Rivo for unique style, community impact, and seamless, transparent shopping.',
  openGraph: {
    "title": "Rivo | Student-Run Local Fashion",
    "description": "Shop the latest locally-sourced clothing trends.",
    "siteName": "Rivo",
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image"
  },
};


const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
