import { Program, ProgramWithLanguage } from "@/types/program";

export const ultheraDataKR: Program = {
  id: "ulthera",
  title: "울쎄라 Ulthera",
  subtitle: "절개없는 초음파 이미징 장치로 안전하게 시술하는 안면 성형술 시스템",
  heroImage: "/images/programs/ulthera/hero.png",
  description: [
    "울쎄라는 하이프 나이프(HIFU-Knife) 즉, 고강도 집적 초음파를 이용한 최초의 성형 장비로 칼을 대지 않고 안면 거상술을 하는 장비입니다.",
    "절개하지 않아도 장착된 초음파 이미징 장치로 시술 부위를 보면서 시술할 수 있는 안전한 시스템입니다."
  ],
  sections: [
    {
      type: "about",
      title: "울쎄라의 원리",
      subtitle: "Ulthera",
      content: "함께 장착된 영상 장치로 피부 타깃층을 볼 수 있습니다. 피부로부터 3-4.5mm 깊이로 초점을 맞추어 쏘게 되면 Connective Tissue라고 불리는 결합조직(SMAS+Dermis+Facia)에 하이프 나이프가 맞게 되며 이 부위에 일련의 열 응고 부위가 만들어집니다. \n만들어진 열 응고 부위에서는 열 반응으로 인해 즉각적인 타이트닝이 일어남과 동시에 상처 치유 과정이 시작됩니다. 상처 치유 과정에서는 사이토킨이라는 물질이 나오게 되는데 이 물질은 결합조직 형성세포(Fibro Blast)를 자격하여 콜라겐을 합성하고 새로운 콜라겐을 만들어냅니다. \n이러한 콜라겐 재생 과정은 주름, 흉터, 리프팅 등의 Skin Rejuvenetion에서 중요한 과정입니다.",
    },
    {
      type: "precautions",
      title: "이런 분들에게 추천합니다.",
      precautions: [
        { content: "절개하는 수술 없이 리프팅을 원하시는 분" },
        { content: "턱선의 경계가 처지고 무너지신 분" },
        { content: "피부탄력과 주름이 고민이신 분" },
        { content: "즉각적인 효과와 빠른 일상생활을 원하시는 분" }
      ]
    },
    {
      type: "featureGrid",
      title: "울쎄라의 작용 원리",
      features: [
        {
          title: "STEP. 1",
          description: "피부조직의 변화는 시간이 지나면서 주름과 피부 쳐짐을 일으킵니다.",
          icon: "/images/programs/ulthera/step-1.jpg"
        },
        {
          title: "STEP. 2",
          description: "수술이 아닌 초음파 에너지 전달 시술로 콜라겐 재생을 촉진시킵니다.",
          icon: "/images/programs/ulthera/step-2.jpg"
        },
        {
          title: "STEP. 3",
          description: "결과는 점차적으로 나타나며, 시술 후 수개월 동안 지속됩니다.",
          icon: "/images/programs/ulthera/step-3.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 1주일정도는 멍과 붓기가 있을 수 있지만 시간이 지나면 자연스럽게 사라집니다." },
        { content: "시술 후 시술 부위를 문지르거나 자극을 주는 행동은 삼가주세요." },
        { content: "시술 후 1주일 정도는 사우나, 과격한 운동, 얼굴 마사지, 한증막 등은 피해주세요." },
        { content: "시술 후 1주일 정도는 음주나 흡연을 자제해주세요." }
      ]
    }
  ]
};


export const ultheraDataEN: Program = {
  id: "ulthera",
  title: "Ulthera",
  subtitle: "Non-Surgical Facial Lift System with Ultrasound Imaging",
  heroImage: "/images/programs/ulthera/hero.png",
  description: [
    "Ulthera is the first HIFU-Knife device utilizing High-Intensity Focused Ultrasound for non-invasive facial lifting.",
    "Its integrated ultrasound imaging lets practitioners visualize and target the treatment layer without any incisions, ensuring a safe and precise procedure."
  ],
  sections: [
    {
      type: "about",
      title: "How Ulthera Works",
      subtitle: "Ulthera",
      content:
        "Using its built-in imaging, Ulthera focuses ultrasound energy at depths of 3-4.5 mm into the connective tissue (SMAS + Dermis + Fascia). " +
        "This creates localized zones of thermal coagulation, triggering immediate tissue tightening and initiating the wound-healing cascade. " +
        "Cytokine release then activates fibroblasts to synthesize new collagen. Collagen remodeling is key for reducing wrinkles, scars, and achieving skin rejuvenation."
    },
    {
      type: "precautions",
      title: "Recommended For",
      precautions: [
        { content: "Anyone seeking a lift without surgical incisions" },
        { content: "Those with sagging or undefined jawline" },
        { content: "Those concerned about skin laxity and wrinkles" },
        { content: "Anyone wanting immediate results with minimal downtime" }
      ]
    },
    {
      type: "featureGrid",
      title: "Ulthera Treatment Steps",
      features: [
        {
          title: "STEP. 1",
          description: "Age-related tissue changes lead to wrinkles and sagging over time.",
          icon: "/images/programs/ulthera/step-1.jpg"
        },
        {
          title: "STEP. 2",
          description: "Non-surgical ultrasound energy is delivered to stimulate collagen regeneration.",
          icon: "/images/programs/ulthera/step-2.jpg"
        },
        {
          title: "STEP. 3",
          description: "Results appear gradually and continue improving for several months post-treatment.",
          icon: "/images/programs/ulthera/step-3.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Care",
      precautions: [
        { content: "Mild bruising and swelling may occur for about 1 week but resolve naturally." },
        { content: "Avoid rubbing or applying pressure on the treated area." },
        { content: "Avoid saunas, vigorous exercise, facial massage, or steam rooms for 1 week." },
        { content: "Refrain from alcohol and smoking for about 1 week after treatment." }
      ]
    }
  ]
};

export const ultheraDataJP: Program = {
  id: "ulthera",
  title: "ウルセラ Ulthera",
  subtitle: "超音波イメージングによる切開不要のフェイスリフトシステム",
  heroImage: "/images/programs/ulthera/hero.png",
  description: [
    "ウルセラは高密度集束超音波(HIFU-Knife)を用いた、切開不要の初めての美容機器です。",
    "超音波イメージング機能により治療層をリアルタイムで可視化し、安全かつ精密な施術を実現します。"
  ],
  sections: [
    {
      type: "about",
      title: "ウルセラの原理",
      subtitle: "Ulthera",
      content:
        "内蔵のイメージングでターゲットを確認し、表皮から3~4.5 mmの深度にある結合組織(SMAS＋真皮＋筋膜)に超音波を照射。 " +
        "熱凝固ゾーンを形成し、即時的なタイトニングと創傷治癒プロセスを開始します。 " +
        "サイトカインの働きで線維芽細胞が活性化し、新しいコラーゲンを生成。しわやたるみの改善、肌再生に重要な役割を果たします。"
    },
    {
      type: "precautions",
      title: "こんな方におすすめ",
      precautions: [
        { content: "切開なしでリフトアップしたい方" },
        { content: "フェイスラインのたるみが気になる方" },
        { content: "肌のハリ低下やしわが気になる方" },
        { content: "即効性と短いダウンタイムを希望される方" }
      ]
    },
    {
      type: "featureGrid",
      title: "ウルセラ施術の流れ",
      features: [
        {
          title: "STEP. 1",
          description: "加齢による組織変化がしわやたるみを引き起こします。",
          icon: "/images/programs/ulthera/step-1.jpg"
        },
        {
          title: "STEP. 2",
          description: "超音波エネルギーを非侵襲的に照射し、コラーゲン再生を促進します。",
          icon: "/images/programs/ulthera/step-2.jpg"
        },
        {
          title: "STEP. 3",
          description: "結果は徐々に現れ、数ヶ月にわたり持続します。",
          icon: "/images/programs/ulthera/step-3.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "1週間ほど内出血や腫れが出る場合がありますが、自然に改善します。" },
        { content: "施術部位をこすったり圧迫したりしないでください。" },
        { content: "1週間はサウナ、激しい運動、マッサージ、蒸し風呂を避けてください。" },
        { content: "アルコールや喫煙は1週間ほど控えてください。" }
      ]
    }
  ]
};

export const ultheraDataCN: Program = {
  id: "ulthera",
  title: "Ulthera",
  subtitle: "超声影像无切口提拉系统",
  heroImage: "/images/programs/ulthera/hero.png",
  description: [
    "Ulthera 是首款采用高密度聚焦超声（HIFU-Knife）技术的无切口美容仪器。",
    "凭借超声影像功能，可实时可视化治疗层，实现安全精确的施术。"
  ],
  sections: [
    {
      type: "about",
      title: "什么是 Ulthera？",
      subtitle: "Ulthera",
      content:
        "借助内置影像可确认目标，将超声聚焦于表皮下 3~4.5 毫米深处的结缔组织（SMAS+真皮+筋膜）。" +
        "形成热凝固区，即刻启动紧肤和伤口愈合过程。" +
        "细胞因子释放激活成纤维细胞生成新胶原，对改善皱纹和松弛、肌肤再生起关键作用。"
    },
    {
      type: "precautions",
      title: "适用人群",
      precautions: [
        { content: "想要无切口提拉的人群" },
        { content: "担心面部轮廓下垂的人群" },
        { content: "关注肌肤松弛和皱纹的人群" },
        { content: "希望即效性和短恢复期的人群" }
      ]
    },
    {
      type: "featureGrid",
      title: "Ulthera 施术流程",
      features: [
        {
          title: "STEP. 1",
          description: "随年龄增长，组织变化导致皱纹和松弛。",
          icon: "/images/programs/ulthera/step-1.jpg"
        },
        {
          title: "STEP. 2",
          description: "以非侵入方式释放超声能量，促进胶原再生。",
          icon: "/images/programs/ulthera/step-2.jpg"
        },
        {
          title: "STEP. 3",
          description: "效果逐步显现，并在数月内持续。",
          icon: "/images/programs/ulthera/step-3.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "术后一周左右可能出现淤青或肿胀，但会自然消退。" },
        { content: "请勿摩擦或压迫治疗部位。" },
        { content: "一周内避免桑拿、剧烈运动、按摩和蒸汽浴。" },
        { content: "一周内尽量避免饮酒和吸烟。" }
      ]
    }
  ]
};

export const ultheraData: ProgramWithLanguage = new Map([
  ["kr", ultheraDataKR],
  ["en", ultheraDataEN],
  ["jp", ultheraDataJP],
  ["cn", ultheraDataCN],
]);