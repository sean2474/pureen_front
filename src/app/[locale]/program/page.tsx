import { notFound } from "next/navigation";
import React from "react";

import { getProgramById } from "@/data/programs";
import { DeviceSection } from "@/components/device";
import { DeviceHero } from "@/components/device/DeviceHero";

export default async function Page({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const subType = params.sub as string || "";
  
  const programInfo = getProgramById(subType);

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
    <div className="mt-20 break-keep text-balance">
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