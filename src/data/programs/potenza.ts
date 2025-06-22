import { Program, ProgramWithLanguage } from "@/types/program";

export const potenzaDataKR: Program = {
  id: "potenza",
  title: "포텐자 POTENZA",
  subtitle: "13종류의 다양한 팁, 고주파 RF 에너지, 통증최소화",
  heroImage: "/images/programs/potenza/hero.png",
  description: [
    "피부의 진피층에 마이크로 니들을 삽입해 피부 표피의 손상을 완화시키면서 진피층에 순간적인 고주파를 발생시켜 치료를 진행합니다.",
    "뿐만 아니라, 열 에너지를 받은 곳에 피부 세포의 응고 작용이 일어나 새로운 콜라겐 생성을 도와 피부 탄력에도 도움을 주는 레이저입니다."
  ],
  sections: [
    {
      type: "featureGrid",
      title: "포텐자 레이저의 작용원리",
      features: [
        {
          title: "STEP. 1",
          description: "피부와 접촉",
          icon: "/images/programs/potenza/step-1.png"
        },
        {
          title: "STEP. 2",
          description: "고주파에너지 발생",
          icon: "/images/programs/potenza/step-2.png"
        },
        {
          title: "STEP. 3",
          description: "응고존 형성",
          icon: "/images/programs/potenza/step-3.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "이런 분들에게 추천합니다.",
      precautions: [
        { content: "잔주름이 있어서 고민이신 분" },
        { content: "주름없고 탄력있는 피부를 원하시는 분" },
        { content: "기미 또는 색소 질환을 개선하고 싶으신 분" },
        { content: "여드름, 흉터, 모공을 개선하고 싶으신 분" }
      ]
    },

    {
      type: "featureGrid",
      title: "포텐자 레이저 효과",
      features: [
        { title: "", description: "간단한 크림마취로 통증 최소화", image: "/images/programs/potenza/effect-1.png" },
        { title: "", description: "13종류의 일회용팁으로 안전한 개인맞춤 시술가능", image: "/images/programs/potenza/effect-2.png" },
        { title: "", description: "타 시술과 병행 시 시너지 효과로 피부토탈 케어가능", image: "/images/programs/potenza/effect-3.png" },
        { title: "", description: "시술 후 빠른 일상 복귀 가능", image: "/images/programs/potenza/effect-4.png" }
      ],
      columns: 2
    },
    {
      type: "featureGrid",
      title: "포텐자 레이저 시술 부위",
      features: [
        { title: "볼과 턱 라인", description: "" },
        { title: "이마", description: "" },
        { title: "목", description: "" },
        { title: "눈 주변", description: "" }
      ],
      columns: 4
    },
    {
      type: "specialFeature",
      subtitle: "일회용 TIP을 사용해 더욱 안전하게",
      title: "총 13가지의 TIP으로 고민별 맞춤 치료가능",
      content: "",
      imagePath: "/images/programs/potenza/feature.png",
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

export const potenzaDataEN: Program = {
  id: "potenza",
  title: "Potenza",
  subtitle: "13 Tip Options, RF Energy, Minimal Pain",
  heroImage: "/images/programs/potenza/hero.png",
  description: [
    "Micro-needles are inserted into the dermis to deliver RF energy while minimizing epidermal damage.",
    "The thermal effect induces coagulation in targeted cells, stimulating new collagen production and improving skin elasticity."
  ],
  sections: [
    {
      type: "featureGrid",
      title: "How Potenza Laser Works",
      features: [
        {
          title: "STEP. 1",
          description: "Needle contact with skin",
          icon: "/images/programs/potenza/step-1.png"
        },
        {
          title: "STEP. 2",
          description: "Generation of RF energy",
          icon: "/images/programs/potenza/step-2.png"
        },
        {
          title: "STEP. 3",
          description: "Formation of coagulation zones",
          icon: "/images/programs/potenza/step-3.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "Recommended For",
      precautions: [
        { content: "Those concerned about fine lines" },
        { content: "Those wanting firmer, more elastic skin" },
        { content: "Those looking to improve melasma or pigmentation" },
        { content: "Those seeking to treat acne, scars, or enlarged pores" }
      ]
    },
    {
      type: "featureGrid",
      title: "Potenza Laser Effects",
      columns: 2,
      features: [
        {
          title: "",
          description: "Minimized pain with simple topical anesthesia",
          image: "/images/programs/potenza/effect-1.png"
        },
        {
          title: "",
          description: "13 disposable tips for safe, personalized treatment",
          image: "/images/programs/potenza/effect-2.png"
        },
        {
          title: "",
          description: "Synergistic results when combined with other treatments",
          image: "/images/programs/potenza/effect-3.png"
        },
        {
          title: "",
          description: "Quick return to daily activities post-treatment",
          image: "/images/programs/potenza/effect-4.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "Potenza Treatment Areas",
      columns: 4,
      features: [
        { title: "Cheeks & Jawline", description: "" },
        { title: "Forehead", description: "" },
        { title: "Neck", description: "" },
        { title: "Eye Area", description: "" }
      ]
    },
    {
      type: "specialFeature",
      subtitle: "Safer with Disposable Tips",
      title: "13 Tip Options for Customized Care",
      content: "",
      imagePath: "/images/programs/potenza/feature.png",
      imagePosition: "left"
    },
    {
      type: "faq",
      title: "Potenza Laser Q&A",
      faqs: [
        {
          question: "Who is this treatment for?",
          answer:
            "Recommended for those wanting to improve acne, acne scars, pores, fine lines, skin elasticity, melasma, or pigmentation."
        },
        {
          question: "What is the recovery like?",
          answer:
            "There is minimal redness or swelling, allowing immediate return to daily life. Any redness typically subsides within 2-3 hours."
        }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        { content: "Expect some swelling and redness for 2-3 days post-treatment." },
        { content: "Use ice packs if redness or warmth is uncomfortable." },
        { content: "Avoid saunas, steam rooms, and strenuous exercise for about a week." },
        { content: "Apply moisturizer if you experience tightness or dryness." },
        { content: "Protect skin from UV exposure with sunscreen." },
        { content: "Avoid scrubs or exfoliants on treated areas." }
      ]
    }
  ]
};

export const potenzaDataJP: Program = {
  id: "potenza",
  title: "ポテンザ POTENZA",
  subtitle: "13種類のチップ、高周波RFエネルギー、痛み最小化",
  heroImage: "/images/programs/potenza/hero.png",
  description: [
    "微細なマイクロニードルを真皮に挿入し、表皮へのダメージを軽減しながら高周波エネルギーを瞬間的に照射します。",
    "照射部位の細胞凝固を誘導し、新たなコラーゲン生成を促進、肌の弾力とハリを改善します。"
  ],
  sections: [
    {
      type: "featureGrid",
      title: "ポテンザレーザーの作用原理",
      features: [
        {
          title: "STEP. 1",
          description: "ニードルが皮膚に接触",
          icon: "/images/programs/potenza/step-1.png"
        },
        {
          title: "STEP. 2",
          description: "高周波エネルギー発生",
          icon: "/images/programs/potenza/step-2.png"
        },
        {
          title: "STEP. 3",
          description: "凝固ゾーン形成",
          icon: "/images/programs/potenza/step-3.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "こんな方におすすめ",
      precautions: [
        { content: "小ジワが気になる方" },
        { content: "ハリ・弾力のある肌を求める方" },
        { content: "肝斑や色素疾患を改善したい方" },
        { content: "ニキビ、傷跡、毛穴を改善したい方" }
      ]
    },
    {
      type: "featureGrid",
      title: "ポテンザレーザーの効果",
      columns: 2,
      features: [
        {
          title: "",
          description: "簡単なクリーム麻酔で痛みを最小化",
          image: "/images/programs/potenza/effect-1.png"
        },
        {
          title: "",
          description: "13種類の使い捨てチップで安心のパーソナライズ施術",
          image: "/images/programs/potenza/effect-2.png"
        },
        {
          title: "",
          description: "他施術との併用で相乗効果",
          image: "/images/programs/potenza/effect-3.png"
        },
        {
          title: "",
          description: "施術後すぐに日常生活に復帰可能",
          image: "/images/programs/potenza/effect-4.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "施術部位",
      columns: 4,
      features: [
        { title: "頬・あごライン", description: "" },
        { title: "額", description: "" },
        { title: "首", description: "" },
        { title: "目元", description: "" }
      ]
    },
    {
      type: "specialFeature",
      subtitle: "使い捨てチップでさらに安全に",
      title: "13種類のチップで悩みに合わせた治療が可能",
      content: "",
      imagePath: "/images/programs/potenza/feature.png",
      imagePosition: "left"
    },
    {
      type: "faq",
      title: "ポテンザレーザー Q&A",
      faqs: [
        {
          question: "どんな人におすすめですか？",
          answer:
            "ニキビ・ニキビ跡・毛穴・小ジワを改善したい方、ハリのある肌や肝斑・色素疾患を改善したい方におすすめです。"
        },
        {
          question: "ダウンタイムや回復は？",
          answer:
            "ほとんど赤みや腫れがなく、施術後すぐに日常生活が可能です。赤みは通常2~3時間で収まります。"
        }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "施術後2~3日程度は腫れや赤みが出る場合があります。" },
        { content: "赤みや熱感がある場合はアイスパックをおすすめします。" },
        { content: "施術後1週間はサウナ・蒸し風呂・激しい運動を避けてください。" },
        { content: "つっぱりや乾燥を感じたら保湿クリームを十分に塗布してください。" },
        { content: "紫外線を避け、日焼け止めをしっかり塗ってください。" },
        { content: "スクラブやピーリングは控えてください。" }
      ]
    }
  ]
};

export const potenzaDataCN: Program = {
  id: "potenza",
  title: "Potenza 尖端射频微针",
  subtitle: "13种探头，高频RF能量，疼痛最小化",
  heroImage: "/images/programs/potenza/hero.png",
  description: [
    "通过微针深入真皮层，减轻表皮损伤，同时瞬间释放高频RF能量进行治疗。",
    "热效应促进细胞凝固，刺激胶原蛋白新生，改善肌肤弹性与紧致度。"
  ],
  sections: [
    {
      type: "featureGrid",
      title: "Potenza 激光的作用原理",
      features: [
        {
          title: "STEP. 1",
          description: "针头接触皮肤",
          icon: "/images/programs/potenza/step-1.png"
        },
        {
          title: "STEP. 2",
          description: "产生高频射频能量",
          icon: "/images/programs/potenza/step-2.png"
        },
        {
          title: "STEP. 3",
          description: "形成凝固区",
          icon: "/images/programs/potenza/step-3.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "适用人群",
      precautions: [
        { content: "想要改善细纹的人群" },
        { content: "追求紧致有弹力肌肤的人群" },
        { content: "想要改善黄褐斑或色素问题的人群" },
        { content: "想要改善痤疮、疤痕和毛孔粗大的人群" }
      ]
    },
    {
      type: "featureGrid",
      title: "Potenza 激光效果",
      columns: 2,
      features: [
        { title: "", description: "简易外用麻醉最小化疼痛", image: "/images/programs/potenza/effect-1.png" },
        { title: "", description: "13种一次性探头，实现安全个性化治疗", image: "/images/programs/potenza/effect-2.png" },
        { title: "", description: "与其他疗法配合可产生协同效果", image: "/images/programs/potenza/effect-3.png" },
        { title: "", description: "术后可快速恢复日常生活", image: "/images/programs/potenza/effect-4.png" }
      ]
    },
    {
      type: "featureGrid",
      title: "治疗部位",
      columns: 4,
      features: [
        { title: "面颊与下颌线", description: "" },
        { title: "额头", description: "" },
        { title: "颈部", description: "" },
        { title: "眼周", description: "" }
      ]
    },
    {
      type: "specialFeature",
      subtitle: "一次性探头更安全",
      title: "13种探头满足多种需求",
      content: "",
      imagePath: "/images/programs/potenza/feature.png",
      imagePosition: "left"
    },
    {
      type: "faq",
      title: "Potenza 激光问答",
      faqs: [
        {
          question: "适合哪些人？",
          answer: "推荐希望改善痤疮、痤疮疤痕、毛孔、细纹、肌肤弹性，以及黄褐斑或色素问题的人群。"
        },
        {
          question: "恢复期如何？",
          answer: "几乎无红肿，可立即恢复日常活动，红肿通常在2~3小时内消退。"
        }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "术后2-3天可能出现肿胀和红肿。" },
        { content: "如有不适，可使用冰敷。" },
        { content: "术后一周内避免桑拿、蒸汽房和剧烈运动。" },
        { content: "如感到紧绷或干燥，请充分涂抹保湿霜。" },
        { content: "使用防晒保护皮肤，避免紫外线照射。" },
        { content: "避免在治疗区域使用磨砂膏或去角质产品。" }
      ]
    }
  ]
};

export const potenzaData: ProgramWithLanguage = new Map([
  ["kr", potenzaDataKR],
  ["en", potenzaDataEN],
  ["jp", potenzaDataJP],
  ["cn", potenzaDataCN],
]);
