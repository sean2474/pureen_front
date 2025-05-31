import { Divider } from "@/components/Divider";
import { LocationIcon } from "@/components/Icons";
import { NaverMap } from "@/components/NaverMap";
import ScrollReveal from '@/components/ScrollReveal';
import HeroSlider from "@/widget/HeroSlider";
import Image from "next/image";

import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Metadata } from "next";
import { getPageMetadata } from "@/utils/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("home");
  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations();

  return (
    <main className="min-h-screen">
      <HeroSlider />

      {/* 첫 번째 섹션 */}
      <section className="m-auto p-5 bg-secondary">
        <div className="flex items-center justify-center flex-col max-w-4xl m-auto mt-20 p-5 space-y-8">
          <ScrollReveal className="text-2xl font-bold" side="top">
            {t("home.specialThreeTitle")}
          </ScrollReveal>

          <ScrollReveal side="left">
            <Divider />
          </ScrollReveal>

          <ScrollReveal
            className="text-center text-wrap max-w-2xl leading-loose"
            side="right"
          >
            {t("home.specialThreeDescription")}
          </ScrollReveal>

          <div className="grid grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-1">
            <Link href={"/about/intro#7-promises"}>
              <ScrollReveal delay="50ms">
                <div className="relative w-72 h-72 transition-all duration-500 hover:scale-[1.01] overflow-hidden group cursor-pointer">
                  <Image
                    src={"/main_page/banner_1.png"}
                    alt={""}
                    fill={true}
                    className="absolute z-0 filter hover:scale-125 transition-all duration-1000"
                  />
                  <div className="w-full h-full absolute bg-black opacity-50 z-10 pointer-events-none" />
                  <div
                    className="w-full h-full absolute z-20 pointer-events-none text-white 
                    flex flex-col justify-between py-12 items-center gap-4
                  "
                  >
                    <div className="text-3xl">
                      {t("home.banner1Title")}
                    </div>
                    <div className="text-sm text-balance text-center leading-snug w-11/12">
                      {t("home.banner1Description")}
                    </div>
                    <div className="border border-white rounded px-3 py-1 mt-3 group-hover:bg-white group-hover:text-font transition-all duration-500">
                      {t("home.banner1Button")}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </Link>

            <Link href={"/about/intro#clean-system"}>
              <ScrollReveal delay="100ms">
                <div className="relative w-72 h-72 transition-all duration-500 hover:scale-[1.01] overflow-hidden group cursor-pointer">
                  <Image
                    src={"/main_page/banner_2.png"}
                    alt={""}
                    fill={true}
                    className="absolute z-0 filter hover:scale-125 transition-all duration-1000"
                  />
                  <div className="w-full h-full absolute bg-black opacity-50 z-10 pointer-events-none" />
                  <div
                    className="w-full h-full absolute z-20 pointer-events-none text-white 
                    flex flex-col justify-between py-12 items-center gap-4
                  "
                  >
                    <div className="text-3xl">
                      {t("home.banner2Title")}
                    </div>
                    <div className="text-sm text-balance text-center leading-snug w-11/12">
                      {t("home.banner2Description")}
                    </div>
                    <div className="border border-white rounded px-3 py-1 mt-3 group-hover:bg-white group-hover:text-font transition-all duration-500">
                      {t("home.banner2Button")}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </Link>
          </div>
        </div>
        <div className="flex center mt-10 mb-14">
          <ScrollReveal side="top" className="">
            <Link href="https://m.booking.naver.com/booking/13/bizes/487902" target="_blank" rel="noopener noreferrer" className="border border-font bg-font text-background font-bold text-lg rounded px-6 py-3 mt-3 hover:bg-background hover:text-font transition-all duration-500">
              지금 예약하러 가기 
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 유튜브 섹션 */}
      <section className="m-auto p-5">
        <div className="max-w-4xl flex items-center justify-center flex-col m-auto my-20 space-y-8">
          <ScrollReveal side="top" className="text-2xl font-bold">
            {t("home.youtubeTitle")}
          </ScrollReveal>

          <ScrollReveal side="left">
            <Divider />
          </ScrollReveal>

          <ScrollReveal side="right">
            {t("home.youtubeSubtitle")}
          </ScrollReveal>

          <div className="w-dvw max-w-[776px] p-5 overflow-x-scroll overflow-y-hidden">
            <div className="grid grid-cols-3 gap-1 pt-2 min-w-[776px]">
              {[
                "https://www.youtube.com/watch?v=QJN2m8jImWY",
                "https://www.youtube.com/watch?v=y-bx0zbm8CY",
                "https://www.youtube.com/watch?v=RzbhMf3XwNs",
              ].map((v: string, i: number) => (
                <a target="_blank" href={v} className="w-64 h-64" key={i + 1}>
                  <ScrollReveal
                    delay={(i + 1) * 50 + "ms"}
                    className="relative w-64 h-64 overflow-hidden"
                  >
                    <Image
                      src={`/main_page/you_${i + 1}.png`}
                      // You can customize alt text if you prefer i18n or a dynamic label
                      alt={`유튜브 이미지 ${i + 1}`}
                      fill={true}
                      className="absolute filter hover:scale-110 transition-all duration-700 select-none"
                    />
                  </ScrollReveal>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 스케줄 섹션 */}
      <section className="m-auto py-5 px-1 lg:px-10 bg-secondary overflow-hidden">
        <ScrollReveal className="relative w-full lg:max-w-3xl aspect-square bg-secondary flex justify-center items-center m-auto">
          <Image
            src={`/schedule/schedule_${locale}.jpg`}
            alt={t("home.scheduleAlt")}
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

      {/* 지도 + 소개 섹션 */}
      <section className="h-svh flex w-dvw flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 h-full">
          <NaverMap />
        </div>
        <div className="w-full lg:w-1/2 h-full flex flex-col px-10 items-center justify-center">
          <section className="w-1/2 min-w-96 h-full flex flex-col justify-center gap-1 p-2 px-4">
            <ScrollReveal side="top" className="text-lg lg:text-xl mt-10">
              {t("home.pureSkinGreen")}
            </ScrollReveal>

            <ScrollReveal side="left" delay="100ms" className="text-3xl lg:text-5xl leading-tight font-bold">
              {t("home.pureenDermTitle")}
            </ScrollReveal>

            <ScrollReveal side="left" delay="200ms" className="text-base lg:text-lg mt-4 mr-10">
              {t("home.pureenDermDescription")}
            </ScrollReveal>

            <div className="flex my-5 gap-3 items-center justify-start">
              <ScrollReveal side="bottom" delay="300ms">
                <Link
                  href={"/about/map"}
                  className="
                    group w-40 text-font py-3 px-5 flex items-center justify-center 
                    rounded-full border-2 border-font font-bold
                    hover:bg-font/20 transition-all duration-300
                  "
                >
                  <LocationIcon
                    className="
                      w-6 h-6 mr-2 text-font
                      transition-colors duration-300
                    "
                  />
                  {t("home.locationButton")}
                </Link>
              </ScrollReveal>
              <ScrollReveal side="bottom" delay="300ms">
                <Link href="https://m.booking.naver.com/booking/13/bizes/487902" target="_blank" rel="noopener noreferrer" className="border border-font bg-font text-background text-lg rounded-full px-5 py-3 hover:bg-background hover:text-font transition-all duration-500">
                  지금 예약하러 가기 
                </Link>
              </ScrollReveal>
            </div>

          </section>
        </div>
      </section>
    </main>
  );
}
