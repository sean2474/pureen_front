import "../globals.css";

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Script from 'next/script';

import { Header } from '@/widget/header';
import { SnsButtons } from '@/widget/sns-buttons';
import { Footer } from '@/widget/footer';
import FirebaseProvider from "@/context/firebase";

const Head = ({ locale }: { locale: string }) => {
  const baseUrl = "https://drpureen.com";
  
  const title = 
    locale === 'kr' 
      ? "퓨린피부과" 
      : locale === 'en' 
      ? "Dr. Pureen" 
      : "ピュリーン皮膚科ク";
              
  const description = 
    locale === 'kr' 
      ? "김연진의 퓨린피부과의원에 오신 것을 환영합니다. 퓨린피부과는 시작부터 지금까지 안전과 좋은 제품, 청결을 가장 중요시합니다." :
    locale === 'en' 
      ? "Welcome to Dr. Kim Yeon-jin's Pureen Dermatology Clinic. From the beginning, Pureen Dermatology has always prioritized safety, quality products, and cleanliness." 
      : "キム・ヨンジンのピュリーン皮膚科クリニックへようこそ。ピュリーン皮膚科は開院当初から、安全と良質な製品、清潔を最優先にしています。";
  
  const imagePath = "/og_logo.png";
  const imageWidth = "2595";
  const imageHeight = "1211";
  const imageAlt = `${title} logo`;

  const imageUrl = `${baseUrl}${imagePath}`;
  
  return (
    <head>
      {/* Primary metadata */}
      <meta name="description" content={description} />
      
      {/* Open Graph protocol - required properties */}
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={`${baseUrl}/${locale}`} />
      
      {/* Open Graph protocol - optional properties */}
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={title} />
      <meta property="og:locale" content={
        locale === 'kr' ? 'ko_KR' : 
        locale === 'en' ? 'en_US' : 
        'ja_JP'} />
      
      {/* Open Graph protocol - structured image properties */}
      <meta property="og:image:width" content={imageWidth} />
      <meta property="og:image:height" content={imageHeight} />
      <meta property="og:image:alt" content={imageAlt} />
      
      {/* Twitter Card metadata */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={imageUrl} />

      <link rel="preload" as="image" href="/hero/hero-1-mb.jpg" type="image/avif" />
      <link rel="preload" as="image" href="/hero/hero-1.jpg" type="image/avif" />
    </head>
  );
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode, params: Promise<{locale: string}> }) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <Head locale={locale} />
      {/* Google Tag Manager script */}
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MW5S84GB');
        `}
      </Script>
      <FirebaseProvider>
      <body className={`antialiased ${(locale !== "jp" && locale !== "cn") ? "break-keep" : "break-all"}`}>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MW5S84GB" height="0" width="0" style={{display:"none",visibility:"hidden"}}></iframe></noscript>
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
