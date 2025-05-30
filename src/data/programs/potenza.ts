import { Program } from "@/types/program";

export const potenzaData: Program = {
  id: "potenza",
  title: "포텐자 POTENZA",
  subtitle: "13종류의 다양한 팁, 고주파 RF 에너지, 통증최소화",
  heroImage: "/images/programs/potenza/hero.png",
  description: [
    "피부의 진피층에 마이크로 니들을 삽입해 피부 표피의 손상을 완화시키면서 진피층에 순간적인 고주파를 발생시켜 치료를 진행합니다.",
    "뿐만 아니라, 열 에너지를 받은 곳에 피부 세포의 응고 작용이 일어나 새로운 콜라겐 생성을 도와 피부 탄력에도 도움을 주는 레이저입니다."
  ],
  // TODO: icon 추가하기
  sections: [
    {
      type: "effects",
      title: "포텐자 레이저의 작용원리",
      effects: [
        {
          title: "STEP. 1",
          description: "피부와 접촉",
          icon: ""
        },
        {
          title: "STEP. 2",
          description: "고주파에너지 발생",
          icon: ""
        },
        {
          title: "STEP. 3",
          description: "응고존 형성",
          icon: ""
        }
      ]
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "잔주름이 있어서 고민이신 분" },
        { number: 2, content: "주름없고 탄력있는 피부를 원하시는 분" },
        { number: 3, content: "기미 또는 색소 질환을 개선하고 싶으신 분" },
        { number: 4, content: "여드름, 흉터, 모공을 개선하고 싶으신 분" }
      ]
    },

    {
      type: "featureGrid",
      title: "포텐자 레이저 효과",
      features: [
        { title: "", description: "간단한 크림마취로 통증 최소화", image: "/images/programs/potenza/3.png" },
        { title: "", description: "13종류의 일회용팁으로 안전한 개인맞춤 시술가능", image: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXcb2T4lWXDyblvRFANo0Gol1GflBPBhTo5C5W9ddZ9ZM6o55kgwgidfO-Ze4BZtKlIwaxGkcpc4bdXCZTifDMjWn2c3rZ4xLrV18r-m4BfyL1y9PNJmE_Nmf0AoC9b2KKS8KDMhHA?key=CQz3hROyl6yXJM-AEPEu-NdB" },
        { title: "", description: "타 시술과 병행 시 시너지 효과로 피부토탈 케어가능", image: "/images/programs/potenza/4.png" },
        { title: "", description: "시술 후 빠른 일상 복귀 가능", image: "/images/programs/potenza/5.png" }
      ],
      columns: 2
    },
    // TODO: 수정하기
    {
      type: "featureGrid",
      title: "포텐자 레이저 시술 부위",
      features: [
        { title: "볼과 턱 라인", description: "" },
        { title: "이마", description: "" },
        { title: "목", description: "" },
        { title: "눈 주변", description: "" }
      ],
      columns: 2
    },
    {
      type: "specialFeature",
      subtitle: "일회용 TIP을 사용해 더욱 안전하게",
      title: "총 13가지의 TIP으로 고민별 맞춤 치료가능",
      content: "",
      imagePath: "/images/programs/potenza/6.png",
      imagePosition: "left"
    },
    {
      type: "faq",
      title: "포텐자 레이저 Q&A",
      faqs: [
        {
          question: "어떤 사람에게 추천하나요?",
          answer: "여드름, 여드름 흉터 및 모공, 잔주름을 개선하고 싶은 분과 탄력 있는 피부를 원하는 분, 기미 또는 색소질환을 개선하고 싶은 분들에게 추천합니다."
        },
        {
          question: "시술 후 관리와 회복 시간은 어떤가요?",
          answer: "동증이나 홍조 및 부기가 거의 없기 때문에 따른 일상생활이 가능하며 관리가 따로 필요하지는 않습니다. 붉은기는 보통 시술 후 2-3시간 내에 사라집니다."
        }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 2-3일 정도는 붓기, 붉은기가 있을 수 있습니다." },
        { content: "시술 후 홍반이나 열감이 있을 경우, 아이스팩 하는 것을 권장드립니다." },
        { content: "시술 후 일주일 정도는 사우나, 찜질방, 과격한 운동은 피해주세요." },
        { content: "피부 당김이나 건조함이 느껴진다면 수분크림을 충분히 발라주세요." },
        { content: "자외선은 되도록 피하고 자외선 차단제를 꼼꼼히 발라주세요." },
        { content: "피부 스크럽제나 각질제거는 하지 않는 것이 좋습니다." }
      ]
    }
  ]
};
