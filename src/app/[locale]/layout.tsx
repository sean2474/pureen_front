import "../globals.css";
import type { Metadata } from "next";

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

import { Header } from '@/widget/Header';
import { SnsButtons } from '@/widget/SnsButtons';
import { Footer } from '@/widget/Footer';
import FirebaseProvider from "@/context/FireBaseProvider";
import NextAuthProvider from "@/context/NextAuthProvider";
 
export const metadata: Metadata = {
  title: "퓨린피부과",
  description: "Generated Sean Park",
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
 
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
 
  return (
    <html lang={locale}>
      <FirebaseProvider>
      <body className="antialiased">
        <NextAuthProvider>
          <NextIntlClientProvider messages={messages}>
            <Header />
            {children}
            <SnsButtons />
            <Footer locale={locale} />
          </NextIntlClientProvider>
        </NextAuthProvider>
      </body>
      </FirebaseProvider>
    </html>
  );
}
