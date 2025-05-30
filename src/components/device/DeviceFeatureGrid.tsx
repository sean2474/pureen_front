import ScrollReveal from '@/components/ScrollReveal';
import { Divider } from '@/components/Divider';
import { FeatureGridSection } from '@/types/program';
import Image from 'next/image';

type DeviceFeatureGridProps = Omit<FeatureGridSection, 'type'> & {
  bgColor?: string;
}

/**
 * Feature grid for device pages to showcase benefits or features in a grid layout
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceFeatureGrid 
 *   title="탄력있는 피부 솔루션" 
 *   features={[
 *     { title: "이마/미간", description: "주름개선" },
 *     { title: "눈가/입가", description: "주름개선" }
 *   ]}
 *   columns={2}
 * />
 * ```
 */
export const DeviceFeatureGrid: React.FC<DeviceFeatureGridProps> = ({
  title,
  subtitle,
  features,
  content,
  columns = 3,
  bgColor = "bg-background"
}) => {
  const getColumnClass = () => {
    switch (columns) {
      case 2: return "grid-cols-2";
      case 3: return "grid-cols-2 md:grid-cols-3";
      case 4: return "grid-cols-3 md:grid-cols-4";
      default: return "grid-cols-2 md:grid-cols-3";
    }
  };

  const getWidthClass = () => {
    switch (columns) {
      case 2: return "w-[40%]";
      case 3: return "w-[40%] lg:w-[30%]";
      case 4: return "md:w-[40%] lg:w-[24%]";
      default: return "md:w-[40%] lg:w-[32%]";
    }
  };

  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-4">
          {subtitle && (
            <ScrollReveal side='left' delay='100ms' className="text-lg text-subfont">
              {subtitle}
            </ScrollReveal>
          )}
          <ScrollReveal side='left' className="text-2xl md:text-3xl font-medium text-font mb-2 flex flex-col gap-2">
            {title.split("\n").map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </ScrollReveal>
        </div>

        {content && (
          <ScrollReveal side='left' delay='300ms' className="text-base md:text-lg flex flex-col gap-2 leading-relaxed text-center mb-4">
            {content.split("\n").map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </ScrollReveal>
        )}
        
        <div className="flex justify-center mb-8">
          <Divider delay="200ms" />
        </div>

        <div className={`flex flex-wrap justify-center gap-6 md:gap-8`}>
          {features.map((feature, index) => (
            <ScrollReveal
              key={index}
              side="left"
              delay={`${index * 100 + 300}ms`}
              className={`${getWidthClass()} p-6 rounded-lg text-center flex flex-col items-center text-font ${bgColor === "bg-background" ? "bg-secondary" : "border border-subfont/40"}`}
            >
              {feature.image && (
                <div className="w-48 h-48 mb-4 relative rounded-full overflow-hidden">
                  <Image 
                    src={feature.image} 
                    alt={feature.title} 
                    fill
                    className="object-cover aspect-square"
                  />
                </div>
              )}
              {feature.icon && (
                <div className="mb-4">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={192}
                    height={192}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <h3 className="text-xl md:text-2xl font-medium mb-2">
                {feature.title}
              </h3>
              {feature.description && (
                <p className="text-sm md:text-base">
                  {feature.description}
                </p>
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
