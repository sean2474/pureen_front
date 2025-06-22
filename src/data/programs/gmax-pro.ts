import { Program, ProgramWithLanguage } from '@/types/program';

export const gmaxProDataKR: Program = {
  id: "gmax-pro",
  title: "G-MAX Pro",
  subtitle: "색소질환과 피부 탄력의\n 혁신적 개선",
  heroImage: "/images/programs/gmax-pro/hero.png",
  description: [
    "Gentle MAX Pro는 혈관과 색소파장이 나오는 레이저이며, 특히 기미나 난치성 색소에 효과적입니다.",
    "피부표면을 안전하게 보호해주고 통증을 감소시켜 시술의 안전성을 극대화하고 불편함을 최소화 하였습니다."
  ],
  sections: [
    {
      type: "about",
      title: "지맥스프로란?",
      content: "정확한 진단이 치료와 경과에 제일 중요한 요소이며, 색소의 깊이나 분포에 따라 다양한 치료합니다. Gentle MAX Pro는 혈관과 색소 파장이 나오는 레이저 장비로서 특히, 기미나 난치성 색소에 효과적입니다. 또한 피부색이 어두운 편에 속하는 분들께서도 안전하게 시술받으실 수 있습니다.",
    },
    {
      type: "treatmentSteps",
      title: "지맥스프로의 효과",
      steps: [
        { 
          title: "미백효과", 
          subtitle: "시술 즉시 환해지는",
          description: "맑고 깨끗하고 탱탱한 피부미인의 기본은 일단 점, 여드름 자국등 잡티 하나 없는 얼굴입니다. 안면에 침착된 색소를 옅게 하거나 효과적으로 제거하는 지맥스 레이저는 딱지가 생기지 않고 시술 후 바로 세안이 가능하여 일상생활에서도 전혀 지장을 주지 않습니다.",
          imagePath: "/images/programs/gmax-pro/1.png"
        },
        { 
          title: "탄력이 생기는 볼 살", 
          subtitle: "단 1회 시술로도",
          description: "피부는 20대 후반부터 노화가 진행되어 30대 중반이면 눈가 주름이 생기고 피부의 탄력이 줄어들게 됩니다. 지맥스 레이저는 1회 시술만으로도 얼굴이 환해지고 피부가 탱탱해지는 리프팅 효과를 느낄 수 있으며, 시술 후 치료 속도가 매우 빨라 점심시간을 이용해서도 시술이 가능하기 때문에 바쁜 직장인, 학생들에게도 매우 인기가 좋습니다.",
          imagePath: "/images/programs/gmax-pro/2.png"
        },
      ]
    },
    {
      type: "precautions",
      title: "이런 분들에게 추천합니다.",
      precautions: [
        { content: "IPL을 여러번 해도 효과를 못 보신분" },
        { content: "IPL이 아프고 무서워서 반기 겁나는 분" },
        { content: "미백, 피부톤 개선, 리프팅 효과를 빨리 보고 싶으신 분" },
        { content: "일상생활에 불편 없이 여드름 치료를 원하시는 분" },
        { content: "여드름 붉은자국 홍 모세혈관을 같이 치료하길 원하시는 분" },
        { content: "여드름, 미백, 탄력, 모공을 같이 치료하기 원하시는 분" },
        { content: "다크써클 치료 후 멍, 붓기없이 좋아지길 원하시는 분" },
        { content: "수술 후 붉은자국, 붉은 튼살이 고민이신 분" },
        { content: "점 제거 후 세안이나 화장이 가능한 시술을 원하시는 분" }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "피부보호를 위해 자외선 차단제와 보습제를 꼼꼼하게 발라주세요." },
        { content: "시술 후 약 2-3일 정도는 사우나나 찜질방은 금하셔야 합니다." }
      ]
    }
  ]
};

export const gmaxProDataEN: Program = {
  id: "gmax-pro",
  title: "G-MAX Pro",
  subtitle: "Innovative Improvement\nfor Pigment Disorders and Skin Elasticity",
  heroImage: "/images/programs/gmax-pro/hero.png",
  description: [
    "GentleMax Pro is a laser system that delivers vascular and pigment-specific wavelengths, particularly effective for melasma and stubborn pigmentation.",
    "It safely protects the skin surface while minimizing pain, maximizing procedural safety, and ensuring patient comfort."
  ],
  sections: [
    {
      type: "about",
      title: "What Is G-MAX Pro?",
      content:
        "Accurate diagnosis is the key to successful treatment and optimal outcomes. " +
        "GentleMax Pro delivers both vascular and pigment wavelengths, offering exceptional results for melasma and refractory pigmentation. " +
        "It’s also safe for patients with darker skin tones."
    },
    {
      type: "treatmentSteps",
      title: "Effects of G-MAX Pro",
      steps: [
        {
          title: "Whitening Effect",
          subtitle: "Immediate Brightening",
          description:
            "Clear, radiant, and firm skin starts with a complexion free of spots and acne marks. " +
            "The G-MAX Pro laser effectively lightens or removes deposited pigments without forming crusts, " +
            "allowing immediate washing post-treatment with zero downtime.",
          imagePath: "/images/programs/gmax-pro/1.png"
        },
        {
          title: "Firming Cheeks",
          subtitle: "Noticeable in a Single Session",
          description:
            "Skin aging accelerates in the late 20s, and by the mid-30s, wrinkles appear around the eyes and elasticity declines. " +
            "With just one treatment, the G-MAX Pro laser brightens the face and delivers a noticeable lifting effect. " +
            "Rapid recovery means you can even have it done during your lunch break—perfect for busy professionals and students.",
          imagePath: "/images/programs/gmax-pro/2.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "Recommended For",
      precautions: [
        { content: "Those who saw no results after multiple IPL sessions" },
        { content: "Those who find IPL painful or intimidating" },
        { content: "Those wanting quick whitening, tone improvement, and lifting effects" },
        { content: "Those seeking acne treatment with no downtime" },
        { content: "Those wanting to treat post-acne redness and broken capillaries simultaneously" },
        { content: "Those looking for combined acne, whitening, firming, and pore treatment" },
        { content: "Those desiring dark circle treatment without bruising or swelling" },
        { content: "Those concerned about post-surgical redness or stretch marks" },
        { content: "Those wanting a procedure that allows immediate washing or makeup after mole removal" }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        { content: "Apply sunscreen and moisturizer thoroughly to protect your skin." },
        { content: "Avoid saunas or steam rooms for about 2-3 days after treatment." }
      ]
    }
  ]
};

export const gmaxProDataJP: Program = {
  id: "gmax-pro",
  title: "G-MAX Pro",
  subtitle: "色素疾患と肌の弾力性を\n革新的に改善",
  heroImage: "/images/programs/gmax-pro/hero.png",
  description: [
    "GentleMax Proは血管用波長と色素用波長を発するレーザーで、特に肝斑や難治性色素に効果的です。",
    "皮膚表面を安全に保護し、痛みを軽減することで施術の安全性を最大化し、不快感を最小限に抑えます。"
  ],
  sections: [
    {
      type: "about",
      title: "G-MAX Proとは？",
      content:
        "正確な診断は治療と経過において最も重要な要素であり、色素の深さや分布に応じて様々な治療を行います。 " +
        "GentleMax Proは血管用波長と色素用波長を発するレーザー機器で、特に肝斑や難治性色素に効果的です。 " +
        "肌の色が濃い方でも安全に施術を受けられます。"
    },
    {
      type: "treatmentSteps",
      title: "G-MAX Proの効果",
      steps: [
        {
          title: "美白効果",
          subtitle: "施術直後に明るく",
          description:
            "透明感がありクリアなハリ肌の基本は、シミやニキビ跡などのトラブルがないことです。 " +
            "G-MAX Proレーザーは蓄積された色素を薄く、または効果的に除去し、かさぶたを作らず施術後すぐに洗顔が可能です。",
          imagePath: "/images/programs/gmax-pro/1.png"
        },
        {
          title: "弾力のある頬",
          subtitle: "たった1回の施術で",
          description:
            "肌は20代後半から老化が進み、30代半ばには目元にシワができ、弾力が低下します。 " +
            "G-MAX Proレーザーは1回の施術で顔を明るくし、肌にハリをもたらすリフティング効果を実感させます。 " +
            "回復が非常に早いため、ランチタイム中の施術も可能で、忙しい方々に人気です。",
          imagePath: "/images/programs/gmax-pro/2.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "こんな方におすすめ",
      precautions: [
        { content: "IPLを何度試しても効果を感じられなかった方" },
        { content: "IPLの痛みや怖さに抵抗がある方" },
        { content: "美白・肌トーン改善・リフティング効果をすぐに実感したい方" },
        { content: "ダウンタイムなくニキビ治療をしたい方" },
        { content: "ニキビの赤みや毛細血管拡張も同時に治療したい方" },
        { content: "ニキビ・美白・ハリ・毛穴を同時にケアしたい方" },
        { content: "クマ治療後に内出血や腫れなく改善したい方" },
        { content: "手術後の赤みやストレッチマークにお悩みの方" },
        { content: "ホクロ除去後すぐに洗顔やメイクをしたい方" }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "施術後約2〜3日間はサウナや蒸し風呂を避けてください。" },
        { content: "日焼け止めと保湿剤をしっかり塗布してください。" }
      ]
    }
  ]
};

export const gmaxProDataCN: Program = {
  id: "gmax-pro",
  title: "G-MAX Pro",
  subtitle: "色素疾病与皮肤弹性的\n创新性改善",
  heroImage: "/images/programs/gmax-pro/hero.png",
  description: [
    "GentleMax Pro 是一款同时发出血管和色素波长的激光系统，尤其对黄褐斑及难治性色素沉着效果显著。",
    "保护皮肤表面安全，减少疼痛，最大化治疗安全性，最小化不适感。"
  ],
  sections: [
    {
      type: "about",
      title: "什么是 G-MAX Pro？",
      content:
        "精准诊断是治疗和疗效的关键，针对色素深度和分布采用多种治疗方式。"
        + "GentleMax Pro 发出血管及色素波长激光，特别适用于黄褐斑和难治性色素。"
        + "深肤色人群也可安全接受。"
    },
    {
      type: "treatmentSteps",
      title: "G-MAX Pro 的效果",
      steps: [
        {
          title: "美白效果",
          subtitle: "立即提亮",
          description:
            "清透紧致的肌肤，首要是无斑点、无痘印。"
            + "G-MAX Pro 激光可淡化或去除堆积色素，不结痂，治疗后可立即洗脸，零恢复期。",
          imagePath: "/images/programs/gmax-pro/1.png"
        },
        {
          title: "紧致面颊",
          subtitle: "一次见效",
          description:
            "皮肤从20岁后期开始老化，30多岁中期出现眼周细纹和弹性下降。"
            + "一次治疗即可提亮面色、提升紧致度，并且恢复快速，适合午休治疗，深受上班族和学生欢迎。",
          imagePath: "/images/programs/gmax-pro/2.png"
        }
      ]
    },
    {
      type: "precautions",
      title: "适用人群",
      precautions: [
        { content: "多次IPL无效者" },
        { content: "害怕IPL疼痛者" },
        { content: "希望快速美白、提亮、紧致者" },
        { content: "希望零恢复期痤疮治疗者" },
        { content: "想同时治疗痘印红血丝者" },
        { content: "希望综合治疗痤疮、美白、紧致、毛孔者" },
        { content: "希望无瘀青或肿胀的黑眼圈治疗者" },
        { content: "关注术后红印或妊娠纹者" },
        { content: "希望点痣后立即可洗脸化妆者" }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "治疗后2–3天内避免桑拿或蒸汽房。" },
        { content: "请彻底涂抹防晒霜和保湿霜。" }
      ]
    }
  ]
};

export const gmaxProData: ProgramWithLanguage = new Map([
  ["kr", gmaxProDataKR],
  ["en", gmaxProDataEN],
  ["jp", gmaxProDataJP],
  ["cn", gmaxProDataCN],
]);