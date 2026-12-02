import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { themeScript } from "@/ui/themeScript";
import "./globals.css";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "van-build.vercel.app";

export const metadata: Metadata = {
  // Domain is still an open question, so this falls back to the Vercel URL.
  metadataBase: new URL(`https://${host}`),
  title: "Sprinter Build Sheet",
  description:
    "A DIY overland build on a 2023 Mercedes Sprinter 2500 AWD: what's installed, what's next, and where it's been.",
  openGraph: {
    title: "Sprinter Build Sheet",
    description: '2023 Sprinter 2500 AWD, 144" high roof. DIY overland build and trip gallery.',
    images: ["/images/full/pg-05.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
