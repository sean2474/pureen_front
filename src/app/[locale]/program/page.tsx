import { notFound } from "next/navigation";
import React from "react";

// Import program data
import { getProgramById } from "@/data/programs";

// Import device components
import {
  DeviceHero,
  DeviceAbout,
  DeviceProcessSteps,
  DeviceTreatmentSteps,
  DeviceKeyPoints,
  DeviceTargetConditions,
  DeviceSpecialFeature,
  DeviceFeatureGrid,
  DevicePrecautions,
  DeviceFAQ,
  DeviceComparisonTable,
  DeviceBeforeAfter,
  DeviceImage
} from "@/components/device";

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
    
    // 각 섹션 렌더링
    return programInfo.sections.map((section, index) => {
      // 배경색을 번갈아가며 적용
      const bgColor = index % 2 === 1 ? "bg-background" : "bg-secondary";
      
      // 각 섹션별 컴포넌트 렌더링
      switch(section.type) {
        case 'about': {
          return (
            <DeviceAbout
              key={`${section.type}-${index}`}
              title={section.title}
              subtitle={section.subtitle}
              content={section.content}
              image={section.image}
              bgColor={bgColor}
            />
          );
        }
        
        case 'keyPoints': {
          return (
            <DeviceKeyPoints
              key={`${section.type}-${index}`}
              title={section.title}
              points={section.points}
              bulletStyle={(section.bulletStyle as "bullet" | "number" | "check" | "none" | undefined)}
              bgColor={bgColor}
            />
          );
        }
          
        case 'processSteps': {
          const processSteps = section.steps.map((step, idx) => ({
            step: step.step || idx + 1,
            title: step.title,
            description: step.description,
          }));
          
          return (
            <DeviceProcessSteps
              key={`${section.type}-${index}`}
              title={section.title}
              steps={processSteps}
              bgColor={bgColor}
            />
          );
        }
          
        case 'treatmentSteps': {
          const treatmentSteps = section.steps.map((step) => ({
            step: step.step,
            title: step.title,
            subtitle: step.subtitle,
            description: step.description,
            imagePath: step.image || step.imagePath || ""
          }));
          
          return (
            <DeviceTreatmentSteps
              key={`${section.type}-${index}`}
              title={section.title}
              steps={treatmentSteps}
              bgColor={bgColor}
            />
          );
        }
          
        case 'targetConditions': {
          return (
            <DeviceTargetConditions
              key={`${section.type}-${index}`}
              title={section.title}
              conditions={section.conditions}
              bgColor={bgColor}
            />
          );
        }
          
        case 'specialFeature': {
          return (
            <DeviceSpecialFeature
              key={`${section.type}-${index}`}
              title={section.title}
              subtitle={section.subtitle}
              content={section.content}
              imagePath={section.imagePath}
              imagePosition={(section.imagePosition as "left" | "right") || "right"}
              bgColor={bgColor}
            />
          );
        }
          
        case 'comparisonTable': {
          const comparisonItems = section.items.map((item) => ({
            title: item.title,
            left: item.left,
            right: item.right,
            features: item.features || []
          }));
          
          return (
            <DeviceComparisonTable
              key={`${section.type}-${index}`}
              title={section.title}
              subtitle={section.subtitle}
              items={comparisonItems}
              bgColor={bgColor}
            />
          );
        }
          
        case 'effects': {
          return (
            <DeviceFeatureGrid
              key={`${section.type}-${index}`}
              title={section.title}
              content={section.content}
              subtitle={section.subtitle}
              features={section.effects.map((effect) => ({
                title: effect.title,
                description: effect.description,
                icon: effect.icon,
              }))}
              columns={3}
              bgColor={bgColor}
            />
          );
        }
          
        case 'featureGrid': {
          return (
            <DeviceFeatureGrid
              key={`${section.type}-${index}`}
              title={section.title}
              subtitle={section.subtitle}
              content={section.content}
              features={section.features}
              columns={section.columns || 3}
              bgColor={bgColor}
            />
          );
        }

        case 'recommendations': {
          return (
            <DevicePrecautions
              key={`${section.type}-${index}`}
              title={section.title}
              precautions={section.recommendations}
              bgColor={bgColor}
            />
          );
        }
          
        case 'image': {
          return (
            <DeviceImage
              key={`${section.type}-${index}`}
              imagePath={section.imagePath}
              bgColor={bgColor}
            />
          );
        }
          
        case 'beforeAfter': {
          return (
            <DeviceBeforeAfter
              key={`${section.type}-${index}`}
              title={section.title}
              subtitle={section.subtitle}
              items={section.items}
              bgColor={bgColor}
            />
          );
        }
          
        case 'precautions': {
          return (
            <DevicePrecautions
              key={`${section.type}-${index}`}
              title={section.title}
              precautions={section.precautions}
              bgColor={bgColor}
            />
          );
        }
          
        case 'faq': {
          return (
            <DeviceFAQ
              key={`${section.type}-${index}`}
              title={section.title}
              faqs={section.faqs}
              bgColor={bgColor}
            />
          );
        }
          
        default:
          return null;
      }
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