import { Program } from "@/types/program";

export const drtData: Program = {
  id: "drt",
  title: "DRT",
  subtitle: "DRT: Dermis Resurfacing Therapy",
  heroImage: "/images/programs/drt/drt.jpg",
  description: [
    "슈퍼 프락셔널은 기존 프락셔널 레이저가 진피층에 Thermal Effect를 이용한 피부재생을 유도하는 것과는 달리 어븀야그 핀홀(<100m) 방식의 프락셔널 구현하여 진피층까지 직접적인 미세 구멍을 형성함으로서 새로운 피부 조직 생성을 유도하는 최첨단 프락셔널 치료방식 입니다."
  ],
  sections: [
    {
      type: "about",
      title: "DRT란?",
      subtitle: "Dermis Resurfacing Therapy",
      content: "DRT란 Dermis Resurfacing Therapy의 줄임말 에 Thermal Effect를 이용한 피부재생을 유도하는것과는 달리 어뺀야그 핀홀 방식의 프랙션널 구현하여 진피층까지 직접적인 미세 구명을 형성함으로써 새로운 피부 조직 생성을 유도하는 최첨단 프랙션널 치료방식 이며, 피부 속 깊은 곳 에너지를 침투시케 피부 자생력과 콜라겐 생성을 유도시켜줍니다. 또한 흐터, 모공축소, 피부결 개선에 도움을 줍니다.",
      image: "/images/programs/drt/drt-about.jpg"
    },
    {
      type: "keyPoints",
      title: "DRT 시술의 특징",
      points: [
        { content: "Thermal Effect (MZT) 방식보다 빠르고 높은 재생 효과" },
        { content: "직접적인 핀홀 생성 방식으로 CO2보다 빠른 재생과 적은 부작용" },
        { content: "특수 고안된 DRT 핸드피스로 진피층까지 핀홀 형성" }
      ]
    },
    {
      type: "processSteps",
      title: "DRT 레이저의 적용원리",
      steps: [
        {
          step: 1,
          title: "Thermal damage로 콜라겐을 리모델링",
          description: "",
          image: "/images/programs/drt/step1.jpg"
        },
        {
          step: 2,
          title: "문제표피 자연탈락, 새로운 콜라겐 생성",
          description: "",
          image: "/images/programs/drt/step2.jpg"
        },
        {
          step: 3,
          title: "상처난 피부가 자연회복력으로 콜라겐 재생성",
          description: "",
          image: "/images/programs/drt/step3.jpg"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "DRT의 장점",
      points: [
        { content: "두개의 파장으로 피부 표면(표피층)과 깊은 층(진피층)을 각각 또는 동시에 치료 할 수 있습니다." },
        { content: "모공 축소 및 피부 탄력 강화, 미백 효과가 있습니다." },
        { content: "여드름 흉터, 수두 흉터, 수술 후 생긴 흉터, 화상흉터 등 다양한 흉터를 개선 시킬 수 있습니다." },
        { content: "기미, 주근깨, 잡티 등을 완화 시켜줍니다." }
      ]
    },
    {
      type: "featureGrid",
      title: "슈퍼 프락셔널 적응증",
      features: [
        { title: "모공/흉터", description: "" },
        { title: "색소침착", description: "" },
        { title: "여드름", description: "" },
        { title: "미백", description: "" },
        { title: "트러블", description: "" },
        { title: "기미/잡티", description: "" },
        { title: "주름", description: "" }
      ],
      columns: 3
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "자외선 차단제와 보습제를 꼼꼼히 발라주세요." },
        { content: "시술 후 약 2-3일 정도는 사우나 및 격한 운동은 금하셔야합니다." },
        { content: "자외선 노출에 주의하고, 외출 시 SPF 50이상의 선크림을 발라주세요." },
        { content: "일주일 간 비타민C, 스크럽제, 레티놀이 포함된 제품은 사용하지 마세요." }
      ]
    }
  ]
};
