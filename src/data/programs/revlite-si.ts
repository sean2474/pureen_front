import { Program } from "@/types/program";

export const revliteSiData: Program = {
  id: "revlite-si",
  title: "레블라이트SI",
  subtitle: "기미, 잡티, 색소질환을 한 번에 치료하는 멀티 레이저",
  heroImage: "/images/programs/revlite-si/Revlite_Device_New_GUI.png",
  description: [
    "레블라이트SI 레이저토닝은 기미, 잡티, 색소질환 등을 한 번에 치료 할 수 있는 멀티 레이저 입니다.",
    "레이저 빛이 피부조직에 노출되는 시간을 짧게 만들어 피부조직의 손상을 줄이고 일상생활에 지장을 주지 않는 레이저이며,",
    "흐릿하게 남아있는 색소도 깔끔하게 제거함과 동시에 건강한 피부조직을 보존할 수 있습니다."
  ],
  sections: [
    {
      type: "about",
      title: "레블라이트SI 란?",
      content: "레블라이트SI 레이저 토닝은 기존 레블라이트 레이저 토닝의 업그레이드 버전으로 기미, 잡티, 색소질환, 문신 등을 한번에 치료할 수 있는 신개념 멀티 시술입니다. \n레이저 빛이 피부 조직에 노출되는 시간을 아주 짧게 만들어 피부 조직의 손상을 최소화하여 부작용이 없고 생활에 지장을 주지 않는 안전한 시술입니다.",
    },
    {
      type: "featureGrid",
      title: "레블라이트SI 원리",
      features: [
        {
          title: "STEP. 1",
          description: "레블라이트 SI 레이저로 피부 깊숙한 곳까지 조사합니다.",
          icon: "/images/programs/revlite-si/1.png"
        },
        {
          title: "STEP. 2",
          description: "멜라닌을 타겟해 피부 표피층과 진피층 깊숙한 곳의 색소까지 짧은시간에 고에너지로 잘게 부숩니다.",
          icon: "/images/programs/revlite-si/2.png"
        },
        {
          title: "STEP. 3",
          description: "잘게 부수어진 색소는 몸 속에서 흡수 및 배출되어 없어지게 됩니다.",
          icon: "/images/programs/revlite-si/3.png"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "레블라이트 SI의 장점",
      bulletStyle: "number",
      points: [
        { content: "0.1mm단위로 조절 가능한 정교한 핸드피스로 정확한 시술을 할 수 있습니다." },
        { content: "주변 조직에 열손상은 주지 않고 진피층의 색소만 선택하여 파괴합니다." },
        { content: "레이저 빔이 균일하게 전달되어 부위에 따른 결과가 일정하며 부작용이 적습니다." },
        { content: "안전하며 효과적입니다." },
        { content: "통증이 없고, 딱지가 앉지 않아 일상생활에 전혀 지장이 없습니다." }
      ]
    },
    {
      type: "featureGrid",
      title: "레벨라이트 SI 레이저로 어떤 것들이 치료되나요?",
      features: [
        { title: "토닝", description: "피부톤, 피부결 개선, 모공축소, 잔주름 개선 등" },
        { title: "기미", description: "기존의 IPL 치료로 어려운 기미, 양측성 오타모반 등" },
        { title: "색소성 다크써클", description: "" },
        { title: "PIH", description: "염증 후 색소침착" },
        { title: "Keratosis Pilaris", description: "닭살" },
        { title: "문신", description: "" }
      ],
    },
    {
      type: "specialFeature",
      title: "레블라이트 SI 인피니트 핸드피스",
      subtitle: "따라 올 수 없는 정교함",
      content: "레블라이트 SI에 새롭게 장착된 스마트 인피니트 핸드피스는\n0.1mm 단위로 레이저 빔 스팟 크기를 조절 할 수 있습니다. 더욱 스마트해지고 정교해진 핸드피스로\n보다 더 확실하고 정교한 시술을 가능하게 합니다.",
      imagePath: "/images/programs/revlite-si/핸드피스.png"
    },
    {
      type: "faq",
      title: "레블라이트 SI Q&A",
      faqs: [
        {
          question: "기미가 치료되나요?",
          answer: "기존의 기미 치료와 달리 약한 자극으로 점차 기미를\n옛어지게 합니다. 시술 후 딱지나 레이저로 인한 상처가\n없으며 시술 후 2시간 가량 홍조가 동반될 분입니다."
        },
        {
          question: "딱지가 생기나요?",
          answer: "레블라이트SI 레이저 토닝은 통증이 거의 없으며 일상생활에\n전혀 지장이 없습니다. 시술 후 약간의 붉은기가 동반되기도\n하지만 몇 분 혹은 몇 시간 안에 사라집니다."
        },
        {
          question: "유지치료를 해야 하나요?",
          answer: "기미는 유전적, 외부적인 소인이 작용하므로\n재발하지 않도록 만드는 특별한 방법은 없습니다.\n레블라이트SI 레이저 토닝 치료를 받아서 없어졌다\n하더라도 기미는 다시 올라올 가능성이 있습니다.\n따라서 치료 이후엔 시간 간격을 두고 유지 치료를\n해주어야 합니다. 하지만, 기미가 옛어지는 것으로\n많은 변화가 되며 그 해답은 레블라이트SI\n레이저 토닝에 있습니다."
        },
        {
          question: "얼마나 아픈가요?",
          answer: "레블라이트SI 레이저 토닝은 통증이 거의 없으며\n별도의 마취를 하지 않습니다."
        },
        {
          question: "몇 번이나 시술해야 하나요?",
          answer: "레블라이트SI 레이저 토닝은 약 10회 정도가\n권장되며 환자의 병변에 따라 추가될 수 있습니다."
        }
      ]
    },
    {
      type: "about",
      subtitle: "퓨린 SPECIAL",
      title: "퓨린피부과에서는",
      content: "퓨린피부과에서는 기미치료를 위하여 엔디야그레이저(ND:YAG) 중 가장 고가의 장비인 Revlite SI 레이저를 사용합니다. \n레블라이트 SI (Revlite SI) 레이저는 1992년 의료용 ND:YAG레이저를 최초로 개발한 미국 Cob-Bio사의 제품으로 효과와 안전성이 전세계적으로 입증된 장비로 흐릿하게 남아있는 색소도 깔끔하게 제거함과 동시에 건강한 피부조직을 보존할 수 있습니다."
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "피부보호를 위해 자외선 차단제와 보습제를 꼭꼭하게 발라주세요." },
        { content: "시술 후 약 2-3일 정도는 사우나나 찜질방은 금하셔야 합니다." }
      ]
    }
  ]
};
