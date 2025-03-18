import ScrollReveal from "@/components/ScrollReveal";
import { getLocale } from "next-intl/server";
import Image from "next/image";

export default async function page() {
  const locale = await getLocale();
  return (
    <section className="m-auto pb-5 pt-16 lg:pt-36 px-10 bg-secondary overflow-hidden">
      <ScrollReveal className="relative w-full lg:max-w-3xl aspect-square bg-secondary flex justify-center items-center m-auto">
        <Image
          src={`/schedule/schedule_${locale}.jpg`}
          alt="스케줄"
          fill
          className="
            object-cover 
            filter 
            hover:scale-110 
            transition-all 
            duration-700 
            select-none 
          "
        />
      </ScrollReveal>
  </section>
  )
}