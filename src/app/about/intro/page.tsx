import { Divider } from "@/components/Divider";
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";

export default function page() { 
  return ( 
    <main className="">
      <section className="bg-white relative break-keep text-balance w-full h-svh overflow-hidden">
        <div className="bg-[url('/intro/banner-1-mb.jpg')] md:bg-[url('/intro/banner.jpg')] bg-cover bg-no-repeat bg-left md:bg-right absolute w-full h-full top-8 left-0">
          <div className="ml-10 lg:ml-40 h-full max-w-72 w-1/2 lg:w-auto flex flex-col items-start justify-center gap-2 lg:gap-4">
            <ScrollReveal side="right" className="subtitle"> PUREEN DERMATOLOGY </ScrollReveal>
            <ScrollReveal side="left" className="title -ml-1 lg:-ml-2"> 원장 인사말 </ScrollReveal>
            <ScrollReveal side="bottom" className="paragraph mt-2 lg:mt-4"> 퓨린은 항상 친절함과 자신의 변화된 피부에 만족감을 드리기 위해 최선을 다합니다. </ScrollReveal>
          </div>
        </div>
      </section>
      <section className="flex bg-secondary flex-col md:flex-row p-5 md:p-0">
        <ScrollReveal side="left" className="w-full md:w-1/2">
          <div className="w-full overflow-hidden">
            <Image src={"/intro/banner-2.jpg"} alt={"banner 2"} width={500} height={0} className="w-full h-auto filter hover:scale-105 transition-all duration-700 select-none"/>
          </div>
        </ScrollReveal>
        <div className="flex flex-col text-font items-start md:items-end justify-center text-start md:text-end gap-2 w-full md:w-[33%] m-10 md:m-auto">
          <ScrollReveal side="left" className="subtitle"> 퓨린피부과 피부과 전문의 </ScrollReveal>
          <ScrollReveal side="left" delay="100ms" className="title-sm font-semibold"> 김연진 대표원장 </ScrollReveal>
          <ScrollReveal side="left" delay="200ms" className="paragraph mt-3"> 자연스러운 아름다움을 중요시하고 안전한 시술과 좋은 장비만을 고집하며 항상 공부하고 발전하는 퓨린피부과가 되겠습니다. </ScrollReveal>
        </div>
      </section>
      <section className="flex flex-col items-center justify-center py-20 gap-10 w-1/2 m-auto text-center font-bold border-b border-font border-solid border-opacity-30">
        <ScrollReveal side="top" className="text-xl text-font">
          퓨린만의 <span className="text-light">특별한 3가지</span>
        </ScrollReveal>
        <Divider />
        <ScrollReveal side="right" className="paragraph-sm space-y-3">
          <div> 퓨린피부과는 시작부터 지금까지 안전과 좋은 제품, 청결을 가장 중요시합니다. </div>
          <div> 퓨린피부과는 편리함이나 비용과 타협하지않고늘 최고의 것을 추구하며 운영하고 있습니다. </div>
          <div> '김연진 대표원장'은 피부과 전문의로서 2002년 개원 이래로 꾸준한 연구와 시술 경력을 바탕으로 병원을 운영해오고 있습니다. </div>
        </ScrollReveal>
      </section>
      <section className="flex flex-col items-center justify-center py-20 mb-5 gap-10 w-3/4 m-auto text-center font-bold">
        <ScrollReveal side="top" className="text-xl text-font">
          퓨린피부과의 <span className="text-light">7가지 약속</span>
        </ScrollReveal>
        <Divider />
        <ScrollReveal side="right" className="paragraph">항상 퓨린 피부과를 찾아 주시는 분들께 감사한 마음을
        지키며 7가지 약속을 만들고 지켜 나가고자 합니다.</ScrollReveal>
        <ScrollReveal side="left" className="paragraph-sm space-y-3">
          <div> 1. 환자들을 나와 내 가족과 같이 생각하는 병원 </div>
          <div> 2. 직접 경험해보고 좋은 것만 도입하는 병원 </div>
          <div> 3. 좋은 장비와 재료를 사용하여 치료하는 병원 </div>
          <div> 4. 무리한 시술을 하지 않고 안전을 최우선으로 하는 병원 </div>
          <div> 5. 정직한 진료, 비용대비 가장 좋은 치료를 하기위해 노력하는 병원 </div>
          <div> 6. 늘 공부하고 연구하는 병원 </div>
          <div> 7. 피부의 기본이 되는 질환치료를 중시하는 병원 </div>
        </ScrollReveal>
      </section>
      <section className="flex bg-secondary flex-col md:flex-row p-5 md:p-0">
        <div className="flex flex-col text-font items-start justify-center text-start gap-2 w-full md:w-[33%] order-2 m-10 md:m-auto">
          <ScrollReveal side="left" className="title font-extrabold"> CLEAN SYSTEM </ScrollReveal>
          <ScrollReveal side="left" delay="100ms" className="paragraph mt-3 font-bold"> 퓨린은 치료 시 마다 사용되는 기구를 멸균소독하고 1인1기구 사용을 원칙으로 위생관리에 철저한 CLEAN SYSTEM 을 적용하고 있습니다. </ScrollReveal>
          <ScrollReveal side="left" delay="200ms" className="paragraph-sm mt-3 font-bold"> *포셉, 여드름 압출기, 가위 등 치료 시 사용되는 기구는 1회용 소독포로 소독. 여드름 압출기, 사마귀, 티눈 시술 시 1일1기구 / 1회용 해면 사용. </ScrollReveal>
        </div>
        <ScrollReveal side="left" className="order-1 w-full md:order-2 md:w-1/2">
          <div className="w-full overflow-hidden">
            <Image src={"/intro/banner-3.jpg"} alt={"banner 3"} width={500} height={0} className="w-full h-auto filter hover:scale-105 transition-all duration-700 select-none"/>
          </div>
        </ScrollReveal>
      </section>
    </main>
  )
}