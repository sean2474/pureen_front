import { Program } from "@/types/program";

export const eyeRejuranData: Program = {
  id: "eye-rejuran",
  title: "아이 리쥬란",
  subtitle: "칙칙한 다크서클, 눈가주름 개선",
  heroImage: "/images/programs/eye-rejuran/hero.jpg",
  description: [
    "리쥬란 힐러는 나이 들고 약해진 피부 속 표피, 진피 모두를 재생하여 얇아지고 지친 피부를 건강하고 탄력있게 회복시켜줍니다.",
    "피부세포 속부터 재생시켜 근본적인 피부 노화를 개선시켜주는 시술입니다."
  ],
  sections: [
    {
      type: "about",
      title: "아이 리쥬란이란?",
      content: "아이리쥬란은 연어에서 추출한 생체적합물질인 피부 조직재생물질 폴리뉴클레오티드 (PN, Polynucleotide)를 피부 진피층에 직접 주사하여 자가 재생능력을 활성화시켜 손상된 피부내부의 생리적 조건을 개선하여 피부 탄력, 주름, 모공, 수분 등을 해결하여 깊이감 있는 아름다움을 이끌어내는 안티에이징 시술입니다. 피부 고유의 재생 능력을 활성화 시켜 피부 자생력을 증진시키기 때문에 안전한 시술이 가능합니다.",
      image: "/images/programs/eye-rejuran/리주란2.png"
    },
    {
      type: "keyPoints",
      title: "리쥬란 힐러 Key Point",
      points: [
        { content: "리쥬란 힐러는 피부의 재생 능력을 활성화 시켜 손상된 피부조직을 복원하여 피부 건강과 탄력 유지에 도움을 줍니다." }
      ]
    },
    {
      type: "effects",
      title: "아이 리쥬란의 효과",
      effects: [
        { 
          title: "눈가 피부 탄력 개선", 
          description: "진피의 치밀도 및 두께를 증가시켜 눈가 및 전체적인 피부의 탄력 증대 및 피부 보호막 재생 효과."
        },
        { 
          title: "유수분 밸런스 회복", 
          description: "유수분의 균형을 회복하여 피지분비 감소, 모공 수축, 피부결 개선."
        },
        { 
          title: "피부 재생", 
          description: "피부가 가진 고유의 재생 능력을 활성화 시켜 자생력 증진 및 주름 개선, 각질 감소."
        },
        { 
          title: "생체 적합성이 높은 고유 물질", 
          description: "생체 적합률이 높은 DNA 성분의 조직재생물질인 PN을 활용하여 부작용이 거의 발생하지 않습니다. 또한 투여 후 24시간 이내 흡수되며, 피부 속부터 변화 반응을 체감할 수 있습니다."
        }
      ]
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "나이에 비해 다크써클, 눈 밑 잔주름이 많으신 분" },
        { number: 2, content: "칙칙하고 어두운 눈가를 밝게 하고싶으신 분" },
        { number: 3, content: "피부 탄력이 떨어져 눈가를 탄력있게 하고 싶으신 분" },
        { number: 4, content: "칙칙한 피부톤과 퀭한 인상을 개선하고 싶으신 분" },
        { number: 5, content: "눈가 부위가 건조하신 분" }
      ]
    },
    {
      type: "featureGrid",
      title: "아이 리쥬란의 피부 솔루션",
      features: [
        { title: "동안", description: "" },
        { title: "볼륨", description: "" },
        { title: "수분", description: "" },
        { title: "충전", description: "" },
        { title: "주름", description: "개선" },
        { title: "탄력", description: "증진" }
      ],
      columns: 3
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 부위를 만지지 말아주세요. 부드럽게 비누세안 하시고 가벼운 화장은 가능합니다." },
        { content: "시술 부위에 각질이 일어날 수 있으나 피부가 재생되는 과정이므로 임의로 제거하지 말아주세요." },
        { content: "시술 후 약물이 주변 근육으로 퍼지지 않도록 3-5시간 정도는 눕지 않으셔야 합니다." },
        { content: "음주, 흡연, 사우나 찜질방, 과격한 운동은 2주정도 피해주세요." }
      ]
    }
  ]
};
