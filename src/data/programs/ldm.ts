import { Program } from "@/types/program";

export const ldmData: Program = {
  id: "ldm",
  title: "LDM",
  subtitle: "피부노화의 원인을 잡아주는 유럽의 명품",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXc_h46q9r-Pzk-nwop9HqIs-13hQ2Rht9T_T7kHNBa5ZM5NlcKbwyw09-btPMF5Oy5aJOSpvoTOZ2fz_nZGwb3iD0U5F2EaCzMQdtZGy4FEA1Fw9MydG1VJUr4JyxhRmB3MNTo?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "LDM 레이저는 피부노화의 원인을 잡아주고 히알루론(GAG)의 균형을 잡아주어 건조하지않고 촉촉한 피부로 가꾸어 줍니다."
  ],
  sections: [
    {
      type: "about",
      title: "LDM이란?",
      content: "LDM은 Local Dynamic Micro wave의 약자로, 특허받은 기술을 통해 시술 즉시 피부 결 및 피부톤 개선이 가능한 첨단 피부 케어 시술입니다. 피부 자극 없이 건강하게 피부를 개선하며, 타이트닝/리프팅의 미용 시술과 피부 문제점 개선을 동시에 해결할 수 있습니다. 다른 시술(레이저, RF, 필러, 수술 등)과 복합 시술 시에도 효과는 높이고 부작용은 낮춰줍니다.",
      image: "/images/programs/thermage/3.png"
    },
    {
      type: "effects",
      title: "LDM시술의 효과",
      effects: [
        { 
          title: "히알루론", 
          description: "히알루론(GAG)의 균형을 잡아주어 물방울 피부를 만들어줍니다." 
        },
        { 
          title: "피부 밸런스 UP", 
          description: "균형 잡힌 피부 조직 발현, Skin Balancing에 탁월한 효과가 있습니다." 
        },
        { 
          title: "피부 방어력 UP", 
          description: "피부 트러블 및 질환 유발을 완화시켜 줌으로서 피부의 방어력을 증대시킵니다." 
        },
        { 
          title: "콜라겐", 
          description: "콜라겐의 지속적인 생산을 돕습니다." 
        }
      ]
    },
    {
      type: "keyPoints",
      title: "LDM의 장점",
      points: [
        { content: "통증과 붓기가 없어 일상 생활에 전혀 지장을 주지 않습니다. (시술 시 마취크림 X)" },
        { content: "특허받은 LDM(Local Dynamic Micro wave) 기술로 시술 즉시 피부 결 및 피부톤이 개선됨을 느낄 수 있습니다." },
        { content: "피부 자극 없이 건강하게 피부를 개선할 수 있습니다." },
        { content: "타이트닝/리프팅의 미용 시술과 피부 문제점 개선을 동시에 해결 할 수 있습니다." },
        { content: "다른 시술 (레이저, RF, 필러, 수술 등)과 복합 시술 시 효과는 UP. 부작용은 DOWN" }
      ]
    },
    {
      type: "beforeAfter",
      title: "LDM 시술전/후 피부",
      items: [
        {
          title: "피부 산성막 및 수분 개선",
          before: "/images/programs/thermage/2.jpg",
          after: "/images/programs/thermage/3.png"
        },
        {
          title: "피부 표면 탄력 개선",
          before: "/images/programs/아그네스/1.png",
          after: "/images/programs/아그네스/2.png"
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
