import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/common/FloatingContact";
import JsonLd, { travelAgencySchema } from "@/components/common/JsonLd";
import SiteShell from "@/components/common/SiteShell";
import TopProgressBar from "@/components/common/TopProgressBar";
import PageTransition from "@/components/common/PageTransition";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vngrouptourist.vn';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vngroup Tourist — Hành Trình Đẳng Cấp, Trải Nghiệm Khác Biệt",
    template: "%s | Vngroup Tourist",
  },
  description:
    "Vngroup Tourist — Công ty du lịch uy tín tại TP.HCM. Chuyên tổ chức tour trong nước, tour quốc tế, tour MICE, dịch vụ visa và vé máy bay. Đặt tour ngay hôm nay!",
  keywords: [
    "du lịch", "tour du lịch", "Vngroup Tourist", "tour quốc tế", "tour trong nước",
    "tour Hàn Quốc", "tour Nhật Bản", "tour Thái Lan", "tour Việt Nam",
    "du lịch TPHCM", "đặt tour online", "công ty du lịch uy tín",
    "tour giá rẻ", "tour cao cấp", "teambuilding", "MICE",
  ],
  authors: [{ name: "Vngroup Tourist", url: siteUrl }],
  creator: "Vngroup Tourist",
  publisher: "Vngroup Tourist",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteUrl,
    siteName: "Vngroup Tourist",
    title: "Vngroup Tourist — Hành Trình Đẳng Cấp, Trải Nghiệm Khác Biệt",
    description:
      "Công ty du lịch uy tín tại TP.HCM. Tour trong nước, quốc tế, MICE, visa và vé máy bay. Đặt tour ngay!",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Vngroup Tourist — Tour Du Lịch Uy Tín",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vngroup Tourist — Hành Trình Đẳng Cấp",
    description: "Tour trong nước & quốc tế uy tín. Đặt tour ngay tại Vngroup Tourist!",
    images: ["/images/og-default.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
    shortcut: "/favicon.png",
  },
  verification: {
    google: "GOOGLE_VERIFICATION_CODE", // REPLACE WITH YOUR CODE
    // other verification tags can be added here
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <JsonLd data={travelAgencySchema} />
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <AuthProvider>
          <LanguageProvider>
            <SiteShell><TopProgressBar /></SiteShell>
            <SiteShell><Header /></SiteShell>
            <main className="min-h-screen">
              <PageTransition>
                {children}
              </PageTransition>
            </main>
            <SiteShell><Footer /></SiteShell>
            <SiteShell><FloatingContact /></SiteShell>
          </LanguageProvider>
        </AuthProvider>
        <Script src="https://chat-plugin.pancake.vn/main/auto?page_id=web_VNGROUPTOURIST" strategy="lazyOnload" />
      </body>
    </html>
  );
}
