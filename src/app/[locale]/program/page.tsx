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
          const aboutSection = section as any;
          return (
            <DeviceAbout
              key={`${section.type}-${index}`}
              title={aboutSection.title}
              subtitle={aboutSection.subtitle}
              content={aboutSection.content}
              image={aboutSection.image}
              bgColor={bgColor}
            />
          );
        }
        
        case 'keyPoints': {
          const keyPointsSection = section as any;
          return (
            <DeviceKeyPoints
              key={`${section.type}-${index}`}
              title={keyPointsSection.title}
              points={keyPointsSection.points}
              bulletStyle={(keyPointsSection.bulletStyle as "bullet" | "number" | "check" | "none" | undefined)}
              bgColor={bgColor}
            />
          );
        }
          
        case 'processSteps': {
          const processStepsSection = section as any;
          // 프로세스 스텝 데이터 변환 - step 속성 추가
          const processSteps = processStepsSection.steps.map((step: any, idx: number) => ({
            step: step.step || idx + 1,
            title: step.title,
            description: step.description,
            imagePath: step.image || step.imagePath
          }));
          
          return (
            <DeviceProcessSteps
              key={`${section.type}-${index}`}
              title={processStepsSection.title}
              steps={processSteps}
              bgColor={bgColor}
            />
          );
        }
          
        case 'treatmentSteps': {
          const treatmentStepsSection = section as any;
          // 트리트먼트 스텝 데이터 변환 - step 속성 추가
          const treatmentSteps = treatmentStepsSection.steps.map((step: any) => ({
            step: step.step,
            title: step.title,
            subtitle: step.subtitle,
            description: step.description,
            imagePath: step.image || step.imagePath || ""
          }));
          
          return (
            <DeviceTreatmentSteps
              key={`${section.type}-${index}`}
              title={treatmentStepsSection.title}
              steps={treatmentSteps}
              bgColor={bgColor}
            />
          );
        }
          
        case 'targetConditions': {
          const targetConditionsSection = section as any;
          return (
            <DeviceTargetConditions
              key={`${section.type}-${index}`}
              title={targetConditionsSection.title}
              conditions={targetConditionsSection.conditions}
              bgColor={bgColor}
            />
          );
        }
          
        case 'specialFeature': {
          const specialFeatureSection = section as any;
          return (
            <DeviceSpecialFeature
              key={`${section.type}-${index}`}
              title={specialFeatureSection.title}
              subtitle={specialFeatureSection.subtitle}
              content={specialFeatureSection.content}
              imagePath={specialFeatureSection.imagePath}
              imagePosition={(specialFeatureSection.imagePosition as "left" | "right") || "right"}
              bgColor={bgColor}
            />
          );
        }
          
        case 'comparisonTable': {
          const comparisonTableSection = section as any;
          // 비교 테이블 데이터 변환 - features 속성 추가
          const comparisonItems = comparisonTableSection.items.map((item: any) => ({
            title: item.title,
            left: item.left,
            right: item.right,
            features: item.features || []
          }));
          
          return (
            <DeviceComparisonTable
              key={`${section.type}-${index}`}
              title={comparisonTableSection.title}
              subtitle={comparisonTableSection.subtitle}
              items={comparisonItems}
              bgColor={bgColor}
            />
          );
        }
          
        case 'effects': {
          const effectsSection = section as any;
          return (
            <DeviceFeatureGrid
              key={`${section.type}-${index}`}
              title={effectsSection.title}
              content={effectsSection.content}
              subtitle={effectsSection.subtitle}
              features={effectsSection.effects.map((effect: any) => ({
                title: effect.title,
                description: effect.description,
                icon: effect.icon,
                image: effect.image
              }))}
              columns={3}
              bgColor={bgColor}
            />
          );
        }
          
        case 'featureGrid': {
          const featureGridSection = section as any;
          return (
            <DeviceFeatureGrid
              key={`${section.type}-${index}`}
              title={featureGridSection.title}
              subtitle={featureGridSection.subtitle}
              content={featureGridSection.content}
              features={featureGridSection.features}
              columns={featureGridSection.columns || 3}
              bgColor={bgColor}
            />
          );
        }

        case 'recommendations': {
          const recommendationsSection = section as any;
          return (
            <DevicePrecautions
              key={`${section.type}-${index}`}
              title={recommendationsSection.title}
              precautions={recommendationsSection.recommendations}
              bgColor={bgColor}
            />
          );
        }
          
        case 'image': {
          const imageSection = section as any;
          return (
            <DeviceImage
              key={`${section.type}-${index}`}
              imagePath={imageSection.imagePath}
              bgColor={bgColor}
            />
          );
        }
          
        case 'beforeAfter': {
          const beforeAfterSection = section as any;
          return (
            <DeviceBeforeAfter
              key={`${section.type}-${index}`}
              title={beforeAfterSection.title}
              subtitle={beforeAfterSection.subtitle}
              items={beforeAfterSection.items}
              bgColor={bgColor}
            />
          );
        }
          
        case 'precautions': {
          const precautionsSection = section as any;
          return (
            <DevicePrecautions
              key={`${section.type}-${index}`}
              title={precautionsSection.title}
              precautions={precautionsSection.precautions}
              bgColor={bgColor}
            />
          );
        }
          
        case 'faq': {
          const faqSection = section as any;
          return (
            <DeviceFAQ
              key={`${section.type}-${index}`}
              title={faqSection.title}
              faqs={faqSection.faqs}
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