import Image from 'next/image';
import ScrollReveal from '@/components/scroll-reveal';
import { Divider } from '@/components/divider';
import { TreatmentStepsSection } from '@/types/program';

type DeviceTreatmentStepsProps = Omit<TreatmentStepsSection, 'type'> & {
  bgColor?: string;
}

/**
 * Treatment steps component for device pages, showing step-by-step process with images
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceTreatmentSteps 
 *   title="울쎄라의 작용 원리" 
 *   steps={[
 *     { 
 *       step: 1, 
 *       title: "피부조직의 변화", 
 *       description: "피부조직의 변화는 시간이 지나면서 주름과 피부 쳐짐을 일으킵니다.",
 *       imagePath: "/images/ulthera/step1.png" 
 *     },
 *     { 
 *       step: 2, 
 *       title: "초음파 에너지 전달", 
 *       description: "수술이 아닌 초음파 에너지 전달 시술로 콜라겐 재생을 촉진시킵니다.",
 *       imagePath: "/images/ulthera/step2.png" 
 *     }
 *   ]}
 * />
 * ```
 */
export const DeviceTreatmentSteps: React.FC<DeviceTreatmentStepsProps> = ({
  title,
  steps,
  bgColor = "bg-background"
}) => {
  return (
    <section className={`py-16 ${bgColor} text-balance`}>
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-4">
          <ScrollReveal side='left' className="text-2xl md:text-3xl font-medium text-font mb-2">
            {title}
          </ScrollReveal>
        </div>
        
        <div className="flex justify-center mb-8">
          <Divider delay="200ms" />
        </div>
        
        <div className="space-y-16 md:space-y-24">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-12`}
            >
              <ScrollReveal 
                side={index % 2 === 0 ? 'right' : 'left'} 
                delay={`${300}ms`}
                className="w-full md:w-1/2"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={step.imagePath || step.image || ''}
                    alt={`Step ${step.step}: ${step.title}`}
                    fill
                    className="object-contain border rounded-lg border-subfont/30"
                  />
                </div>
              </ScrollReveal>
              
              <ScrollReveal 
                side={index % 2 === 0 ? 'left' : 'right'} 
                delay={`${300}ms`}
                className="w-full md:w-1/2 flex flex-col"
              >
                {step.step && (
                  <div className={`flex items-center ${index % 2 === 0 ? 'justify-end' : 'justify-start'} mb-3`}>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${bgColor === "bg-background" ? "bg-font text-background" : "bg-background text-font"}`}>
                      STEP {step.step}
                    </span>
                  </div>
                )}
                {step.subtitle && (
                  <h4 className={`text-2xl md:text-3xl font-medium text-font mb-2 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    {step.subtitle}
                  </h4>
                )}
                <h3 className={`text-4xl md:text-5xl font-bold text-font mb-6 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  {step.title}
                </h3>
                {step.description && (
                  <p className={`flex flex-col gap-2 text-lg md:text-xl text-subfont ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    {step.description.split("\n").map((line, index) => (
                      <span key={index}>{line}</span>
                    ))}
                  </p>
                )}
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
