import { Program } from "@/types/program";

export const juveLookData: Program = {
  id: "juve-look",
  title: "쥬베룩",
  subtitle: "더 자연스럽고 더 오래가는 콜라겐 부스터",
  heroImage: "/images/programs/쥬베룩/쥬베룩.png",
  description: [
    "쥬베룩은 피부세포의 근본적인 재생을 도와 피부속부터 건강하게 활성화를 유도해 젊고 건강한 피부로 되돌려주는 새로운 개념의 '콜라겐 부스터' 입니다."
  ],
  sections: [
    {
      type: "about",
      title: "쥬베룩이란?",
      content: "쥬베룩은 피부세포의 근본적인 재생을 도와 피부속부터 건강하게 활성화를 유도해 젊고 건강한 피부로 되돌려주는 새로운 개념의 '콜라겐 부스터' 입니다. 쥬베룩은 생분해성 고분자인 PLA(Poly D, L-lactide) 미세입자와 히알루론산을 결합한 자가 콜라겐 재생주사로 콜라겐 생성 촉진 기능이 뛰어나 잔주름과 모공 개선, 피부 보습 등 시간이 지날수록 오랫동안 자연스럽게 노화예방이 가능합니다.",
      image: "/images/programs/쥬베룩/쥬베룩2.png"
    },
    {
      type: "effects",
      title: "쥬베룩의 효과",
      effects: [
        { 
          title: "FDA 승인 고분자", 
          description: "미국 FDA 정식승인 고분자 PLA+ 히알루론산"
        },
        { 
          title: "자연스러운 효과", 
          description: "자가 콜라겐 재생 촉진으로 시간이 지날수록 자연스러운 효과"
        },
        { 
          title: "안전한 성분", 
          description: "생분해성, 생체흡수성 성분으로 시간이 지나도 인체에 잔존물 제로"
        },
        { 
          title: "통증 최소화", 
          description: "마이크로 입자로 시술 시 통증 및 주사자국 멍이 거의 남지않음"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "KEY POINT",
      points: [
        { content: "자연스럽게" },
        { content: "오래가는 유지력" },
        { content: "통증은 줄이고 일상복귀는 빠르게" },
        { content: "한국 KFDA에서 허가된 안전성" }
      ]
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "자연스러운 동안 시술을 원하시는 분" },
        { number: 2, content: "모공이 넓어지고 탄력이 떨어지는 분" },
        { number: 3, content: "유수분 불균형으로 피지가 과다한 분" },
        { number: 4, content: "얼굴의 잔주름들이 고민이신 분" }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 시술 부위에 작게 볼록볼록한 현상이 생기지만 대게 2-3일안에 사라집니다." },
        { content: "피부가 얇고 홍조가 있는 피부의 경우 작게 멍이 드는 경우가 있으나 흔히 발생하지는 않으며 대부분 일상생활에 크게 지장을 주지 않는 정도입니다." },
        { content: "시술 후 샤워나 가벼운 운동, 화장은 다음날부터 가능합니다." }
      ]
    }
  ]
};
