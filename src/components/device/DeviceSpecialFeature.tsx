'use client';

import Image from 'next/image';
import ScrollReveal from '../ScrollReveal';

interface DeviceSpecialFeatureProps {
  title: string;
  subtitle?: string;
  content: string;
  imagePath?: string;
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
  bgColor?: string;
}

/**
 * Special feature section for device pages (for handpiece, technology feature, etc.)
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceSpecialFeature
 *   title="레블라이트 SI 인피니트 핸드피스"
 *   subtitle="따라 올 수 없는 정교함"
 *   content="레블라이트 SI에 새롭게 장착된 스마트 인피니트 핸드피스는..."
 *   imagePath="/images/programs/rebellite-si/handpiece.png"
 * />
 * ```
 */
export const DeviceSpecialFeature: React.FC<DeviceSpecialFeatureProps> = ({
  title,
  subtitle,
  content,
  imagePath,
  imageAlt,
  imagePosition = 'left',
  bgColor = "bg-beige-50"
}) => {
  const imageComponent = imagePath ? (
    <div className="md:w-1/2">
      <ScrollReveal side={imagePosition} className="relative w-full h-64 md:h-80">
        <Image 
          src={imagePath} 
          alt={imageAlt || `${title} image`}
          fill
          className="object-contain"
        />
      </ScrollReveal>
    </div>
  ) : null;

  const contentComponent = (
    <div className={`md:w-1/2 flex flex-col ${imagePosition === 'right' ? 'items-end' : 'items-start'}`}>
      {subtitle && (
        <ScrollReveal side={imagePosition === 'left' ? 'right' : 'left'} className="text-xl md:text-2xl text-subfont mb-2">
          {subtitle}
        </ScrollReveal>
      )}
      <ScrollReveal side={imagePosition === 'left' ? 'right' : 'left'} delay='100ms' className="text-2xl md:text-3xl font-medium text-font mb-6">
        {title}
      </ScrollReveal>
      <ScrollReveal side={imagePosition === 'left' ? 'right' : 'left'} delay='200ms' className={`text-base md:text-lg leading-relaxed ${imagePosition === 'right' ? 'text-end' : 'text-start'}`}>
        {content}
      </ScrollReveal>
    </div>
  );

  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-5xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center gap-10">
        {imagePosition === 'left' ? (
          <>
            {imageComponent}
            {contentComponent}
          </>
        ) : (
          <>
            {contentComponent}
            {imageComponent}
          </>
        )}
      </div>
    </section>
  );
};
