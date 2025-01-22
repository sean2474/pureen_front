import { LocationIcon } from "@/components/Icons";
import { NaverMap } from "@/components/NaverMap";
import ScrollReveal from "@/components/ScrollReveal";
import HeroSlider from "@/widget/HeroSlider";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const Divider = () => (
    <ScrollReveal className="w-8 border border-gray-400 h-0" side="left"/>
  )
  return (
    <main className="min-h-screen">
      <HeroSlider />
      <section className="m-auto p-5 bg-secondary">
        <div className="flex items-center justify-center flex-col max-w-4xl m-auto mt-20 p-5 space-y-8">
          <ScrollReveal className="text-2xl font-bold" side="top">
            퓨린만의 특별한 3가지
          </ScrollReveal>
          <ScrollReveal side="left">
            <Divider />
          </ScrollReveal>
          <ScrollReveal className="text-center text-wrap max-w-2xl leading-loose" side="right">
            퓨린피부과는 시작부터 지금까지 안전과 좋은 제품, 청결을 가장 중요시합니다. 퓨린피부과는 편리함이나 비용과 타협하지않고늘 최고의 것을 추구하며 운영하고 있습니다. ‘김연진 대표원장’은 피부과 전문의로서 2002년 개원 이래로 꾸준한 연구와 시술 경력을 바탕으로 병원을 운영해오고 있습니다.
          </ScrollReveal>
          <div className="grid grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-1">
            <ScrollReveal delay="50ms">
              <div className="relative w-72 h-72 transition-all duration-500 hover:scale-[1.01] overflow-hidden group cursor-pointer">
                <Image src={"/main_page/banner_1.png"} alt={""} fill={true} className="absolute z-0 filter hover:scale-125 transition-all duration-1000"/>
                <div className="w-full h-full absolute bg-black opacity-50 z-10 pointer-events-none" />
                <div className="w-full h-full absolute z-20 pointer-events-none text-white 
                  flex flex-col justify-between py-12 items-center gap-4
                ">
                  <div className="text-3xl">
                    7가지 <span className="text-background">약속</span>
                  </div>
                  <div className="text-sm text-balance text-center leading-snug break-keep w-11/12">
                    항상 퓨린 피부과를 찾아 주시는 분들께 감사한 마음을 지키며 아래 7가지 약속을 만들고 지켜 나가자고 합니다
                  </div>
                  <div className="border border-white rounded px-3 py-1 mt-3 group-hover:bg-white group-hover:text-font transition-all duration-500">
                    자세히 보기
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay="100ms">
            <div className="relative w-72 h-72 transition-all duration-500 hover:scale-[1.01] overflow-hidden group cursor-pointer">
                <Image src={"/main_page/banner_2.png"} alt={""} fill={true} className="absolute z-0 filter hover:scale-125 transition-all duration-1000"/>
                <div className="w-full h-full absolute bg-black opacity-50 z-10 pointer-events-none" />
                <div className="w-full h-full absolute z-20 pointer-events-none text-white 
                  flex flex-col justify-between py-12 items-center gap-4
                ">
                  <div className="text-3xl">
                    CLEAN <span className="text-background">SYSTEM</span>
                  </div>
                  <div className="text-sm text-balance text-center leading-snug break-keep w-11/12">
                    '김연진 대표원장'은 피부과 전문의로서 20여년에 가까운 시간동안 꾸준한 연구와 시술 경력을 바탕으로 병원을 운영해오고 있습니다.
                  </div>
                  <div className="border border-white rounded px-3 py-1 mt-3 group-hover:bg-white group-hover:text-font transition-all duration-500">
                    자세히 보기
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <section className="m-auto p-5">
        <div className="max-w-4xl flex items-center justify-center flex-col m-auto my-20 space-y-8">
          <ScrollReveal side="top" className="text-2xl font-bold">
            PUREEN YOUTUBE
          </ScrollReveal>
          <ScrollReveal side="left">
            <Divider />
          </ScrollReveal>
          <ScrollReveal side="right">
            퓨린피부과 피부과전문의 김연진의 #시크릿노트
          </ScrollReveal>
          <div className="w-dvw max-w-[776px] p-5 overflow-x-scroll overflow-y-hidden">
            <div className="grid grid-cols-3 gap-1 pt-2 min-w-[776px]">
              {[
                'https://www.youtube.com/watch?v=QJN2m8jImWY', 
                'https://www.youtube.com/watch?v=y-bx0zbm8CY', 
                'https://www.youtube.com/watch?v=RzbhMf3XwNs'].map((v: string, i: number) => (
                <a target="_blank" href={v} className="w-64 h-64" key={i+1}>
                  <ScrollReveal delay={(i+1) * 50 + "ms"} className="relative w-64 h-64 overflow-hidden">
                    <Image src={`/main_page/you_${i+1}.png`} alt={`유튜브 이미지 ${i}`} fill={true} className="absolute filter hover:scale-110 transition-all duration-700 select-none"/>
                  </ScrollReveal>
                </a>
              ))
              }
            </div>
          </div>
          </div>
      </section>
      <section className="m-auto py-5 px-1 lg:px-10 bg-secondary overflow-hidden">
        <ScrollReveal className="relative w-full lg:max-w-3xl aspect-square bg-secondary flex justify-center items-center m-auto">
          <Image
            src="/schedule/schedule.jpg"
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
      <section className="h-svh flex w-dvw flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 h-full">
          <NaverMap />
        </div>
        <div className="w-full lg:w-1/2 h-full flex flex-col px-10 items-center justify-center">
          <section className="w-1/2 min-w-96 h-full flex flex-col justify-center gap-1 p-2 px-4 break-keep">
            <div className="text-lg lg:text-xl mt-10">
              PURE SKIN GREEN DERMATOLOGY
            </div>
            <div className="text-3xl lg:text-5xl leading-tight font-bold">
              PUREEN<br />
              DERMATOLOGY
            </div>
            <div className="text-base lg:text-lg mt-4 mr-10">
              퓨린피부과는 시작부터 지금까지 안전, 좋은제품, 청결을 가장 중요시하며 편리함이나 비용과 타협하지않고 늘 최고의 것을 추구합니다.
            </div>
              <Link href={"/about/map"} className="
                group w-40 my-5
                bg-font text-white py-3 px-5 flex items-center justify-center 
                rounded-full border-2 border-font
                hover:bg-secondary hover:text-font transition-all duration-300
              ">
                <LocationIcon 
                  className="
                    w-6 h-6 mr-2 
                    text-white group-hover:text-font
                    transition-colors duration-300
                  "
                />
                오시는길
              </Link>
          </section>
        </div>
      </section>
    </main>
  );
}
