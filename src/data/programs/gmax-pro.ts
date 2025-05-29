import { Program } from "@/types/program";

export const gmaxProData: Program = {
  id: "gmax-pro",
  title: "G-MAX Pro",
  subtitle: "기미&색소질환, 제모&혈관질환, 탄력",
  heroImage: "/images/programs/gmax-pro/hero.jpg",
  description: [
    "Gentle MAX Pro는 혈관과 색소파장이 나오는 레이저이며, 특히 기미나 난치성 색소에 효과적입니다.",
    "피부표면을 안전하게 보호해주고 통증을 감소시켜 시술의 안전성을 극대화하고 불편함을 최소화 하였습니다."
  ],
  sections: [
    {
      type: "about",
      title: "지맥스프로란?",
      content: "정확한 진단이 치료와 경과에 제일 중요한 요소이며, 색소의 깊이나 분포에 따라 다양한 치료합니다. Gentle MAX Pro는 혈관과 색소 파장이 나오는 레이저 장비로서 특히, 기미나 난치성 색소에 효과적입니다. 또한 피부색이 어두운 편에 속하는 분들께서도 안전하게 시술받으실 수 있습니다.",
      image: "/images/programs/gmax-pro/about.jpg"
    },
    {
      type: "effects",
      title: "지맥스프로의 효과",
      effects: [
        { 
          title: "미백효과", 
          description: "맑고 깨끗하고 탱탱한 피부미인의 기본은 일단 점, 여드름 자국등 잡티 하나 없는 얼굴입니다. 안면에 침착된 색소를 옅게 하거나 효과적으로 제거하는 지맥스 레이저는 딱지가 생기지 않고 시술 후 바로 세안이 가능하여 일상생활에서도 전혀 지장을 주지 않습니다."
        },
        { 
          title: "탄력 개선", 
          description: "피부는 20대 후반부터 노화가 진행되어 30대 중반이면 눈가 주름이 생기고 피부의 탄력이 줄어들게 됩니다. 지맥스 레이저는 1회 시술만으로도 얼굴이 환해지고 피부가 탱탱해지는 리프팅 효과를 느낄 수 있으며, 시술 후 치료 속도가 매우 빨라 점심시간을 이용해서도 시술이 가능하기 때문에 바쁜 직장인, 학생들에게도 매우 인기가 좋습니다."
        },
        { 
          title: "기미 및 색소 질환 개선", 
          description: "지맥스프로는 기미나 난치성 색소에 특히 효과적인 레이저 시술입니다."
        }
      ]
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "IPL을 여러번 해도 효과를 못 보신분" },
        { number: 2, content: "IPL이 아프고 무서워서 반기 겁나는 분" },
        { number: 3, content: "미백, 피부톤 개선, 리프팅 효과를 빨리 보고 싶으신 분" },
        { number: 4, content: "일상생활에 불편 없이 여드름 치료를 원하시는 분" },
        { number: 5, content: "여드름 붉은자국 홍 모세혈관을 같이 치료하길 원하시는 분" },
        { number: 6, content: "여드름, 미백, 탄력, 모공을 같이 치료하기 원하시는 분" },
        { number: 7, content: "다크써클 치료 후 멍, 붓기없이 좋아지길 원하시는 분" },
        { number: 8, content: "수술 후 붉은자국, 붉은 튼살이 고민이신 분" },
        { number: 9, content: "점 제거 후 세안이나 화장이 가능한 시술을 원하시는 분" }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "피부보호를 위해 자외선 차단제와 보습제를 꼼꼼하게 발라주세요." },
        { content: "시술 후 약 2-3일 정도는 사우나나 찜질방은 금하셔야 합니다." }
      ]
    }
  ]
};
