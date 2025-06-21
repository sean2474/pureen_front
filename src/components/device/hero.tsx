import Image from 'next/image';
import { Divider } from '@/components/divider';
import ScrollReveal from '@/components/scroll-reveal';
import { HeroSection } from '@/types/program';

interface DeviceHeroProps extends Omit<HeroSection, 'type'> {
  bgColor?: string;
}

/**
 * Hero section for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceHero 
 *   title="레블라이트SI 레이저토닝" 
 *   subTitle="RevLite SI"
 *   description={["설명 첫 줄", "설명 두번째 줄"]} 
 *   imagePath="/images/programs/rebellite-si/device.png"
 * />
 * ```
 */
export const DeviceHero: React.FC<DeviceHeroProps> = ({
  title,
  subTitle,
  description,
  imagePath,
  bgColor = "bg-beige-100"
}) => {
  const descriptionArray = Array.isArray(description) ? description : [description];

  return (
    <section className={`relative ${bgColor} overflow-hidden py-20`}>
      <div className="max-w-5xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-center gap-8">
        <div className="md:w-1/2 space-y-6 mb-10 md:mb-0">
          <div className="flex flex-col justify-end items-end gap-2">
            {subTitle && (
              <ScrollReveal side='left' className="max-w-xl text-balance text-lg md:text-xl text-center md:text-right text-subfont mr-1 flex flex-col">
                {subTitle.split("\n").map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
              </ScrollReveal>
            )}
            <ScrollReveal side='left' delay='100ms' className="text-4xl md:text-5xl font-bold text-center md:text-end text-font">
              {title}
            </ScrollReveal>
          </div>
          <div className="flex justify-end mr-2">
            <Divider />
          </div>
          <div className="flex flex-col gap-2 items-end">
            {descriptionArray.map((line, index) => (
              <ScrollReveal side='left' delay={`${index * 100 + 200}ms`} key={index} className="text-base md:text-lg text-end md:text-end text-balance">
                {line}
              </ScrollReveal>
            ))}
          </div>
        </div>
        {imagePath && (
          <div className="md:w-1/2 flex justify-center md:justify-start">
            <ScrollReveal className="relative h-[300px] w-[300px] md:w-96 md:h-96">
              <Image 
                src={imagePath} 
                alt={`${title} Device`}
                fill
                className="object-contain"
                priority
              />
            </ScrollReveal>
          </div>
        )}
      </div>
      
      {/* Background design elements */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-beige-200 opacity-40 blur-3xl"></div>
      <div className="absolute top-40 -right-20 w-80 h-80 rounded-full bg-beige-200 opacity-30 blur-3xl"></div>
    </section>
  );
};
