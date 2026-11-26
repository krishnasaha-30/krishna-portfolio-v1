import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { Background } from "@/components/background";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-bricolage",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Krishna Saha — Full Stack Developer",
    template: "%s | Krishna Saha",
  },
  description:
    "Portfolio of Krishna Saha, a full stack developer building with Next.js, Express and MongoDB — from interface to database.",
  keywords: [
    "Krishna Saha",
    "full stack developer",
    "Next.js developer",
    "React developer",
    "Express",
    "MongoDB",
    "portfolio",
  ],
  authors: [{ name: "Krishna Saha" }],
  creator: "Krishna Saha",
  openGraph: {
    title: "Krishna Saha — Full Stack Developer",
    description:
      "I design, build and ship complete web products with Next.js, Express and MongoDB.",
    type: "website",
    images: ["/images/professionalPhoto.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Saha — Full Stack Developer",
    description:
      "I design, build and ship complete web products with Next.js, Express and MongoDB.",
    images: ["/images/professionalPhoto.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${plexMono.variable} font-sans antialiased`}
    >
      <body className="relative flex min-h-screen flex-col overflow-x-clip print:bg-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-bg"
        >
          Skip to content
        </a>
        <Background />
        <Navbar />
        <div id="main" className="relative z-10 flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
