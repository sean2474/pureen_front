import { notFound } from "next/navigation";
import React from "react";
import { Metadata } from "next";

import { getProgramById } from "@/data/programs";
import { DeviceSection } from "@/components/device";
import { DeviceHero } from "@/components/device/DeviceHero";
import { getLocale } from "next-intl/server";
import { Locale } from "@/i18n/languages";
import { redirect } from "@/i18n/navigation";
import { getProgramList } from "@/data/programs";
import { getProgramMetadata } from "@/utils/metadata";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const params = await searchParams;
  const subType = params.sub as string || "";

  if (!subType) redirect({ locale, href: "/program?sub=thermage" });
  if (!getProgramList().includes(subType)) notFound();

  const metadata = await getProgramMetadata(subType);
  const title = `${metadata.title} | 퓨린피부과 프로그램`;
  const description = metadata.description;
  const ogImage = '/icons/pureen_icon.png';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://drpureen.com/${locale}/program?sub=${subType}`,
      images: ogImage
        ? [
            {
              url: ogImage,
              alt: metadata.title,
            },
          ]
        : undefined,
      siteName: "퓨린피부과",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function Page({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const subType = params.sub as string || "";
  const locale = await getLocale() as Locale;

  const programInfo = getProgramById(subType, locale);

  if (!programInfo) notFound();
  
  const renderSections = () => {
    if (!programInfo.sections) return null;
    
    return programInfo.sections.map((section, index) => {
      const bgColor = index % 2 === 1 ? "bg-background" : "bg-secondary";
      
      return (
        <DeviceSection
          key={`${section.type}-${index}`}
          section={section}
          bgColor={bgColor}
        />
      );
    });
  };

  return (
    <div className={`mt-20 text-balance`}>
      <DeviceHero
        title={programInfo.title}
        subTitle={programInfo.subtitle}
        imagePath={programInfo.heroImage}
        description={programInfo.description}
      />
      {renderSections()}
    </div>
  );
}