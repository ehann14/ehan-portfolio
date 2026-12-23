import { LanguageProvider } from "@/components/LanguageProvider";
import type { Metadata, Viewport } from "next";
import { Poppins, Plus_Jakarta_Sans, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import AdminSecretButton from "@/components/ui/AdminSecretButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
  variable: "--font-poppins",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-instrument",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080F1D",
};

export const metadata: Metadata = {
  title: "Muhamad Ferhan",
  description:
    "Portfolio Muhamad Ferhan — Full Stack Web Developer specializing in Next.js, Laravel, and modern UI. Building elegant, performant, and user-friendly web experiences.",
  keywords: [
    "Muhamad Ferhan",
    "Web Developer",
    "Portfolio",
    "Next.js",
    "Laravel",
    "Frontend Developer",
    "UI Designer",
    "Bandung",
  ],
  authors: [{ name: "Muhamad Ferhan" }],
  creator: "Muhamad Ferhan",
  openGraph: {
    type: "website",
    title: "Muhamad Ferhan - Portfolio",
    description: "Full Stack Web Developer & UI Designer",
    siteName: "Muhamad Ferhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhamad Ferhan Portfolio",
    description: "Full Stack Web Developer & UI Designer",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/F.jpeg",
    apple: "/images/F.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${poppins.variable} ${jakarta.variable} ${inter.variable} ${jetbrains.variable} ${instrument.variable}`}
    >
      <body>
        <Providers>
          <LanguageProvider>
          {children}
          <AdminSecretButton />
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}