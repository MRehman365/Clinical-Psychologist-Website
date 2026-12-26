import type { Metadata } from "next";
import { Baskervville, Manrope } from "next/font/google";
import { Motion } from "@/components/motion";
import { keywords, site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const baskervville = Baskervville({
  variable: "--font-baskervville",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`,
  description: site.description,
  keywords,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${baskervville.variable} antialiased`}
    >
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
