import { Program } from '@/types/program';

export const agnesData: Program = {
  id: "agnes",
  title: "아그네스",
  subtitle: "트러블의 근본적인 원인,\n피지선을 완벽하게 파괴",
  heroImage: "/images/programs/agnes/hero.png",
  description: [
    "아그네스는 미세절연침과 고주파에너지를 이용하는",
    "의료기기로 피지선의 깊이만큼 선택적으로 열을 전달하여",
    "정상조직(표피층)을 거의 손상시키지 않고",
    "문제성 있는 피지선을 파괴하는 첨단 의료기기입니다."
  ],
  sections: [
    {
      type: "about",
      title: "아그네스란?",
      subtitle: "AGNES Laser",
      content: "한국 식약청(KFDA)에서 승인받은 기기로 안전성과 효과가 입증된 장비입니다.\n피부 표면은 보호하고 피지선 트러블의 근원지만 선택적으로 파괴하여 치료함으로써,\n치료 횟수는 낮추고 치료 효과는 높이는 환자 중심의 시술입니다.\n시술 후 피부 건조증과 예민증이 거의 나타나지 않아, 부작용 또한 거의 없는 시술입니다."
    },
    {
      type: "keyPoints",
      title: "여드름 근본 치료법",
      points: [
        {
          title: "재발률이 적은 여드름치료",
          content: "특수 고안된 미세 절연침으로 피부에 주입하여 특정 피지선만을 선택적으로 제거합니다"
        },
        {
          title: "안전성 입증",
          content: "KFDA 및 유럽 CE인증을 획득한 장비입니다."
        },
        {
          title: "시간 및 비용절감",
          content: "평균 1-3회 시술만으로도 만족스러운 효과를 얻을 수 있고 시술 후 여드름 재발이 훨씬 줄어들어 시간 및 비용 절감이 가능합니다."
        },
        {
          title: "적은 부담감",
          content: "시술 직후 피부가 예민해지거나 건조증이 거의 나타나지 않으므로, 시술에 대한 부담이 없으며 시술 직후 일상생활이 가능합니다."
        }
      ],
      bulletStyle: "none"
    },
    {
      type: "treatmentSteps",
      title: "2가지 핸드피스로 확실하게",
      steps: [
        {
          step: 1,
          title: "아크네 핸드피스",
          description: "특수 고안된 미세 절연침으로 피부에 주입하여 피지선만을 선택적으로 제거",
          image: "/images/programs/agnes/1.png"
        },
        {
          step: 2,
          title: "메티 핸드피스",
          description: "시술 후 남은 잔존물을 효율적으로 압출하도록 고주파로 부드럽게 풀어주는 효과",
          image: "/images/programs/agnes/2.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "아그네스의 원리",
      columns: 2,
      features: [
        {
          title: "아크네 핸드피스",
          description: "아크네 핸드피스의 미세절연침을 주입하여 고주파(RF) 에너지를 이용하여\n염증이 반복되는 특정 피지선만 선택적으로 제거합니다.",
          icon: "/images/programs/agnes/principle-1-kr.png" // 다국어 지원 형식: principle-1-kr.png, principle-1-en.png, principle-1-jp.png
        },
        {
          title: "절연된 니들",
          description: "절연된 니들을 사용하여 표피의 자극이나 화상 등의 피부 손상을 방지하며\n안전하고 효과적으로 치료가 가능합니다.",
          icon: "/images/programs/agnes/principle-2-kr.png" // 다국어 지원 형식: principle-2-kr.png, principle-2-en.png, principle-2-jp.png
        }
      ]
    },

    {
      type: "faq",
      title: "아그네스 Q&A",
      faqs: [
        {
          question: "시술은 몇 회 정도 받아야 하나요?",
          answer: "시술 간격은 1차 치료 후 1-2개월 정도 후 2차 치료를 하고 수 개월이 지나 간혹 여드름이\n재발했을 경우 3차 치료를 받는 것이 좋습니다."
        },
        {
          question: "시술 시 통증은 어느정도 인가요?",
          answer: "개인마다 느끼는 통증은 다르지만, 마취크림 도포 후 시술하기 때문에 약간 따끔거리는 정도입니다. 시술 직후 붉은기와 열감이 있을 수 있습니다."
        },
        {
          question: "피지선을 파괴하면, 피부가 건조해지지 않나요?",
          answer: "사람의 얼굴에는 수 만개의 피지선이 있기 때문에, 문제의 피지선 몇 백개를 치료한다고 해도\n건조해지지 않습니다. 즉, 미세절연 고주파 시술 후 정상적인 피지조절에는 문제가 없으며,\n오히려 콜라겐 재생으로 인해 피부결 및 피부 탄력이 개선되는 효과를 기대할 수 있습니다."
        },
        {
          question: "정말 여드름이 재발하지 않나요?",
          answer: "치료 1주 후 붉은기와 열감이 점차 사라지고 1개월 정도면 치료 효과를 확인할 수 있습니다.\n시술 부위 외에 여드름이 추가로 발생할 수 있기 때문에 1-2개월 간격으로 연결 치료를 받는 것을 추천해드리며 평균 3회 시술로 여드름 치료 및 재발을 효과적으로 방치할 수 있습니다."
        }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 2-3일 정도는 붓기, 붉은기가 있을 수 있습니다." },
        { content: "시술 후 일주일 정도는 사우나, 찜질방, 과격한 운동은 피해주세요." },
        { content: "피부 당김이나 건조함이 느껴진다면 수분크림을 충분히 발라주세요." },
        { content: "자외선은 되도록 피하고 자외선 차단제를 꼼꼼히 발라주세요." },
        { content: "피부 스크럽제나 각질제거는 하지 않는 것이 좋습니다." }
      ]
    }
  ]
};
