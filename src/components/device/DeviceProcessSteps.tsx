'use client';

import ScrollReveal from "../ScrollReveal";

interface Step {
  step: number;
  title: string;
  image?: string;
}

interface DeviceProcessStepsProps {
  title: string;
  steps: Step[];
  bgColor?: string;
}

/**
 * Process steps/procedure section for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceProcessSteps 
 *   title="레블라이트 SI의 장점" 
 *   steps={[
 *     { step: 1, title: "레이저로 피부 깊숙한 곳까지 조사합니다." },
 *     { step: 2, title: "진피층의 색소만 선택하여 파괴합니다." }
 *   ]}
 * />
 * ```
 */
export const DeviceProcessSteps: React.FC<DeviceProcessStepsProps> = ({
  title,
  steps,
  bgColor = "bg-beige-50"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <ScrollReveal side='left' delay='100ms' className="text-2xl md:text-3xl font-medium text-brown-800 mb-8 text-center">
          {title}
        </ScrollReveal>
        <div className="space-y-6">
          {steps.map((step) => (
            <ScrollReveal side='left' delay={`${step.step * 100 + 200}ms`} key={step.step} className="bg-white p-6 rounded-lg shadow-sm flex items-center gap-6">
              <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 rounded-lg bg-font flex items-center justify-center text-background font-bold text-2xl md:text-3xl">
                {step.step}
              </div>
              <p className="flex-grow text-base md:text-lg text-brown-700">
                {step.title}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
