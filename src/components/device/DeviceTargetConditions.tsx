'use client';

import ScrollReveal from "../ScrollReveal";

interface TargetCondition {
  title: string;
  description?: string;
}

interface DeviceTargetConditionsProps {
  title: string;
  conditions: TargetCondition[];
  bgColor?: string;
}

/**
 * Target conditions section for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceTargetConditions
 *   title="레블라이트 SI 레이저로 어떤 것들이 치료되나요?" 
 *   conditions={[
 *     { title: "토닝", description: "피부톤, 피부결 개선" },
 *     { title: "문신" }
 *   ]}
 * />
 * ```
 */
export const DeviceTargetConditions: React.FC<DeviceTargetConditionsProps> = ({
  title,
  conditions,
  bgColor = "bg-white"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal side='left' delay='100ms'>
          <h2 className="text-3xl md:text-4xl font-medium text-font mb-12 text-center">
            {title}
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {conditions.map((condition, index) => (
            <ScrollReveal side='left' delay={`${index * 100 + 200}ms`} key={index}>
            <div className="rounded-full p-6 text-center flex flex-col items-center justify-center bg-font text-background aspect-square">
              <div>
                <h3 className="text-3xl md:text-4xl font-medium mb-2">
                  {condition.title}
                </h3>
              </div>
              {condition.description && (
                <p className="text-lg md:text-xl text-background">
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
