import { Program, ProgramWithLanguage } from '@/types/program';

export const thermageDataKR: Program = {
  id: "thermage",
  title: "써마지 FLX",
  subtitle: "더 발전된 리프팅, 미국 FDA승인",
  heroImage: "/images/programs/thermage/hero.png",
  description: [
    "- 특허받은 고주파",
    "- 시술 부위에 최적화된 전용팁",
    "- 피부 얇은층 콜라겐 재생",
    "- 안정적인 탄력과 주름 개선",
    "- 피부를 조여주고 당겨주는 효과"
  ],
  sections: [
    {
      type: "about",
      title: "써마지 FLX란?",
      subtitle: "Thermage FLX",
      content: "써마지 시술 중 가장 최근에 개발된 시술법으로, 써마지 시술법은 피부밑에 순간적으로 강한 고주파 에너지를 전달하여 피부를 지탱하고 있는 콜라겐 기둥의 분해 및 새로운 재생을 유도하는 방법입니다. 써마지가 최초로 나온 이후로 한번 업그레이드 된 모델이 '써마지 NXT'이며, 여기에 진동 기능을 더하여 통증을 줄인 모델이 '써마지CPT' 입니다.\n기존 3세대 CPT에 비해 팁의 면적을 넓혀 더욱 편안해진 에너지 전달과 진동으로 시술시간을 25% 단축시킨 모델이 바로 4세대 '써마지 FLX' 입니다.\n외과적 수술이나 주사 없이 콜라겐 재생을 통해 주름을 개선시키며, 시술 직후 진피까지 전달된 열이 콜라겐을 변성시켜 직접적인 효과를 체험할 수 있습니다."
    },
    {
      type: "about",
      title: "써마지 FLX 효과",
      content: "써마지 FLX는 외과적 수술이나 주사 없이 표피를 냉각 시키고 진피 조직에 열을 가해 콜라겐 재생을 촉진시켜 눈가 및 안면상의 주름을 개선 시켜주는 고주파 치료입니다. \n시술 직후에도 즉각적인 변화를 확인할 수 있고 이후에도 피부 진피까지 전달된 열이 지속적으로 콜라겐이 생성해 평균 2-3년간 피부 탄력이 차오르는 느낌을 받을 수 있습니다. (개인차가 있을 수 있음) \n시술 직후엔 약간의 부기가 생길 수 있지만 몇 시간 안에 회복돼 당일 세안/화장을 할 수 있습니다.시술 후 1-2개월에 걸쳐 피부가 지속적으로 좋아지며, 평균 3-4개월 지났을 때 효과가 정점에 이릅니다.",
      image: "/images/programs/thermage/3-kr.png" // 다국화 지원 형식: 3-kr.png, 3-en.png, 3-jp.png
    },
    {
      type: "image",
      imagePath: "/images/programs/thermage/2-kr.png" // 다국화 지원 형식: 2-kr.png, 2-en.png, 2-jp.png
    },
    {
      type: "processSteps",
      title: "써마지 FLX 장점",
      subtitle: "비침습적 시술로 최소화된 통증+ 최대 2년동안 지속되는 콜라겐 재생성 효과",
      steps: [
        { step: 1, description: "", title: "써마지 FLX 시술은 기존 모델에 비해 통증이 줄어 마취 없이 시술 가능합니다." },
        { step: 2, description: "", title: "피부층이 얇고 혈관 분포가 적어 리프팅 시술이 어려웠던 눈가, 팔자, 손등의 주름에도 효과를 보여, 더욱 다양한 주름 관리가 가능합니다." },
        { step: 3, description: "", title: "얼굴 주름을 비롯해 바디 주름까지 써마지 FLX로 관리하는 것을 추천합니다." },
        { step: 4, description: "", title: "시술 직후에도 바로 세안, 샤워가 가능하여 일상생활에 바로 복귀가 가능합니다." }
      ],
    },
    {
      type: "about",
      title: "써마지 FLX 정품팁 인증",
      subtitle: "1인당 1개의 정품팁 사용을 원칙으로 합니다.",
      content: "써마지 FLX 시술에 사용되는 시술용팁은 소모품으로써 1인당 1개의 식품의약품안전처의 허가를 받은 정품팁을 사용합니다. 시술 시 정품 인증번호를 6자리를 통해 정품인증을 확인하세요.",
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "써마지FLX 시술을 받기로 맘먹었다면 '정품팁 사용여부를 확인해봐야합니다." },
        { content: "검증받지 않은 팁이나 재사용팁을 사용하면 효과가 떨어지는 것은 물론 안전성에서도 문제가 유발될 수 있어 주의해야 합니다." }
      ]
    }
  ]
};

export const thermageDataEN: Program = {
  id: "thermage",
  title: "Thermage FLX",
  subtitle: "Advanced Lifting, U.S. FDA Approved",
  heroImage: "/images/programs/thermage/hero.png",
  description: [
    "Patented radiofrequency technology",
    "Customized treatment tips optimized for each area",
    "Collagen regeneration in superficial layers",
    "Stable firming and wrinkle improvement",
    "Lifts and tightens the skin"
  ],
  sections: [
    {
      type: "about",
      title: "What Is Thermage FLX?",
      subtitle: "Thermage FLX",
      content:
        "Thermage FLX is the latest advancement in Thermage treatments. Thermage delivers brief pulses of high-frequency energy beneath the skin to break down and stimulate regeneration of the collagen pillars that support the dermis. " +
        "Following the original model, ‘Thermage NXT’ introduced upgrades, and ‘Thermage CPT’ added vibration to reduce discomfort. Compared to 3rd-gen CPT, FLX’s larger tip and enhanced vibration shorten procedure time by 25%. " +
        "Without surgery or injections, FLX visibly improves wrinkles by denaturing collagen in the dermis immediately upon treatment."
    },
    {
      type: "about",
      title: "Thermage FLX Effects",
      content:
        "Thermage FLX is a non-invasive RF treatment that cools the epidermis while heating the dermis to promote collagen production, improving wrinkles around the eyes and face. " +
        "You’ll notice immediate tightening post-treatment, and heat retained in the dermis continues to stimulate collagen for up to 2-3 years (results vary). " +
        "Mild swelling may occur but resolves within hours, allowing cleansing and makeup the same day. Skin continues to improve over 1-2 months, peaking at 3-4 months.",
      image: "/images/programs/thermage/3-en.png"
    },
    {
      type: "image",
      imagePath: "/images/programs/thermage/2-en.png"
    },
    {
      type: "processSteps",
      title: "Benefits of Thermage FLX",
      subtitle:
        "Non-invasive treatment with minimized discomfort + collagen regeneration lasting up to 2 years",
      steps: [
        {
          step: 1,
          title:
            "Reduced discomfort compared to previous models, enabling treatment without anesthesia.",
          description: ""
        },
        {
          step: 2,
          title:
            "Effective on delicate areas—eye corners, nasolabial folds, and hands—where thin skin and limited vasculature once made lifting difficult.",
          description: ""
        },
        {
          step: 3,
          title: "Recommended for both facial and body wrinkles with Thermage FLX.",
          description: ""
        },
        {
          step: 4,
          title:
            "Immediate cleansing and showering post-treatment allow prompt return to daily activities.",
          description: ""
        }
      ]
    },
    {
      type: "about",
      title: "Authentic Tip Certification",
      subtitle: "One Genuine Tip Per Person",
      content:
        "Thermage FLX treatment tips are single-use consumables. Each patient receives a KFDA-approved genuine tip. " +
        "Verify authenticity by checking the six-digit certification code during your procedure."
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        {
          content:
            "If you choose Thermage FLX, be sure to verify that a genuine tip is used."
        },
        {
          content:
            "Using unverified or recycled tips can reduce effectiveness and pose safety risks, so exercise caution."
        }
      ]
    }
  ]
};

export const thermageDataJP: Program = {
  id: "thermage",
  title: "サーマジ FLX",
  subtitle: "進化したリフティング、米国FDA承認",
  heroImage: "/images/programs/thermage/hero.png",
  description: [
    "特許取得済み高周波技術",
    "施術部位に最適化された専用チップ",
    "皮膚表面層のコラーゲン再生",
    "安定した引き締めとしわ改善",
    "肌を引き締め、リフトアップ効果"
  ],
  sections: [
    {
      type: "about",
      title: "サーマジ FLXとは？",
      subtitle: "Thermage FLX",
      content:
        "サーマジ FLXは最新開発のサーマジ施術法です。サーマジは皮膚下に一瞬で高周波エネルギーを送り込み、皮膚を支えるコラーゲン柱を分解・再生させる方法です。初代の次に改良された『Thermage NXT』、その後振動を加え疼痛を軽減した『Thermage CPT』が登場。第3世代CPT比でチップを大口径化し、エネルギー伝達と振動で施術時間を25％短縮したのが第4世代『サーマジ FLX』です。"
    },
    {
      type: "about",
      title: "サーマジ FLXの効果",
      content:
        "サーマジ FLXは表皮を冷却しつつ真皮に熱を加え、コラーゲン再生を促進する非侵襲的高周波治療です。目元や顔のしわを改善し、施術直後にも即時的な引き締め効果を実感できます。さらに、真皮に届いた熱が持続的にコラーゲンを生成し、平均2〜3年にわたり肌の弾力が向上します(個人差あり)。施術後の軽度の腫れは数時間で回復し、当日中の洗顔・メイクが可能です。施術後1〜2ヶ月で肌は持続的に改善し、3〜4ヶ月で効果がピークに達します。",
      image: "/images/programs/thermage/3-jp.png"
    },
    {
      type: "image",
      imagePath: "/images/programs/thermage/2-jp.png"
    },
    {
      type: "processSteps",
      title: "サーマジ FLXの利点",
      subtitle:
        "非侵襲的施術で痛みを最小化＋2年間持続するコラーゲン再生効果",
      steps: [
        {
          step: 1,
          title:
            "サーマジ FLXは従来モデルに比べ疼痛が軽減され、麻酔なしで施術可能です。",
          description: ""
        },
        {
          step: 2,
          title:
            "目元やほうれい線、手背など、皮膚が薄く血管分布が少ない部位にも効果を発揮し、しわケアの幅を広げます。",
          description: ""
        },
        {
          step: 3,
          title: "顔のしわだけでなくボディのしわケアにもサーマジ FLXをおすすめします。",
          description: ""
        },
        {
          step: 4,
          title:
            "施術直後でも洗顔・シャワーが可能で、すぐに日常生活に復帰できます。",
          description: ""
        }
      ]
    },
    {
      type: "about",
      title: "サーマジ FLX正規チップ認証",
      subtitle: "1人1つの正規チップ使用を原則としています。",
      content:
        "サーマジ FLX施術で使用されるチップは消耗品であり、KFDA(韓国食品医薬品安全処)の承認を受けた正規チップを患者様お一人につき1つ使用します。施術時に6桁の認証番号で正規品を確認してください。"
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        {
          content:
            "サーマジ FLX施術を受ける場合は、正規チップの使用状況を必ず確認してください。"
        },
        {
          content:
            "未認証チップや再使用チップを使用すると、効果低下だけでなく安全性にも問題が生じる可能性があるため、注意が必要です。"
        }
      ]
    }
  ]
};

export const thermageDataCN: Program = {
  id: "thermage",
  title: "热玛吉 FLX",
  subtitle: "进化版提拉，获美国FDA认证",
  heroImage: "/images/programs/thermage/hero.png",
  description: [
    "专利高频技术",
    "为各施术部位优化的专用探头",
    "促进表皮层胶原再生",
    "实现稳定的紧致与皱纹改善",
    "收紧肌肤并塑造提拉效果"
  ],
  sections: [
    {
      type: "about",
      title: "什么是热玛吉 FLX？",
      subtitle: "Thermage FLX",
      content: "热玛吉 FLX 是最新开发的热玛吉治疗技术。热玛吉通过将高频能量瞬间传递至皮肤下，从而分解并重建支撑皮肤的胶原柱。继首代产品之后，改良版“Thermage NXT”问世，随后为了减轻疼痛又加入振动功能的“Thermage CPT”出现。在第三代 CPT 基础上增大探头口径，并结合能量传导与振动，将治疗时间缩短 25％ 的第四代产品即为“热玛吉 FLX”。"
    },
    {
      type: "about",
      title: "热玛吉 FLX 的效果",
      content: "热玛吉 FLX 是一种在冷却表皮的同时向真皮层加热，促进胶原再生的非侵入性高频治疗。它可以改善眼部和面部皱纹，并在治疗后立即感受到紧致效果。此外，传至真皮的热量持续促进胶原生成，使肌肤弹性在平均 2～3 年内得到提升（因人而异）。治疗后可能出现轻微肿胀，但数小时内恢复，当日可清洁和化妆。1～2 个月内肌肤持续改善，3～4 个月时效果达到巅峰。",
      image: "/images/programs/thermage/3-en.png"
    },
    {
      type: "image",
      imagePath: "/images/programs/thermage/2-en.png"
    },
    {
      type: "processSteps",
      title: "热玛吉 FLX 的优点",
      subtitle: "非侵入式治疗，最小化痛感 + 持续 2 年的胶原再生效果",
      steps: [
        {
          step: 1,
          title: "相比传统机型，热玛吉 FLX 减轻了疼痛，可在无麻醉的情况下进行治疗。",
          description: ""
        },
        {
          step: 2,
          title: "对眼周、法令纹及手背等皮肤薄且血管分布稀少的部位同样有效，拓宽皱纹护理范围。",
          description: ""
        },
        {
          step: 3,
          title: "不仅可护理面部皱纹，还推荐用于身体皱纹护理。",
          description: ""
        },
        {
          step: 4,
          title: "治疗后即可洗脸和淋浴，可迅速恢复日常生活。",
          description: ""
        }
      ]
    },
    {
      type: "about",
      title: "热玛吉 FLX 正品探头认证",
      subtitle: "原则上每人仅使用一个正品探头",
      content: "热玛吉 FLX 治疗使用的探头为一次性消耗品，每位患者原则上使用 KFDA（韩国食品医药品安全处）批准的正品探头一枚。治疗时请通过查看六位数字认证码确认正品。"
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "如接受热玛吉 FLX 治疗，请务必确认所用探头为正品。" },
        { content: "使用未认证或重复使用的探头不仅会降低效果，还可能引发安全问题，请注意。" }
      ]
    }
  ]
};

export const thermageData: ProgramWithLanguage = new Map([
  ["kr", thermageDataKR],
  ["en", thermageDataEN],
  ["jp", thermageDataJP],
  ["cn", thermageDataCN],
]);
