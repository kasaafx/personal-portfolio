import type { Metadata } from "next";
import { Zalando_Sans } from "next/font/google";
import { Nav } from "@/components/nav";
import "./globals.css";

const zalandoSans = Zalando_Sans({
  variable: "--font-zalando",
  subsets: ["latin"],
  // Next.js has no fallback metrics for this font, so it cannot generate an adjusted one.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "everythinisentropy (Kasa), UX/UI designer",
  description:
    "Portfolio of Kasa, a UX/UI, branding and graphic designer in Ulaanbaatar, Mongolia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${zalandoSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Nav />
        {children}
      </body>
    </html>
  );
}
