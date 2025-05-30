import { Program } from "@/types/program";

export const ldmData: Program = {
  id: "ldm",
  title: "유럽의 명품 LDM",
  subtitle: "피부노화의 원인을 잡아주는",
  heroImage: "/images/programs/ldm/hero.png",
  description: [
    "LDM 레이저는 피부노화의 원인을 잡아주고 히알루론(GAG)의 균형을 잡아주어 건조하지않고 촉촉한 피부로 가꾸어 줍니다."
  ],
  sections: [
    {
      type: "keyPoints",
      title: "LDM시술의 효과",
      points: [
        { 
          title: "히알루론", 
          content: "히알루론(GAG)의 균형을 잡아주어 물방울 피부를 만들어줍니다." 
        },
        { 
          title: "피부 밸런스 UP", 
          content: "균형 잡힌 피부 조직 발현, Skin Balancing에 탁월한 효과가 있습니다." 
        },
        { 
          title: "피부 방어력 UP", 
          content: "피부 트러블 및 질환 유발을 완화시켜 줌으로서 피부의 방어력을 증대시킵니다." 
        },
        { 
          title: "콜라겐", 
          content: "콜라겐의 지속적인 생산을 돕습니다." 
        }
      ]
    },
    {
      type: "processSteps",
      title: "LDM의 장점",
      steps: [
        { step: 1, description: "", title: "통증과 붓기가 없어 일상 생활에 전혀 지장을 주지 않습니다. (시술 시 마취크림 X)" },
        { step: 2, description: "", title: "특허받은 LDM(Local Dynamic Micro wave) 기술로 시술 즉시 피부 결 및 피부톤이 개선됨을 느낄 수 있습니다." },
        { step: 3, description: "", title: "피부 자극 없이 건강하게 피부를 개선할 수 있습니다." },
        { step: 4, description: "", title: "타이트닝/리프팅의 미용 시술과 피부 문제점 개선을 동시에 해결 할 수 있습니다." },
        { step: 5, description: "", title: "다른 시술 (레이저, RF, 필러, 수술 등)과 복합 시술 시 효과는 UP. 부작용은 DOWN" }
      ]
    },
    // TODO: 다국화 지원할때 이미지 바뀌어야됨
    {
      type: "beforeAfter",
      title: "LDM 시술전/후 피부",
      items: [
        {
          title: "피부 산성막 및 수분 개선",
          before: "/images/programs/ldm/before1-ko.jpg", // 형식 : before1-ko.jpg, before1-en.jpg, before1-jp.jpg
          after: "/images/programs/ldm/after1-ko.jpg", // 형식 : after1-ko.jpg, after1-en.jpg, after1-jp.jpg
        },
        {
          title: "피부 표면 탄력 개선",
          before: "/images/programs/ldm/before2-ko.jpg", // 형식 : before2-ko.jpg, before2-en.jpg, before2-jp.jpg
          after: "/images/programs/ldm/after2-ko.jpg" // 형식 : after2-ko.jpg, after2-en.jpg, after2-jp.jpg
        }
      ]
    },
    {
      type: "featureGrid",
      title: "LDM의 다양한 치료 프로그램",
      features: [
        { 
          title: "물방울 리프팅", 
          description: "피부 물광 피부탄력, 잔주름, 모공에 효과적인 치료" 
        },
        { 
          title: "LDM 자가재생술", 
          description: "피부재생 (민간성피부), 모공, 피부 톤, 피부트러블에 효과적인 치료" 
        },
        { 
          title: "LDM 안면홍조", 
          description: "피부결, 모공, 안면홍조, 피부트러블에 효과적인 치료" 
        },
        { 
          title: "LDM Acne Vaccine", 
          description: "피부결, 모공, 여드름, 여드름홍조, 여드름흉터 예방 및 감소에 효과적인 치료" 
        }
      ],
      columns: 2
    }
  ]
};
