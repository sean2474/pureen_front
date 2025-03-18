import "../globals.css";
import type { Metadata } from "next";

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import { Header } from '@/widget/Header';
import { SnsButtons } from '@/widget/SnsButtons';
import { Footer } from '@/widget/Footer';
import FirebaseProvider from "@/context/FireBaseProvider";
import NextAuthProvider from "@/context/NextAuthProvider";
 
export const metadata: Metadata = {
  title: "퓨린피부과",
  description: "Generated Sean Park",
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode, params: Promise<{locale: string}> }) {
  const { locale } = await params;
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
            <Footer />
          </NextIntlClientProvider>
        </NextAuthProvider>
      </body>
      </FirebaseProvider>
    </html>
  );
}
