'use client';

import ScrollReveal from '../ScrollReveal';
import { Divider } from '../Divider';
import { PrecautionsSection } from '@/types/program';

type DevicePrecautionsProps = Omit<PrecautionsSection, 'type'> & {
  bgColor?: string;
}

/**
 * Post-treatment precautions component for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DevicePrecautions 
 *   title="시술 후 주의사항" 
 *   precautions={[
 *     { content: "시술 후 1주일정도는 멍과 붓기가 있을 수 있지만 시간이 지나면 자연스럽게 사라집니다." },
 *     { content: "시술 후 시술 부위를 문지르거나 자극을 주는 행동은 삼가주세요." }
 *   ]}
 * />
 * ```
 */
export const DevicePrecautions: React.FC<DevicePrecautionsProps> = ({
  title,
  precautions,
  bgColor = "bg-background"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-4">
          <ScrollReveal side='left' className="text-2xl md:text-3xl font-medium text-font mb-2">
            {title}
          </ScrollReveal>
        </div>
        
        <div className="flex justify-center mb-8">
          <Divider delay="200ms" />
        </div>
        
        <div className={`rounded-lg p-6 md:p-8 ${bgColor === "bg-background" ? "bg-secondary" : "bg-light"}`}>
          <div className="space-y-4">
            {precautions.map((precaution, index) => (
              <ScrollReveal 
                key={index} 
                side='left'
                delay={`${index * 100 + 300}ms`}
                className="flex gap-3 items-start"
              >
                <div className={`w-8 h-8 flex-shrink-0 rounded-full ${bgColor === "bg-background" ? "bg-font text-background" : "bg-secondary text-font"} flex items-center justify-center font-medium text-lg`}>
                  {index + 1}
                </div>
                <p className={`pt-1 ${bgColor === "bg-background" ? "text-font" : "text-background"}`}>{precaution.content}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
