'use client';

import Image from "next/image";
import ScrollReveal from "../ScrollReveal";
import { AboutSection } from "@/types/program";

type DeviceAboutProps = Omit<AboutSection, 'type'> & {
  bgColor?: string;
}

/**
 * About section for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceAbout 
 *   title="레블라이트SI 란?" 
 *   content="레블라이트SI 레이저 토닝은 기존 레이저 토닝의 업그레이드 버전입니다." 
 * />
 * ```
 */
export const DeviceAbout: React.FC<DeviceAboutProps> = ({
  title,
  subtitle,
  content,
  image,
  bgColor = "bg-white"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
        {subtitle && (
          <ScrollReveal side='left' className="text-xl md:text-2xl text-subfont font-medium mb-2">
            {subtitle}
          </ScrollReveal>
        )}
        <ScrollReveal side='left' delay='100ms' className="text-3xl md:text-4xl text-font font-medium mb-8">
          {title}
        </ScrollReveal>
        <ScrollReveal side='left' delay='200ms' className="text-base md:text-lg leading-relaxed flex flex-col gap-2">
          {content.split("\n").map((line, index) => (
            <p key={index} className="whitespace-pre-line text-balance">{line}</p>
          ))}
        </ScrollReveal>
        
        {/* 이미지가 있는 경우 표시 */}
        {image && (
          <ScrollReveal side='left' delay='300ms' className="mt-10">
            <div className="relative aspect-video w-full max-w-3xl mx-auto overflow-hidden">
              <Image 
                src={image}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};
