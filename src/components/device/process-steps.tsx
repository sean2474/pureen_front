import ScrollReveal from '@/components/scroll-reveal';
import { Divider } from '@/components/divider';
import { ProcessStepsSection } from "@/types/program";

type DeviceProcessStepsProps = Omit<ProcessStepsSection, 'type'> & {
  bgColor?: string;
}

/**
 * Process steps component for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceProcessSteps 
 *   title="레블라이트 SI 시술과정" 
 *   steps={[
 *     { step: 1, title: "피부 상태 확인" },
 *     { step: 2, title: "세정 후 시술 진행" }
 *   ]}
 * />
 * ```
 */
export const DeviceProcessSteps: React.FC<DeviceProcessStepsProps> = ({
  title,
  subtitle,
  steps,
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
        
        <div className="space-y-6">
          {steps.map((step, index) => (
            <ScrollReveal 
              side='left' 
              delay={`${(step.step || index + 1) * 100 + 300}ms`} 
              key={index}
              className={`p-6 rounded-lg flex items-center gap-6 ${bgColor === "bg-background" ? "bg-secondary" : "bg-light"}`}
            >
              <div className={`w-12 h-12 md:w-16 md:h-16 flex-shrink-0 rounded-lg ${bgColor === "bg-background" ? "bg-font" : "bg-secondary"} flex items-center justify-center ${bgColor === "bg-background" ? "text-background" : "text-font"} font-bold text-2xl md:text-3xl`}>
                {step.step}
              </div>
              <div className="flex flex-col">
                <p className={`flex-grow text-base md:text-lg ${bgColor === "bg-background" ? "text-font" : "text-background"}`}>
                  {step.title}
                </p>
                {step.description && (
                  <p className={`text-sm ${bgColor === "bg-background" ? "text-subfont" : "text-font"} mt-2`}>
                    {step.description}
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
