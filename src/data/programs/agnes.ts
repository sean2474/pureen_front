import { Program, ProgramWithLanguage } from '@/types/program';

export const agnesDataKR: Program = {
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

export const agnesDataEN: Program = {
  id: "agnes",
  title: "Agnes",
  subtitle: "Completely destroy sebaceous glands",
  heroImage: "/images/programs/agnes/hero.png",
  description: [
    "Agnes is a state-of-the-art medical device that uses insulated micro-needles and radiofrequency energy to deliver heat selectively to the depth of the sebaceous glands,",
    "sparing almost all of the surrounding normal tissue (epidermis), and permanently destroying only the problematic glands.",
  ],
  sections: [
    {
      type: "about",
      title: "What Is Agnes?",
      subtitle: "AGNES Laser",
      content:
        "Approved by the Korean Food & Drug Administration (KFDA), Agnes has proven safety and efficacy.\n" +
        "It protects the skin surface while selectively targeting and destroying only the problematic sebaceous glands,\n" +
        "reducing the number of sessions needed and enhancing patient-centered outcomes.\n" +
        "There is minimal post-treatment dryness or sensitivity, so side effects are virtually nonexistent."
    },
    {
      type: "keyPoints",
      title: "Fundamental Acne Treatment",
      points: [
        {
          title: "Low Recurrence Rate",
          content:
            "A specially designed insulated micro-needle is inserted into the skin to selectively remove only the targeted glands."
        },
        {
          title: "Proven Safety",
          content: "Equipment is KFDA-approved and CE-certified in Europe."
        },
        {
          title: "Time & Cost Savings",
          content:
            "Satisfactory results can often be achieved in just 1-3 sessions, dramatically reducing both time and cost by lowering recurrence."
        },
        {
          title: "Minimal Discomfort",
          content:
            "Because there is almost no dryness or sensitivity immediately post-treatment, patients can return to daily life with no downtime."
        }
      ],
      bulletStyle: "none"
    },
    {
      type: "treatmentSteps",
      title: "Dual Handpieces for Precision",
      steps: [
        {
          step: 1,
          title: "Acne Handpiece",
          description:
            "Delivers RF energy via an insulated micro-needle to selectively ablate targeted sebaceous glands.",
          image: "/images/programs/agnes/1.png"
        },
        {
          step: 2,
          title: "Medi Handpiece",
          description:
            "Uses radiofrequency to gently loosen and express any residual debris after the initial ablation.",
          image: "/images/programs/agnes/2.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "How Agnes Works",
      columns: 2,
      features: [
        {
          title: "Acne Handpiece",
          description:
            "An insulated micro-needle delivers radiofrequency (RF) energy to selectively eliminate specific sebaceous glands prone to inflammation.",
          icon: "/images/programs/agnes/principle-1-en.png"
        },
        {
          title: "Insulated Needle",
          description:
            "The insulated needle prevents epidermal irritation or burns, ensuring a safe and effective treatment.",
          icon: "/images/programs/agnes/principle-2-en.png"
        }
      ]
    },
    {
      type: "faq",
      title: "Agnes Q&A",
      faqs: [
        {
          question: "How many sessions are needed?",
          answer:
            "Typically, a second treatment follows 1-2 months after the first. If acne recurs after several months, a third session may be recommended."
        },
        {
          question: "How much pain can I expect?",
          answer:
            "Pain tolerance varies, but with topical anesthesia applied beforehand, you should feel only a mild stinging. Redness and warmth may occur immediately after."
        },
        {
          question: "Will destroying glands dry out my skin?",
          answer:
            "The face has tens of thousands of glands; targeting only a few hundred problematic ones won’t cause dryness. Normal oil regulation remains intact, and you may even see improved skin texture and elasticity from collagen regeneration."
        },
        {
          question: "Is acne truly non-recurring?",
          answer:
            "Redness and warmth subside within about a week, and you can assess results after one month. Acne outside the treated area can still occur, so follow-up treatments every 1-2 months are advised. On average, three sessions effectively control acne and recurrence."
        }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        { content: "Expect some swelling and redness for 2-3 days post-treatment." },
        { content: "Avoid saunas, steam rooms, and strenuous exercise for about a week." },
        { content: "Apply ample moisturizer if you experience tightness or dryness." },
        { content: "Protect from UV exposure and apply sunscreen diligently." },
        { content: "Do not use scrubs or exfoliants on the treated area." }
      ]
    }
  ]
};

export const agnesDataJP: Program = {
  id: "agnes",
  title: "アグネス",
  subtitle: "トラブルの根本原因にアプローチし、\n皮脂腺を完全に破壊",
  heroImage: "/images/programs/agnes/hero.png",
  description: [
    "アグネスは絶縁マイクロニードルと高周波エネルギーを使用する",
    "最先端の医療機器で、皮脂腺の深部に選択的に熱を届け、",
    "ほとんどの正常組織(表皮層)を傷つけることなく、",
    "問題のある皮脂腺のみを永久に破壊します。"
  ],
  sections: [
    {
      type: "about",
      title: "アグネスとは？",
      subtitle: "AGNESレーザー",
      content:
        "韓国食品医薬品安全処(KFDA)承認の機器で、安全性と効果が実証されています。\n" +
        "皮膚表面を保護しながら、トラブルの原因となる皮脂腺のみを選択的に破壊し、\n" +
        "施術回数を減らして効果を高める患者中心の施術です。\n" +
        "施術後の乾燥や敏感症はほとんど現れず、副作用もほぼありません。"
    },
    {
      type: "keyPoints",
      title: "根本的なにきび治療",
      points: [
        {
          title: "再発率の低い治療",
          content:
            "特殊設計の絶縁マイクロニードルを皮膚に挿入し、特定の皮脂腺のみを選択的に除去します。"
        },
        {
          title: "安全性実証済み",
          content: "KFDA承認およびヨーロッパCE認証を取得した機器です。"
        },
        {
          title: "時間とコストの節約",
          content:
            "平均1~3回の施術で満足できる効果が得られ、再発が大幅に減るため、時間と費用を節約できます。"
        },
        {
          title: "負担感が少ない",
          content:
            "施術直後の乾燥や敏感感がほとんどないため、ダウンタイムなく日常生活に戻れます。"
        }
      ],
      bulletStyle: "none"
    },
    {
      type: "treatmentSteps",
      title: "2つのハンドピースで確実に",
      steps: [
        {
          step: 1,
          title: "アクネハンドピース",
          description:
            "絶縁マイクロニードルを用いてRFエネルギーをターゲット皮脂腺に選択的に照射します。",
          image: "/images/programs/agnes/1.png"
        },
        {
          step: 2,
          title: "メディハンドピース",
          description:
            "初期破壊後の残留物を高周波で優しく緩め、効率的に除去します。",
          image: "/images/programs/agnes/2.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "アグネスの原理",
      columns: 2,
      features: [
        {
          title: "アクネハンドピース",
          description:
            "絶縁マイクロニードルを注入し、高周波(RF)エネルギーで炎症を繰り返す特定の皮脂腺のみを選択的に破壊します。",
          icon: "/images/programs/agnes/principle-1-jp.png"
        },
        {
          title: "絶縁ニードル",
          description:
            "絶縁ニードルにより表皮への刺激や火傷を防ぎ、安全かつ効果的に治療できます。",
          icon: "/images/programs/agnes/principle-2-jp.png"
        }
      ]
    },
    {
      type: "faq",
      title: "アグネス Q&A",
      faqs: [
        {
          question: "施術は何回くらい必要ですか？",
          answer:
            "通常、1回目の施術から1~2ヶ月後に2回目を行います。数ヶ月後に再発した場合は3回目をおすすめします。"
        },
        {
          question: "痛みはどの程度ですか？",
          answer:
            "個人差はありますが、麻酔クリームを塗布してから施術するため、軽いチクチク感程度です。施術直後は赤みや熱感が生じることがあります。"
        },
        {
          question: "皮脂腺を破壊すると肌が乾燥しませんか？",
          answer:
            "顔には何万もの皮脂腺があるため、数百個を治療しても乾燥しません。正常な皮脂調整は保たれ、コラーゲン再生により肌質や弾力が改善されます。"
        },
        {
          question: "本当に再発しなくなりますか？",
          answer:
            "施術後1週間ほどで赤みや熱感は消え、1ヶ月程度で効果を実感できます。施術部位以外ににきびができることもあるため、1~2ヶ月間隔で継続的な施術をおすすめします。平均3回の施術で効果的に再発を抑制します。"
        }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "施術後2~3日程度は腫れや赤みが出る場合があります。" },
        { content: "施術後1週間程度はサウナ・蒸し風呂・激しい運動を避けてください。" },
        { content: "肌のつっぱりや乾燥を感じたら、十分に保湿クリームを塗ってください。" },
        { content: "紫外線はできるだけ避け、日焼け止めをしっかり塗ってください。" },
        { content: "施術部位へのスクラブやピーリングは避けてください。" }
      ]
    }
  ]
};

// 新增：中文版数据
export const agnesDataCN: Program = {
  id: "agnes",
  title: "阿格尼斯",
  subtitle: "针对问题的根本原因，\n彻底破坏皮脂腺",
  heroImage: "/images/programs/agnes/hero.png",
  description: [
    "获韩国食品药品安全处 (KFDA) 批准的设备，安全性和效果均已得到证实。",
    "在保护皮肤表面的同时，选择性破坏导致问题的皮脂腺，",
    "减少治疗次数并提高疗效，是以患者为中心的治疗方式。",
    "治疗后几乎不会出现皮肤干燥或敏感，副作用极少。"
  ],
  sections: [
    {
      type: "about",
      title: "阿格尼斯是什么？",
      subtitle: "AGNES激光",
      content:
        "获韩国食品药品安全处 (KFDA) 批准的设备，安全性和效果均已得到证实。\n" +
        "在保护皮肤表面的同时，选择性破坏导致问题的皮脂腺，\n" +
        "减少治疗次数并提高疗效，是以患者为中心的治疗方式。\n" +
        "治疗后几乎不会出现皮肤干燥或敏感，副作用极少。"
    },
    {
      type: "keyPoints",
      title: "根本性痤疮治疗",
      points: [
        {
          title: "低复发率治疗",
          content: "将特殊设计的绝缘微针插入皮肤，选择性去除特定的皮脂腺。"
        },
        {
          title: "安全性已获证实",
          content: "该设备已获得KFDA认证及欧洲CE认证。"
        },
        {
          title: "节省时间和成本",
          content: "平均1~3次治疗即可获得满意效果，大幅降低复发率，从而节省时间和费用。"
        },
        {
          title: "低负担感",
          content: "术后几乎不会出现干燥或敏感，可无恢复期地恢复日常生活。"
        }
      ],
      bulletStyle: "none"
    },
    {
      type: "treatmentSteps",
      title: "双手持探头确保疗效",
      steps: [
        {
          step: 1,
          title: "痤疮手持探头",
          description:
            "使用绝缘微针，将射频能量选择性照射到目标皮脂腺。",
          image: "/images/programs/agnes/1.png"
        },
        {
          step: 2,
          title: "医用手持探头",
          description:
            "术后残留物通过射频温和松解，高效去除。",
          image: "/images/programs/agnes/2.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "阿格尼斯的原理",
      columns: 2,
      features: [
        {
          title: "痤疮手持探头",
          description:
            "注入绝缘微针，并利用射频 (RF) 能量选择性破坏反复发炎的特定皮脂腺。",
          icon: "/images/programs/agnes/principle-1-en.png"
        },
        {
          title: "绝缘微针",
          description:
            "绝缘微针防止表皮刺激和灼伤，实现安全有效的治疗。",
          icon: "/images/programs/agnes/principle-2-en.png"
        }
      ]
    },
    {
      type: "faq",
      title: "阿格尼斯问答",
      faqs: [
        {
          question: "需要进行多少次治疗？",
          answer:
            "通常在首次治疗后1~2个月进行第二次治疗。如数月后出现复发，建议进行第三次治疗。"
        },
        {
          question: "疼痛程度如何？",
          answer:
            "因人而异，但在涂抹麻醉膏后进行治疗，仅有轻微刺痛感。治疗后可能出现红肿和灼热感。"
        },
        {
          question: "破坏皮脂腺会导致皮肤干燥吗？",
          answer:
            "面部拥有数万余个皮脂腺，治疗数百个并不会造成干燥。正常皮脂分泌得以维持，胶原再生改善肤质与弹性。"
        },
        {
          question: "真的不会复发吗？",
          answer:
            "治疗后约一周红肿与灼热感消退，约一月可感受效果。因其他部位仍可能出现痤疮，建议每1~2个月进行一次持续治疗。平均3次治疗可有效抑制复发。"
        }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "术后2~3天可能出现肿胀和红肿。" },
        { content: "术后约1周避免桑拿、蒸汽浴及剧烈运动。" },
        { content: "如感到皮肤紧绷或干燥，请充分涂抹保湿霜。" },
        { content: "尽量避免紫外线照射，并认真涂抹防晒霜。" },
        { content: "请避免在治疗部位使用磨砂或去角质产品。" }
      ]
    }
  ]
};

// 更新：在最后的 Map 中新增 ["cn", agnesDataCN]
export const agnesData: ProgramWithLanguage = new Map([
  ["kr", agnesDataKR],
  ["en", agnesDataEN],
  ["jp", agnesDataJP],
  ["cn", agnesDataCN],
]);