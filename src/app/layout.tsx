import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'B Bold Family Saloon | Luxury Beauty Salon',
  description: 'Experience luxury styling, makeup, and skincare services at B Bold Family Saloon. Redefining beauty and elevating confidence.',
  openGraph: {
    "title": "B Bold Family Saloon | Luxury Beauty Salon",
    "description": "Experience luxury styling, makeup, and skincare services at B Bold Family Saloon. Redefining beauty and elevating confidence.",
    "type": "website",
    "siteName": "B Bold Family Saloon"
  },
};

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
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
