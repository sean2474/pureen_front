'use client';

import ScrollReveal from "../ScrollReveal";

interface DeviceAboutProps {
  title: string;
  subTitle?: string;
  content: string;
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
  subTitle,
  content,
  bgColor = "bg-white"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
        {subTitle && (
          <ScrollReveal side='left' className="text-xl md:text-2xl text-subfont font-medium mb-2">
            {subTitle}
          </ScrollReveal>
        )}
        <ScrollReveal side='left' delay='100ms' className="text-3xl md:text-4xl text-font font-medium mb-8">
          {title}
        </ScrollReveal>
        <ScrollReveal side='left' delay='200ms' className="text-base md:text-lg leading-relaxed">
          {content}
        </ScrollReveal>
      </div>
    </section>
  );
};
