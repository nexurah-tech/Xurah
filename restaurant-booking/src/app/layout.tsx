import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "@/components/ui/Toaster";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const creamCake = localFont({
  src: [
    {
      path: "../fonts/CreamCake.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/CreamCake-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Xurah – Reserve Your Table at the Best Restaurants",
    template: "%s | Xurah",
  },
  description:
    "Experience the future of dining with Xurah. Discover and book tables at the finest restaurants, powered by NExurah. Real-time availability and instant confirmation.",
  keywords: ["Xurah", "restaurant booking", "table reservation", "fine dining", "restaurant discovery", "NExurah"],
  authors: [{ name: "Xurah" }],
  creator: "NExurah",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://xurah.app",
    title: "Xurah – Reserve Your Table at the Best Restaurants",
    description:
      "Experience the future of dining with Xurah. Discover and book tables at the finest restaurants, powered by NExurah.",
    siteName: "Xurah",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xurah",
    description: "Experience the future of dining with Xurah, powered by NExurah.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png?v=2",
    apple: "/logo.png?v=2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${dmSerif.variable} ${creamCake.variable} font-sans antialiased`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
