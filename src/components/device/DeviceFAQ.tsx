'use client';

interface FAQ {
  question: string;
  answer: string;
}

interface DeviceFAQProps {
  title: string;
  faqs: FAQ[];
  bgColor?: string;
}

/**
 * FAQ section for device pages
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceFAQ
 *   title="레블라이트 SI Q&A" 
 *   faqs={[
 *     { question: "기미가 치료되나요?", answer: "기존의 기미 치료와 달리..." },
 *     { question: "유지치료를 해야 하나요?", answer: "기미는 유전적, 외부적인..." }
 *   ]}
 * />
 * ```
 */
export const DeviceFAQ: React.FC<DeviceFAQProps> = ({
  title,
  faqs,
  bgColor = "bg-white"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-medium text-brown-800 mb-8 text-center">
          {title}
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-beige-200 pb-6">
              <h3 className="text-lg md:text-xl font-medium text-brown-800 mb-3">
                Q. {faq.question}
              </h3>
              <p className="text-base md:text-lg text-brown-700">
                A. {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
