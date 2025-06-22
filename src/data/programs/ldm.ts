import { Program, ProgramWithLanguage } from '@/types/program';

export const ldmDataKR: Program = {
  id: "ldm",
  title: "유럽의 명품 LDM",
  subtitle: "피부노화의 원인을 잡아주는",
  heroImage: "/images/programs/ldm/hero.png",
  description: [
    "LDM 레이저는 피부노화의 원인을 잡아주고 히알루론(GAG)의 균형을 잡아주어 건조하지않고 촉촉한 피부로 가꾸어 줍니다."
  ],
  sections: [
    {
      type: "keyPoints",
      title: "LDM시술의 효과",
      points: [
        { 
          title: "히알루론", 
          content: "히알루론(GAG)의 균형을 잡아주어 물방울 피부를 만들어줍니다." 
        },
        { 
          title: "피부 밸런스 UP", 
          content: "균형 잡힌 피부 조직 발현, Skin Balancing에 탁월한 효과가 있습니다." 
        },
        { 
          title: "피부 방어력 UP", 
          content: "피부 트러블 및 질환 유발을 완화시켜 줌으로서 피부의 방어력을 증대시킵니다." 
        },
        { 
          title: "콜라겐", 
          content: "콜라겐의 지속적인 생산을 돕습니다." 
        }
      ]
    },
    {
      type: "processSteps",
      title: "LDM의 장점",
      steps: [
        { step: 1, description: "", title: "통증과 붓기가 없어 일상 생활에 전혀 지장을 주지 않습니다. (시술 시 마취크림 X)" },
        { step: 2, description: "", title: "특허받은 LDM(Local Dynamic Micro wave) 기술로 시술 즉시 피부 결 및 피부톤이 개선됨을 느낄 수 있습니다." },
        { step: 3, description: "", title: "피부 자극 없이 건강하게 피부를 개선할 수 있습니다." },
        { step: 4, description: "", title: "타이트닝/리프팅의 미용 시술과 피부 문제점 개선을 동시에 해결 할 수 있습니다." },
        { step: 5, description: "", title: "다른 시술 (레이저, RF, 필러, 수술 등)과 복합 시술 시 효과는 UP. 부작용은 DOWN" }
      ]
    },
    {
      type: "beforeAfter",
      title: "LDM 시술전/후 피부",
      items: [
        {
          title: "피부 산성막 및 수분 개선",
          before: "/images/programs/ldm/before1-ko.jpg", // 다국화 지원 형식 : before1-ko.jpg, before1-en.jpg, before1-jp.jpg
          after: "/images/programs/ldm/after1-ko.jpg", // 다국화 지원 형식 : after1-ko.jpg, after1-en.jpg, after1-jp.jpg
        },
        {
          title: "피부 표면 탄력 개선",
          before: "/images/programs/ldm/before2-ko.jpg", // 다국화 지원 형식 : before2-ko.jpg, before2-en.jpg, before2-jp.jpg
          after: "/images/programs/ldm/after2-ko.jpg" // 다국화 지원 형식 : after2-ko.jpg, after2-en.jpg, after2-jp.jpg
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

export const ldmDataEN: Program = {
  id: "ldm",
  title: "European Premium LDM",
  subtitle: "Targeting the Root Causes of Skin Aging",
  heroImage: "/images/programs/ldm/hero.png",
  description: [
    "The LDM laser targets the causes of skin aging and restores hyaluronic acid (GAG) balance, resulting in hydrated, dewy skin."
  ],
  sections: [
    {
      type: "keyPoints",
      title: "Effects of LDM Treatment",
      points: [
        {
          title: "Hyaluron",
          content: "Balances hyaluronic acid (GAG) to create dewy, radiant skin."
        },
        {
          title: "Improved Skin Balance",
          content: "Promotes balanced skin tissue expression with excellent skin-balancing effects."
        },
        {
          title: "Enhanced Skin Defense",
          content: "Reduces triggers of skin troubles and diseases to strengthen the skin’s natural defense."
        },
        {
          title: "Collagen Production",
          content: "Supports continuous collagen production."
        }
      ]
    },
    {
      type: "processSteps",
      title: "Advantages of LDM",
      steps: [
        {
          step: 1,
          title: "No pain or swelling—no downtime. (No numbing cream required)",
          description: ""
        },
        {
          step: 2,
          title:
            "Patented LDM (Local Dynamic Microwaves) technology delivers immediate improvement in skin texture and tone.",
          description: ""
        },
        {
          step: 3,
          title: "Improves skin health without irritation.",
          description: ""
        },
        {
          step: 4,
          title:
            "Simultaneously addresses tightening/lifting and other skin concerns in one treatment.",
          description: ""
        },
        {
          step: 5,
          title:
            "Enhances effects and reduces side effects when combined with other treatments (laser, RF, fillers, surgery, etc.).",
          description: ""
        }
      ]
    },
    {
      type: "beforeAfter",
      title: "Before & After LDM Treatment",
      items: [
        {
          title: "Acid Mantle & Hydration Improvement",
          before: "/images/programs/ldm/before1-en.jpg",
          after: "/images/programs/ldm/after1-en.jpg"
        },
        {
          title: "Surface Elasticity Improvement",
          before: "/images/programs/ldm/before2-en.jpg",
          after: "/images/programs/ldm/after2-en.jpg"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "LDM Treatment Programs",
      columns: 2,
      features: [
        {
          title: "Dewy Lifting",
          description:
            "An effective treatment for skin hydration, elasticity, fine lines, and pore refinement."
        },
        {
          title: "LDM Self-Regeneration Therapy",
          description:
            "Stimulates skin regeneration, pore refinement, tone improvement, and trouble control."
        },
        {
          title: "LDM Redness Therapy",
          description:
            "Improves texture, tightens pores, and treats facial redness and other skin troubles."
        },
        {
          title: "LDM Acne Vaccine",
          description:
            "Improves texture, refines pores, and prevents/reduces acne, redness, and scarring."
        }
      ]
    }
  ]
};

export const ldmDataJP: Program = {
  id: "ldm",
  title: "ヨーロッパ製プレミアムLDM",
  subtitle: "肌老化の原因にアプローチ",
  heroImage: "/images/programs/ldm/hero.png",
  description: [
    "LDMレーザーは肌老化の原因を捉え、ヒアルロン(GAG)のバランスを整えて、乾燥せずしっとりとした肌へ導きます。"
  ],
  sections: [
    {
      type: "keyPoints",
      title: "LDM施術の効果",
      points: [
        {
          title: "ヒアルロン",
          content: "ヒアルロン(GAG)のバランスを整え、しっとりとした水滴のような肌を作ります。"
        },
        {
          title: "肌バランス向上",
          content: "バランスのとれた皮膚組織の発現を促し、優れたスキンバランス効果をもたらします。"
        },
        {
          title: "肌防御機能強化",
          content: "肌トラブルや疾患の誘発を緩和し、肌の防御力を高めます。"
        },
        {
          title: "コラーゲン",
          content: "コラーゲンの持続的な生成をサポートします。"
        }
      ]
    },
    {
      type: "processSteps",
      title: "LDMのメリット",
      steps: [
        {
          step: 1,
          title:
            "痛みや腫れがなく、日常生活に支障をきたしません。(施術時に麻酔クリーム不要)",
          description: ""
        },
        {
          step: 2,
          title:
            "特許取得済みのLDM(Local Dynamic Micro wave)技術により、施術直後に肌質とトーンの改善を実感できます。",
          description: ""
        },
        {
          step: 3,
          title: "肌刺激なしで健康的に肌を改善できます。",
          description: ""
        },
        {
          step: 4,
          title:
            "タイトニング／リフティング美容施術と肌トラブル改善を同時に行えます。",
          description: ""
        },
        {
          step: 5,
          title:
            "他の施術(レーザー、RF、フィラー、手術など)と併用すると効果UP、副作用DOWN。",
          description: ""
        }
      ]
    },
    {
      type: "beforeAfter",
      title: "LDM施術前後の肌",
      items: [
        {
          title: "肌の酸性膜と水分改善",
          before: "/images/programs/ldm/before1-jp.jpg",
          after: "/images/programs/ldm/after1-jp.jpg"
        },
        {
          title: "肌表面の弾力改善",
          before: "/images/programs/ldm/before2-jp.jpg",
          after: "/images/programs/ldm/after2-jp.jpg"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "LDMの多様な治療プログラム",
      columns: 2,
      features: [
        {
          title: "ドロップリフティング",
          description: "肌の水分、弾力、小ジワ、毛穴に効果的な治療"
        },
        {
          title: "LDMセルフ再生法",
          description: "肌再生(真皮層)、毛穴、トーン、トラブルに効果的な治療"
        },
        {
          title: "LDMフェイシャルレッドネス",
          description: "肌質、毛穴、顔の赤み、肌トラブルに効果的な治療"
        },
        {
          title: "LDMアクネワクチン",
          description:
            "肌質、毛穴、ニキビ、ニキビの赤み、ニキビ跡の予防と軽減に効果的な治療"
        }
      ]
    }
  ]
};

export const ldmDataCN: Program = {
  id: "ldm",
  title: "欧洲顶级LDM",
  subtitle: "锁定肌肤老化根源",
  heroImage: "/images/programs/ldm/hero.png",
  description: [
    "LDM激光靶向肌肤老化根源，平衡透明质酸（GAG），让肌肤保持水润饱满。"
  ],
  sections: [
    {
      type: "keyPoints",
      title: "LDM治疗效果",
      points: [
        { title: "透明质酸", content: "平衡透明质酸（GAG），打造水润亮泽肌肤。" },
        { title: "肌肤平衡提升", content: "促进均衡皮肤组织表达，带来卓越的肌肤平衡效果。" },
        { title: "肌肤防御力增强", content: "缓解肌肤问题和病症诱发，提升肌肤防御力。" },
        { title: "胶原蛋白", content: "持续支持胶原蛋白生成。" }
      ]
    },
    {
      type: "processSteps",
      title: "LDM的优势",
      steps: [
        { step: 1, title: "无痛无肿胀，无恢复期。（治疗无需麻醉膏）", description: "" },
        { step: 2, title: "专利LDM(Local Dynamic Micro wave)技术，治疗后即可感受肌质与肤色改善。", description: "" },
        { step: 3, title: "在无刺激情况下健康改善肌肤。", description: "" },
        { step: 4, title: "可与紧致/提升美容治疗同时进行肌肤问题改善。", description: "" },
        { step: 5, title: "与其他治疗（激光、射频、填充、手术等）联合，可提高效果并减少副作用。", description: "" }
      ]
    },
    {
      type: "beforeAfter",
      title: "LDM治疗前后肌肤",
      items: [
        { title: "酸性保护膜与水分改善", before: "/images/programs/ldm/before1-en.jpg", after: "/images/programs/ldm/after1-en.jpg" },
        { title: "肌肤表面弹性提升", before: "/images/programs/ldm/before2-en.jpg", after: "/images/programs/ldm/after2-en.jpg" }
      ]
    },
    {
      type: "featureGrid",
      title: "多种LDM治疗方案",
      columns: 2,
      features: [
        { title: "水滴提拉", description: "有效改善肌肤水润、弹性、细纹和毛孔。" },
        { title: "LDM自体再生术", description: "促进真皮层再生，有效改善毛孔、肤色及肌肤问题。" },
        { title: "LDM面部红斑疗法", description: "改善肤质、毛孔、面部红斑及肌肤问题。" },
        { title: "LDM青春疫苗", description: "有效改善肤质、毛孔，预防和减少痤疮及红肿。" }
      ]
    }
  ]
};

export const ldmData: ProgramWithLanguage = new Map([
  ["kr", ldmDataKR],
  ["en", ldmDataEN],
  ["jp", ldmDataJP],
  ["cn", ldmDataCN],
]);
