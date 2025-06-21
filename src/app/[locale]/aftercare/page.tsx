import { afterCareSentences } from "@/data/after-care";
import { DEVICES, getDevicesFromBitmap } from "@/data/after-care/bit-index";
import { Locale } from "@/i18n/languages";
import { redirect } from "@/i18n/navigation";
import { getPageMetadata } from "@/utils/metadata";
import { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("aftercare");
  return {
    title: metadata.title,
    description: metadata.description
  };
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const deviceTypeCode = (await searchParams).cd as string;
  const locale = await getLocale() as Locale;
  if (!deviceTypeCode) redirect({locale, href: "/program"});
  const t = await getTranslations();

  // Get device types from bitmap using helper function
  const devices = getDevicesFromBitmap(deviceTypeCode);

  const sentences: Map<string, string[]> = new Map();
  devices.forEach((device) => {
    sentences.set(device, []);
  })

  afterCareSentences.get(locale)?.forEach(([sentence, devices]) => {
    devices.forEach((device) => {
      sentences.get(device)?.push(sentence);
    })
  });

  if (!sentences) notFound();

  // Get current date for display
  const currentDate = new Date();
  const formattedDate = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : locale === 'jp' ? 'ja-JP' : 'ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(currentDate);

  return (
    <div className="container mx-auto py-8 px-4 mt-36">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-center text-[--font]">{t("aftercare.title")}</h1>
        <p className="text-center mb-8 text-[--font-secondary]">{formattedDate}</p>

        <div className="mb-10 bg-[--secondary] p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-[--font]">{t("aftercare.introduction")}</h2>
          <p className="text-[--font] mb-2">
            {t("aftercare.instructions")}
          </p>
        </div>

        <div className="space-y-8">
          {Array.from(sentences.entries()).map(([deviceId, deviceSentences]) => {
            if (deviceSentences.length === 0) return null;
            
            return (
              <div 
                key={deviceId} 
                className="bg-[--secondary] rounded-lg shadow-sm overflow-hidden border border-[--font-secondary]/10"
              >
                <div className="bg-[--font] text-white p-4">
                  <h3 className="text-lg font-bold">
                    {DEVICES[deviceId]?.displayNames[locale] || deviceId}
                  </h3>
                </div>
                
                <div className="p-5">
                  <ul className="space-y-3">
                    {deviceSentences.map((sentence, index) => (
                      <li key={index} className="flex items-start">
                        <div className="mr-3 mt-1.5 text-[--font]">
                          <div className="h-2 w-2 rounded-full bg-[--font]"></div>
                        </div>
                        <p className="text-[--font]">{sentence}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}