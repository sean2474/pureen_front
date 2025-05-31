import "../globals.css";
import { Metadata } from 'next';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { Header } from '@/widget/Header';
import { SnsButtons } from '@/widget/SnsButtons';
import { Footer } from '@/widget/Footer';
import FirebaseProvider from "@/context/FireBaseProvider";
import { Locale } from "@/i18n/languages";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale() as Locale;
  
  // Default metadata for all pages
  const title = locale === 'kr' ? "퓨린피부과" :
               locale === 'en' ? "Pureen Dermatology Clinic" :
               "ピュリーン皮膚科クリニック";
  
  const description = locale === 'kr' ? "김연진의 퓨린피부과의원에 오신 것을 환영합니다. 퓨린피부과는 시작부터 지금까지 안전과 좋은 제품, 청결을 가장 중요시합니다." :
                     locale === 'en' ? "Welcome to Dr. Kim Yeon-jin's Pureen Dermatology Clinic. From the beginning, Pureen Dermatology has always prioritized safety, quality products, and cleanliness." :
                     "キム・ヨンジンのピュリーン皮膚科クリニックへようこそ。ピュリーン皮膚科は開院当初から、安全と良質な製品、清潔を最優先にしています。";
  
  // Base URL for the website
  const baseUrl = "https://drpureen.com";
  
  // OG image path
  const ogImagePath = "/icons/pureen_icon.png";
  const ogImageUrl = `${baseUrl}${ogImagePath}`;
  
  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    // Default Open Graph metadata
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: title,
      images: [{
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: title
      }],
      locale,
      type: "website"
    },
    // Twitter card metadata
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
      creator: "@pureen_derm",
      site: "@pureen_derm"
    },
    // Other metadata
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-icon.png"
    },
    alternates: {
      canonical: baseUrl,
      languages: {
        'ko': `${baseUrl}/kr`,
        'en': `${baseUrl}/en`,
        'ja': `${baseUrl}/jp`
      }
    }
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode, params: Promise<{locale: string}> }) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <FirebaseProvider>
      <body className={`antialiased ${locale !== "jp" ? "break-keep" : "break-all"}`}>
        <NextIntlClientProvider messages={messages}>
          <Header /> 
          {children}
          <SnsButtons />
          <Footer />
          <Analytics />
          <SpeedInsights />
        </NextIntlClientProvider>
      </body>
      </FirebaseProvider>
    </html>
  );
}
