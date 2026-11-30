import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AffiliateTrackingProvider } from "@/context/AffiliateTrackingContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DemoSwitcher } from "@/components/common/DemoSwitcher";

export const metadata: Metadata = {
  title: "OOTDGrils Affiliate Center | Platform Fashion Wanita Premium",
  description: "Platform affiliate marketing khusus fashion wanita nomor satu di Indonesia. Temukan outfit elegan, bagikan link referral, dan raih komisi terbaik bersama @ootdgrils.id.",
  keywords: ["affiliate fashion", "ootdgrils", "fashion wanita", "komisi affiliate", "tiktok shop affiliate", "shopee affiliate"],
  openGraph: {
    title: "OOTDGrils Affiliate Center",
    description: "Koleksi fashion wanita elegan & program affiliate komisi tinggi",
    url: "https://ootdgrils.id",
    siteName: "OOTDGrils Affiliate Center",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-cream dark:bg-[#181418] text-charcoal dark:text-cream-50 antialiased selection:bg-softPink selection:text-charcoal transition-colors duration-300">
        <ThemeProvider>
          <AuthProvider>
            <WishlistProvider>
              <AffiliateTrackingProvider>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
                <DemoSwitcher />
              </AffiliateTrackingProvider>
            </WishlistProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
