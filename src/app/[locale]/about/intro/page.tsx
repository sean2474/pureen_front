// app/about/intro.tsx

import { Divider } from "@/components/Divider";
import ScrollReveal from '@/components/ScrollReveal';
import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { getPageMetadata } from "@/utils/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("aboutIntro");
  return {
    title: metadata.title,
    description: metadata.description
  };
}

export default async function HomePage() {
  const t = await getTranslations();

  return (
    <main>
      {/* Banner */}
      <section className="bg-white relative text-balance w-full h-svh overflow-hidden">
        <div className="bg-[url('/intro/banner-1-mb.jpg')] md:bg-[url('/intro/banner.jpg')] bg-cover bg-no-repeat bg-left md:bg-right absolute w-full h-full top-8 left-0">
          <div className="ml-10 lg:ml-40 h-full max-w-72 w-1/2 lg:w-auto flex flex-col items-start justify-center gap-2 lg:gap-4">
            <ScrollReveal side="right" className="subtitle">
              {t("aboutIntro.banner.subtitle")}
            </ScrollReveal>
            <ScrollReveal side="left" className="title -ml-1 lg:-ml-2">
              {t("aboutIntro.banner.title")}
            </ScrollReveal>
            <ScrollReveal side="bottom" className="paragraph mt-2 lg:mt-4">
              {t("aboutIntro.banner.paragraph")}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="flex bg-secondary flex-col md:flex-row p-5 md:p-0">
        <ScrollReveal side="left" className="w-full md:w-1/2">
          <div className="w-full overflow-hidden">
            <Image
              src={"/intro/banner-2.jpg"}
              alt={"banner 2"}
              width={500}
              height={0}
              className="w-full h-auto filter hover:scale-105 transition-all duration-700 select-none"
            />
          </div>
        </ScrollReveal>
        <div className="flex flex-col text-font items-start md:items-end justify-center text-start md:text-end gap-2 w-full md:w-[33%] m-1 md:m-auto">
          <ScrollReveal side="left" className="subtitle">
            {t("aboutIntro.section2.subtitle")}
          </ScrollReveal>
          <ScrollReveal side="left" delay="100ms" className="title-sm font-semibold">
            {t("aboutIntro.section2.title")}
          </ScrollReveal>
          <ScrollReveal side="left" delay="200ms" className="paragraph mt-3">
            {t("aboutIntro.section2.paragraph")}
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 */}
      <section className="flex flex-col items-center justify-center py-20 gap-10 w-3/4 lg:w-1/2 m-auto text-center font-bold border-b border-font border-solid border-opacity-30">
        <ScrollReveal side="top" className="text-xl text-font">
          {t("aboutIntro.section3.heading1")} <span className="text-light">{t("aboutIntro.section3.heading2")}</span>
        </ScrollReveal>
        <Divider />
        <ScrollReveal side="right" className="paragraph-sm space-y-3">
          <div>{t("aboutIntro.section3.paragraph1")}</div>
          <div>{t("aboutIntro.section3.paragraph2")}</div>
          <div>{t("aboutIntro.section3.paragraph3")}</div>
        </ScrollReveal>
      </section>

      {/* Section 4 */}
      <section id="7-promises" className="flex flex-col items-center justify-center py-20 mb-5 gap-10 w-3/4 m-auto text-center font-bold">
        <ScrollReveal side="top" className="text-xl text-font">
          {t("aboutIntro.section4.heading1")} <span className="text-light">{t("aboutIntro.section4.heading2")}</span>
        </ScrollReveal>
        <Divider />
        <ScrollReveal side="right" className="paragraph">
          {t("aboutIntro.section4.paragraph1")}
        </ScrollReveal>
        <ScrollReveal side="left" className="paragraph-sm space-y-3">
          <div>{t("aboutIntro.section4.list1")}</div>
          <div>{t("aboutIntro.section4.list2")}</div>
          <div>{t("aboutIntro.section4.list3")}</div>
          <div>{t("aboutIntro.section4.list4")}</div>
          <div>{t("aboutIntro.section4.list5")}</div>
          <div>{t("aboutIntro.section4.list6")}</div>
          <div>{t("aboutIntro.section4.list7")}</div>
        </ScrollReveal>
      </section>

      {/* Section 5 */}
      <section id="clean-system" className="flex bg-secondary flex-col md:flex-row p-5 md:p-0">
        <div className="flex flex-col text-font items-start justify-center text-start gap-2 w-full md:w-[33%] order-2 m-1 md:m-auto">
          <ScrollReveal side="left" className="title font-extrabold">
            {t("aboutIntro.section5.heading")}
          </ScrollReveal>
          <ScrollReveal side="left" delay="100ms" className="paragraph mt-3 font-bold">
            {t("aboutIntro.section5.paragraph1")}
          </ScrollReveal>
          <ScrollReveal
            side="left"
            delay="200ms"
            className="paragraph-sm mt-3 font-bold"
          >
            {t("aboutIntro.section5.paragraph2")}
          </ScrollReveal>
        </div>
        <ScrollReveal side="left" className="order-1 w-full md:order-2 md:w-1/2">
          <div className="w-full overflow-hidden">
            <Image
              src={"/intro/banner-3.jpg"}
              alt={"banner 3"}
              width={500}
              height={0}
              className="w-full h-auto filter hover:scale-105 transition-all duration-700 select-none"
            />
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
