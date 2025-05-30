import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';
import { Divider } from '@/components/Divider';
import { BeforeAfterSection } from '@/types/program';

type DeviceBeforeAfterProps = Omit<BeforeAfterSection, 'type'> & {
  bgColor?: string;
}

/**
 * Before/After comparison component for device pages to showcase treatment results
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceBeforeAfter 
 *   title="LDM 시술전/후 피부" 
 *   comparisons={[
 *     { 
 *       before: { 
 *         image: "/images/ldm-before-1.jpg", 
 *         description: "세균 감염으로부터 피부를 보호해주는 산성막이 없다." 
 *       },
 *       after: { 
 *         image: "/images/ldm-after-1.jpg", 
 *         description: "산성막이 두껍고, 표피의 단백질과 수분이 강하게 결합한다." 
 *       } 
 *     }
 *   ]}
 * />
 * ```
 */
export const DeviceBeforeAfter: React.FC<DeviceBeforeAfterProps> = ({
  title,
  subtitle,
  items,
  bgColor = "bg-background"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-4">
          <ScrollReveal side='left' className="text-2xl md:text-3xl font-medium text-font mb-2">
            {title}
          </ScrollReveal>
          {subtitle && (
            <ScrollReveal side='left' delay='100ms' className="text-lg text-subfont">
              {subtitle}
            </ScrollReveal>
          )}
        </div>
        
        <div className="flex justify-center mb-8">
          <Divider delay="200ms" />
        </div>
        
        <div className="space-y-12">
          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Before */}
              <ScrollReveal side='left' delay={`${index * 100 + 300}ms`}>
                <div className="flex flex-col space-y-4">
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                    <Image
                      src={item.before}
                      alt="Before treatment"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* After */}
              <ScrollReveal side='right' delay={`${index * 100 + 400}ms`}>
                <div className="flex flex-col space-y-4">
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                    <Image
                      src={item.after}
                      alt="After treatment"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
