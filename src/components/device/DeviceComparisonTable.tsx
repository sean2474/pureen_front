'use client';

import ScrollReveal from '../ScrollReveal';
import { Divider } from '../Divider';

interface ComparisonItem {
  title: string;
  description?: string;
  features: string[];
}

interface DeviceComparisonTableProps {
  title: string;
  subtitle?: string;
  items: ComparisonItem[];
  bgColor?: string;
}

/**
 * Comparison table component for device pages, showing different modes or methods
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceComparisonTable 
 *   title="4가지 맞춤형 모드" 
 *   items={[
 *     { 
 *       title: "532nml", 
 *       description: "표피 가까운 부위에 효과적",
 *       features: ["얕은 부위의 혈관, 색소 개선", "확산성 혈관 홍반 개선"] 
 *     },
 *     { 
 *       title: "1064nml", 
 *       description: "깊은 부위에 효과적",
 *       features: ["깊은 부위의 혈관, 색소 개선", "잡티, 주근깨, 어두운 혈관"] 
 *     }
 *   ]}
 * />
 * ```
 */
export const DeviceComparisonTable: React.FC<DeviceComparisonTableProps> = ({
  title,
  subtitle,
  items,
  bgColor = "bg-background"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-5xl mx-auto px-4 md:px-6">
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
        
        <div className="grid grid-cols-1 gap-6 md:gap-8">
          {items.map((item, index) => (
            <ScrollReveal 
              key={index} 
              side='left'
              delay={`${index * 100 + 300}ms`}
              className="overflow-hidden"
            >
              <div className={`rounded-lg overflow-hidden shadow-sm ${bgColor === "bg-background" ? "border border-secondary" : "border border-light"}`}>
                <div className={`px-6 py-4 ${bgColor === "bg-background" ? "bg-font text-background" : "bg-secondary text-font"}`}>
                  <h3 className="text-xl md:text-2xl font-medium">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-1 text-sm md:text-base opacity-90">
                      {item.description}
                    </p>
                  )}
                </div>
                <div className={`px-6 py-4 ${bgColor === "bg-background" ? "bg-secondary" : "bg-light"}`}>
                  <ul className={`space-y-2 ${bgColor === "bg-background" ? "text-font" : "text-background"}`}>
                    {item.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <p>{feature}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
