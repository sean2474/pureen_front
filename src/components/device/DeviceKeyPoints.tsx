'use client';

import { Divider } from "../Divider";
import ScrollReveal from "../ScrollReveal";

interface KeyPoint {
  title?: string;
  content: string;
  icon?: string;
}

interface DeviceKeyPointsProps {
  title: string;
  subtitle?: string;
  points: KeyPoint[];
  bulletStyle?: 'number' | 'bullet' | 'check' | 'none';
  bgColor?: string;
}

/**
 * Key points/bullet points section for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceKeyPoints 
 *   title="스킨 보톡스의 장점" 
 *   points={[
 *     { content: "얼굴 전체의 피부 진피층에 광범위하게 주입" },
 *     { content: "피부탄력, 잔주름 개선, 리프팅 효과" }
 *   ]}
 *   bulletStyle="bullet"
 * />
 * ```
 */
export const DeviceKeyPoints: React.FC<DeviceKeyPointsProps> = ({
  title,
  subtitle,
  points,
  bulletStyle = 'bullet',
  bgColor = "bg-background"
}) => {
  const getBulletStyle = (index: number) => {
    switch (bulletStyle) {
      case 'number':
        return <span className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center font-bold text-xl">{index + 1}</span>;
      case 'bullet':
        return <span className="w-8 h-8 mt-2 flex-shrink-0 rounded-full"></span>;
      case 'check':
        return (
          <span className="w-8 h-8 flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </span>
        );
      case 'none':
      default:
        return null;
    }
  };

  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-4">
          <ScrollReveal side="left" className="text-2xl md:text-3xl font-medium text-font mb-2">
            {title}
          </ScrollReveal>
          {subtitle && (
            <ScrollReveal side="left" delay="100ms" className="text-lg text-subfont">
              {subtitle}
            </ScrollReveal>
          )}
        </div>
        <div className="flex justify-center mb-5">
          <Divider delay="200ms" />
        </div>
        <div className="space-y-4">
          {points.map((point, index) => (
            <ScrollReveal side='left' delay={`${index * 100 + 200}ms`} key={index} className={`flex gap-4 items-start font-semibold rounded-lg p-4 text-background ${bgColor === "bg-background" ? "bg-secondary text-font" : "bg-light text-background"}`}>
              {getBulletStyle(index)}
              <div>
                {point.title && (
                  <h3 className="text-lg mb-1 font-bold">{point.title}</h3>
                )}
                <p className="text-base md:text-lg mt-[1px]">
                  {point.content}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
