import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import AuthGate from "@/components/AuthGate";
import InstallPrompt from "@/components/InstallPrompt";
import PwaManager from "@/components/PwaManager";
import FloatingNav from "@/components/shell/FloatingNav";
import PageMain from "@/components/shell/PageMain";
import TopBar from "@/components/shell/TopBar";
import "./globals.css";

// Self-hosted variable fonts: the build never depends on reaching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const description = "Learn languages out loud. Lessons, pronunciation drills and conversation practice.";

export const metadata: Metadata = {
  title: "Lingo — Learn languages out loud",
  description,
  applicationName: "Lingo",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Lingo", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/icons/favicon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Lingo",
    title: "Lingo — Learn languages out loud",
    description,
    images: [{ url: "/og/lingo-share.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og/lingo-share.png"] },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  // Installed-app behaviour: fill the notch area.
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col lg:pl-[120px]">
        <TopBar />
        <PageMain>
          <AuthGate>{children}</AuthGate>
        </PageMain>
        <FloatingNav />
        <InstallPrompt />
        <PwaManager />
      </body>
    </html>
  );
}
