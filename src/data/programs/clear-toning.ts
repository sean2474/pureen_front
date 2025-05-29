import { Program } from "@/types/program";

export const clearToningData: Program = {
  id: "clear-toning",
  title: "클리어토닝",
  subtitle: "13종류의 다양한 팁, 고주파 RF 에너지, 통증최소화",
  heroImage: "/images/programs/클리어토닝/clear-toning.jpg",
  description: [
    "피부에 직접 열 에너지를 전달하여 콜라겐과 엘라스틴의 생성을 증가시키는 A+LASER를 이용한 토닝 시술입니다.",
    "A+LASER는 주름 탄력 개선에 효과적인 1450nm 다이오드 레이저로 다른 정상 조직의 손상 없이 1~2회 치료만으로도 진행성 여드름(화농성)이 개선 되는 효과를 볼 수 있으며 여드름관리를 위한 피지 조절에도 효과적입니다."
  ],
  sections: [
    {
      type: "keyPoints",
      title: "About Clear Toning",
      points: [
        { content: "아프지 않은 피부트러블 케어입니다." },
        { content: "부작용 없이 피지조절이 가능합니다." },
        { content: "화장이 잘 먹는 피부로 만들어줍니다." },
        { content: "다운타임이 짧기 때문에 일상생활에 지장이 없습니다." }
      ]
    },

    {
      type: "specialFeature",
      title: "클리어토닝 레이저의 원리",
      content: "수분과 유분의 흡수가 가능한 1450mm파장을 이용하여 여드름을 발생시키는 주된 요소인 피지선의 피지분비를 줄여주어 각종 피부 트러블을 개선시케 줍니다.",
      imagePath: "/images/programs/clear-toning/principle.jpg"
    },
    {
      type: "processSteps",
      title: "비정상 피지선이 재배열 되는 과정",
      steps: [
        {
          step: 1,
          title: "치료 부위에 레이저를 조사",
          description: "",
          image: "/images/programs/clear-toning/step1.jpg"
        },
        {
          step: 2,
          title: "손상된 피지선 복원 및 콜라겐 생성 촉진",
          description: "",
          image: "/images/programs/clear-toning/step2.jpg"
        },
        {
          step: 3,
          title: "피지선 재배열",
          description: "",
          image: "/images/programs/clear-toning/step3.jpg"
        }
      ]
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "뾰루지가 자주 생기는 분" },
        { number: 2, content: "피부결이 울퉁불퉁한 분" },
        { number: 3, content: "모공 속 검은 피지가 고민인 분" },
        { number: 4, content: "붉은기가 사라지지 않아 고민인 분" }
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
