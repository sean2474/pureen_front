import "../globals.css";
import type { Metadata } from "next";

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { Header } from '@/widget/Header';
import { SnsButtons } from '@/widget/SnsButtons';
import { Footer } from '@/widget/Footer';
import FirebaseProvider from "@/context/FireBaseProvider";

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
