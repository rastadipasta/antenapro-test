import type { Metadata, Viewport } from "next";
import "@fontsource/metropolis/400.css";
import "@fontsource/metropolis/700.css";
import "@fontsource/metropolis/800.css";
import "./globals.css";
import CookieBanner from "../components/CookieBanner";
import GoogleAnalytics from "../components/GoogleAnalytics";
import PageTransitionProvider from "@/components/PageTransitionProvider";
import ScrollMotionProvider from "@/components/ScrollMotionProvider";
import SitePreloader from "@/components/SitePreloader";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "dark light" };

export const metadata: Metadata = {
  metadataBase: new URL("https://antenapro.hr"),
  title: { default: "AntenaPRO – Antene, internet i sigurnosni sustavi", template: "%s | AntenaPRO" },
  description: "Montiramo i servisiramo antene, Starlink, Wi-Fi mreže, videonadzor i multimedijsku opremu. Termin montaže dogovaramo prema lokaciji.",
  keywords: ["montaža antena", "Starlink montaža", "videonadzor", "Wi-Fi mreže", "Zagreb", "AntenaPRO"],
  alternates: { canonical: "/" },
  openGraph: { title: "AntenaPRO – montaža i servis u Zagrebu i okolici", description: "Montaža i servis antena, Starlinka, Wi-Fi mreža i videonadzora u Zagrebu i okolici.", type: "website", locale: "hr_HR", siteName: "AntenaPRO", images: [{ url: "https://antenapro-test.vercel.app/images/og-antenapro.png", width: 1200, height: 630, alt: "AntenaPRO" }] },
  twitter: { card: "summary_large_image", title: "AntenaPRO – montaža i servis u Zagrebu i okolici", description: "Montaža i servis antena, Starlinka, Wi-Fi mreža i videonadzora u Zagrebu i okolici.", images: ["https://antenapro-test.vercel.app/images/og-antenapro.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hr" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <SiteNav />
        <PageTransitionProvider>
          <SitePreloader />
          <ScrollMotionProvider>{children}</ScrollMotionProvider>
        </PageTransitionProvider>
        <SiteFooter />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        <CookieBanner />
      </body>
    </html>
  );
}
