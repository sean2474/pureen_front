import { Program, ProgramWithLanguage } from '@/types/program';

export const rejuranDataKR: Program = {
  id: "rejuran",
  title: "리쥬란 힐러",
  subtitle: "피부결 및 피부톤 개선, DNA 재생",
  heroImage: "/images/programs/rejuran/hero.png",
  description: [
    "리쥬란 힐러는 나이 들고 약해진 피부 속 표피, 진피",
    "모두를 재생하여 얇아지고 지친 피부를 건강하고",
    "탄력있게 회복시켜줍니다. 피부세포 속부터 재생시켜",
    "근본적인 피부 노화를 개선시켜주는 시술입니다."
  ],
  sections: [
    {
      type: "about",
      title: "리쥬란힐러란?",
      subtitle: "REJURAN",
      content: "리쥬란 힐러는 연어에서 추출한 생체적합물질인 피부 조직재생물질 폴리뉴클레오티드 (PN, Polynucleotide)를 피부 진피층에 직접 주사하여 자가 재생능력을 활성화시켜 손상된 피부내부의 생리적 조건을 개선하여 피부 탄력, 주름, 모공, 수분 등을 해결하여 깊이감 있는 아름다움을 이끌어내는 안티에이징 시술입니다. 피부 고유의 재생 능력을 활성화 시켜 피부 자생력을 증진시키기 때문에 안전한 시술이 가능합니다.",
    },
    {
      type: "specialFeature",
      title: "리쥬란 힐러 Key Point",
      content: "리쥬란 힐러는 피부의 재생 능력을 활성화 시켜 손상된 피부조직을 복원하여 피부 건강과 탄력 유지에 도움을 줍니다.",
      imagePath: "/images/programs/rejuran/리쥬란2.png",
      imagePosition: "left"
    },
    {
      type: "featureGrid",
      title: "리쥬란 힐러 효과",
      columns: 2,
      features: [
        { 
          title: "피부 탄력 개선", 
          description: "진피의 치밀도 및 두께를 증가시켜 피부의 탄력 증대 및 피부 보호막 재생 효과." 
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
      type: "precautions",
      title: "이런 분들에게 추천합니다.",
      precautions: [
        { content: "노화로 감소된 피부탄력을 되찾고 싶으신 분" },
        { content: "피지분비 감소, 안면 홍조 개선이 필요하신 분" },
        { content: "보톡스나 필러로도 해결이 어려운 피부 문제의 개선을 원하시는 분" },
        { content: "레이저 시술이 부담스러우신 분" },
        { content: "얼굴 전체의 탄력 증대를 원하시는 분" }
      ]
    },
    {
      type: "featureGrid",
      title: "리쥬란의 피부 솔루션",
      subtitle: "REJURAN",
      features: [
        { title: "동안", description: "볼륨" },
        { title: "수분", description: "충전" },
        { title: "주름", description: "개선" },
        { title: "탄력", description: "증진" }
      ],
      columns: 4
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
    },
  ]
};

export const rejuranDataEN: Program = {
  id: "rejuran",
  title: "Rejuran Healer",
  subtitle: "Improves Texture & Tone, DNA Regeneration",
  heroImage: "/images/programs/rejuran/hero.png",
  description: [
    "Rejuran Healer uses polynucleotides (PN) extracted from salmon to regenerate both epidermis and dermis,",
    "revitalizing thin, tired skin for a healthy, elastic appearance.",
    "By stimulating cellular renewal from within, it addresses fundamental signs of aging at the DNA level."
  ],
  sections: [
    {
      type: "about",
      title: "What Is Rejuran Healer?",
      subtitle: "REJURAN",
      content:
        "Rejuran Healer is an anti-aging injectable that delivers polynucleotides (PN)—a biocompatible skin-regenerating material derived from salmon—directly into the dermis. " +
        "It activates the skin’s own repair mechanisms to restore structural integrity and hydration, improving elasticity, fine lines, pores, and overall radiance while minimizing adverse effects."
    },
    {
      type: "specialFeature",
      title: "Key Point of Rejuran Healer",
      content:
        "By activating the skin’s natural regenerative capacity, Rejuran Healer restores damaged tissue, " +
        "supporting long-lasting skin health and elasticity.",
      imagePath: "/images/programs/rejuran/리쥬란2.png",
      imagePosition: "left"
    },
    {
      type: "featureGrid",
      title: "Benefits of Rejuran Healer",
      columns: 2,
      features: [
        {
          title: "Improved Elasticity",
          description:
            "Increases dermal density and thickness to boost elasticity and reinforce the skin barrier."
        },
        {
          title: "Restored Moisture Balance",
          description:
            "Rebalances oil and moisture levels to reduce sebum production, refine pores, and smooth texture."
        },
        {
          title: "Enhanced Regeneration",
          description:
            "Stimulates intrinsic cell renewal for improved resilience, wrinkle reduction, and diminished scaling."
        },
        {
          title: "High Biocompatibility",
          description:
            "Uses salmon-derived PN with excellent safety profile. Fully absorbed within 24 hours for noticeable deep-skin improvement."
        }
      ]
    },
    {
      type: "precautions",
      title: "Recommended For",
      precautions: [
        { content: "Those seeking to restore lost elasticity due to aging" },
        { content: "Those needing sebum reduction and reduced facial redness" },
        { content: "Those with persistent skin issues beyond fillers or Botox" },
        { content: "Those who find laser treatments too harsh" },
        { content: "Those wanting overall facial firming and rejuvenation" }
      ]
    },
    {
      type: "featureGrid",
      title: "Rejuran Skin Solutions",
      subtitle: "REJURAN",
      columns: 4,
      features: [
        { title: "Youthful", description: "Volume" },
        { title: "Hydration", description: "Recharge" },
        { title: "Wrinkle", description: "Reduce" },
        { title: "Elasticity", description: "Enhance" }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Care",
      precautions: [
        {
          content:
            "Do not touch the treated area. Gently cleanse with mild soap and you may apply light makeup."
        },
        {
          content:
            "Peeling may occur as part of the regeneration process; do not remove flakes manually."
        },
        {
          content:
            "Avoid lying down for 3-5 hours post-injection to prevent diffusion of the solution."
        },
        {
          content:
            "Refrain from alcohol, smoking, saunas, steam rooms, and strenuous exercise for about 2 weeks."
        }
      ]
    }
  ]
};

export const rejuranDataJP: Program = {
  id: "rejuran",
  title: "リジュラン ヒーラー",
  subtitle: "肌質・トーン改善、DNA再生",
  heroImage: "/images/programs/rejuran/hero.png",
  description: [
    "リジュラン ヒーラーはサーモン由来のポリヌクレオチド(PN)を用い、表皮から真皮まで再生を促進し、",
    "薄く疲れた肌を健康で弾力のある状態へと回復させます。",
    "細胞レベルから若返りを実現し、根本的なエイジングサインにアプローチします。"
  ],
  sections: [
    {
      type: "about",
      title: "リジュラン ヒーラーとは？",
      subtitle: "REJURAN",
      content:
        "リジュラン ヒーラーはサーモン由来の生体適合性ポリヌクレオチド(PN)を真皮層に注入し、肌本来の再生能力を活性化するアンチエイジング施術です。 " +
        "皮膚内部の生理的環境を改善し、ハリ・シワ・毛穴・保湿力を向上させながら、安全に肌質を再生します。"
    },
    {
      type: "specialFeature",
      title: "リジュラン ヒーラーの特長",
      content:
        "肌の自然治癒力を高め、損傷した組織を修復することで、健やかで弾力のある肌を維持します。",
      imagePath: "/images/programs/rejuran/리쥬란2.png",
      imagePosition: "left"
    },
    {
      type: "featureGrid",
      title: "リジュラン ヒーラーの効果",
      columns: 2,
      features: [
        {
          title: "弾力改善",
          description:
            "真皮の密度と厚みを高め、肌の弾力アップとバリア機能再生をサポートします。"
        },
        {
          title: "水分バランス回復",
          description:
            "皮脂分泌を抑制し、毛穴を引き締め、肌質を滑らかに整えます。"
        },
        {
          title: "肌再生促進",
          description:
            "肌本来の再生力を高め、シワ改善や角質除去を促します。"
        },
        {
          title: "高い生体適合性",
          description:
            "サーモン由来PNを使用し、副作用がほとんどなく、24時間以内に吸収されます。"
        }
      ]
    },
    {
      type: "precautions",
      title: "こんな方におすすめ",
      precautions: [
        { content: "加齢による弾力低下を改善したい方" },
        { content: "皮脂分泌抑制や顔の赤み改善が必要な方" },
        { content: "ボトックスやフィラーでは難しい肌悩みを改善したい方" },
        { content: "レーザー施術が負担に感じる方" },
        { content: "顔全体のリフトアップと弾力増強を希望する方" }
      ]
    },
    {
      type: "featureGrid",
      title: "リジュランのスキンソリューション",
      subtitle: "REJURAN",
      columns: 4,
      features: [
        { title: "若々しさ", description: "ボリューム" },
        { title: "保湿", description: "リチャージ" },
        { title: "シワ", description: "改善" },
        { title: "弾力", description: "向上" }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        {
          content:
            "施術部位は触れずに、優しく洗顔し軽いメイクが可能です。"
        },
        {
          content:
            "皮むけが生じても自然に剥がれるまで触れないでください。"
        },
        {
          content:
            "注入後3~5時間は横にならずに過ごしてください。"
        },
        {
          content:
            "飲酒、喫煙、サウナ、激しい運動は約2週間避けてください。"
        }
      ]
    }
  ]
};

export const rejuranDataCN: Program = {
  id: "rejuran",
  title: "Rejuran Healer",
  subtitle: "改善肤质与肤色，DNA再生",
  heroImage: "/images/programs/rejuran/hero.png",
  description: [
    "Rejuran Healer 采用鲑鱼提取的多核苷酸（PN），促进表皮至真皮的深层再生，",
    "使薄弱疲惫的肌肤恢复健康与弹性，",
    "从细胞层面实现抗衰老，改善根本性老化迹象。"
  ],
  sections: [
    {
      type: "about",
      title: "什么是 Rejuran Healer？",
      subtitle: "REJURAN",
      content: "Rejuran Healer 是一项注射鲑鱼提取的生物相容性多核苷酸（PN）至真皮层的抗衰老疗程，激活肌肤自身再生能力。 " +
        "它通过改善皮肤内部的生理环境，在提升紧致度、减少皱纹与毛孔粗大、增强保湿力的同时，安全地重塑肌肤质地。"
    },
    {
      type: "specialFeature",
      title: "Rejuran Healer 的特点",
      content: "它能提升肌肤自然修复力，修复受损组织，使肌肤健康有弹性。",
      imagePath: "/images/programs/rejuran/리쥬란2.png",
      imagePosition: "left"
    },
    {
      type: "featureGrid",
      title: "Rejuran Healer 的功效",
      columns: 2,
      features: [
        {
          title: "提升弹力",
          description: "提升真皮密度与厚度，支持肌肤弹性提升和屏障功能修复。"
        },
        {
          title: "平衡水分",
          description: "抑制皮脂分泌，收紧毛孔，改善肤质，细腻光滑。"
        },
        {
          title: "促进再生",
          description: "激活肌肤自愈力，促进皱纹改善和角质剥落。"
        },
        {
          title: "高生物相容性",
          description: "采用鲑鱼提取PN，高生物相容性，几乎无副作用，24小时内被肌肤吸收。"
        }
      ]
    },
    {
      type: "precautions",
      title: "适用人群",
      precautions: [
        { content: "想改善因衰老导致弹力下降的人群" },
        { content: "需要抑制皮脂分泌或改善面部红斑的人群" },
        { content: "使用肉毒或填充效果不佳的人群" },
        { content: "觉得激光治疗过于刺激的人群" },
        { content: "希望整体提拉和提升肌肤弹性的人群" }
      ]
    },
    {
      type: "featureGrid",
      title: "Rejuran 皮肤方案",
      subtitle: "REJURAN",
      columns: 4,
      features: [
        { title: "年轻感", description: "饱满" },
        { title: "保湿", description: "补水" },
        { title: "皱纹改善", description: "减少" },
        { title: "弹力提升", description: "增强" }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "请勿触碰治疗部位，可轻柔洁面并可进行轻度化妆。" },
        { content: "如出现皮屑，请自然脱落，切勿强行剥除。" },
        { content: "注射后3~5小时请避免平躺休息。" },
        { content: "注射后约2周内请避免饮酒、吸烟、桑拿及剧烈运动。" }
      ]
    }
  ]
};

export const rejuranData: ProgramWithLanguage = new Map([
  ["kr", rejuranDataKR],
  ["en", rejuranDataEN],
  ["jp", rejuranDataJP],
  ["cn", rejuranDataCN],
]);
