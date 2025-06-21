import ScrollReveal from '@/components/scroll-reveal';
import { Divider } from '@/components/divider';

interface TargetCondition {
  title: string;
  description?: string;
  imagePath?: string;
}

interface DeviceTargetConditionsProps {
  title: string;
  subtitle?: string;
  conditions: TargetCondition[];
  bgColor?: string;
}

/**
 * Target conditions component for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceTargetConditions
 *   title="쳤리 가능한 증상"
 *   conditions={[
 *     { title: "기미", description: "악성기미와 일반기미 개선" },
 *     { title: "여드름", description: "투성과 활성 여드름 치료" }
 *   ]}
 * />
 * ```
 */
export const DeviceTargetConditions: React.FC<DeviceTargetConditionsProps> = ({
  title,
  subtitle,
  conditions,
  bgColor = "bg-background"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-4xl mx-auto px-4 md:px-6">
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
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {conditions.map((condition, index) => (
            <ScrollReveal side='left' delay={`${index * 100 + 300}ms`} key={index}>
              <div className={`rounded-full p-6 text-center flex flex-col items-center justify-center ${bgColor === "bg-background" ? "bg-font" : "bg-secondary"} ${bgColor === "bg-background" ? "text-background" : "text-font"} aspect-square`}>
                <div>
                  <h3 className="text-2xl md:text-3xl font-medium mb-2">
                    {condition.title}
                  </h3>
                </div>
                {condition.description && (
                  <p className="text-base md:text-lg">
                    {condition.description}
                  </p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
