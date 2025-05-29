'use client';

import { useState } from 'react';
import ScrollReveal from '../ScrollReveal';
import { Divider } from '../Divider';
import { FaqSection } from '@/types/program';

type DeviceFAQProps = Omit<FaqSection, 'type'> & {
  bgColor?: string;
}

/**
 * FAQ component for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceFAQ 
 *   title="자주 묻는 질문" 
 *   faqs={[
 *     { question: "시술 효과는 얼마나 지속되나요?", answer: "일반적으로 3-6개월간 효과가 지속됩니다." },
 *     { question: "부작용이 있나요?", answer: "일시적인 붓기나 홍조가 있을 수 있습니다." }
 *   ]}
 * />
 * ```
 */
export const DeviceFAQ: React.FC<DeviceFAQProps> = ({
  title,
  faqs,
  bgColor = "bg-background"
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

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

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <ScrollReveal 
              key={index} 
              side='left'
              delay={`${index * 100 + 300}ms`}
              className={`overflow-hidden`}
            >
              <button
                className={`transition-all duration-300 rounded-t-lg w-full text-left p-5 flex justify-between items-center focus:outline-none border-b border-subfont ${openIndex === index ? (bgColor === "bg-background" ? "bg-secondary" : "bg-font") : (bgColor === "bg-background" ? "bg-background" : "bg-secondary")}`}
                onClick={() => toggleFAQ(index)}
              >
                <span className={`text-lg font-medium ${openIndex === index ? "text-background" : "text-font"}`}>{faq.question}</span>
                <span className="text-subfont">
                  {openIndex === index ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </span>
              </button>
              <div className='overflow-hidden'>
                <div className={`p-5 border-t transition-all duration-300 ${bgColor === "bg-background" ? "bg-background border-secondary" : "bg-secondary border-light"} ${openIndex === index ? "translate-y-0 h-auto" : "-translate-y-[1000px] h-0"}`}>
                  <p className="text-base text-font">{faq.answer}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
