'use client';

import Image from 'next/image';
import ScrollReveal from "../ScrollReveal";
import { ImageSection } from "@/types/program";

type DeviceImageProps = Omit<ImageSection, 'type'> & {
  bgColor?: string;
}

export const DeviceImage: React.FC<DeviceImageProps> = ({
  imagePath,
  bgColor = "bg-background"
}) => {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <ScrollReveal side='left' delay='300ms' className="w-full">
          <div className="relative aspect-video w-full overflow-hidden">
            <Image 
              src={imagePath}
              alt="Program Image"
              fill
              className="object-cover"
              priority
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
