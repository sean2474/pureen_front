import { Program, ProgramWithLanguage } from '@/types/program';

export const revliteSiDataKR: Program = {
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

export const revliteSiDataEN: Program = {
  id: "revlite-si",
  title: "Revlite SI",
  subtitle: "Multi-Laser Treatment for Melasma, Spots & Pigmentation",
  heroImage: "/images/programs/revlite-si/Revlite_Device_New_GUI.png",
  description: [
    "Revlite SI laser toning is a multi-laser system that treats melasma, spots, pigmentation disorders, and tattoos all in one.",
    "By delivering ultra-short pulses to the skin, it minimizes tissue damage and allows immediate return to daily life.",
    "It effectively clears even faint residual pigment while preserving healthy tissue."
  ],
  sections: [
    {
      type: "about",
      title: "What Is Revlite SI?",
      content:
        "Revlite SI laser toning is an upgraded version of the original Revlite laser, a new-concept multi-procedure that treats melasma, spots, pigmentation disorders, and tattoos in a single session. " +
        "By minimizing the exposure time of laser light to skin tissue, it reduces collateral damage, ensuring a safe, side-effect-free treatment with no downtime."
    },
    {
      type: "featureGrid",
      title: "How Revlite SI Works",
      features: [
        {
          title: "STEP. 1",
          description: "The Revlite SI laser penetrates deep into the skin.",
          icon: "/images/programs/revlite-si/1.png"
        },
        {
          title: "STEP. 2",
          description:
            "Targets melanin and uses high-energy, short pulses to fragment pigment in the epidermis and deep dermis.",
          icon: "/images/programs/revlite-si/2.png"
        },
        {
          title: "STEP. 3",
          description:
            "The broken-down pigment particles are naturally absorbed and eliminated by the body over time.",
          icon: "/images/programs/revlite-si/3.png"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "Advantages of Revlite SI",
      bulletStyle: "number",
      points: [
        { content: "Ultra-precise handpiece adjustable in 0.1 mm increments for targeted treatment." },
        { content: "Selectively destroys dermal pigment without thermal damage to surrounding tissue." },
        { content: "Uniform beam delivery ensures consistent results with minimal side effects." },
        { content: "Safe and highly effective." },
        { content: "No pain or crusting—immediate resumption of daily activities." }
      ]
    },
    {
      type: "featureGrid",
      title: "What Can Revlite SI Treat?",
      features: [
        { title: "Toning", description: "Improves tone, texture, pore size, fine lines, and more." },
        { title: "Melasma", description: "Treats melasma and bilateral nevus of Ota that are challenging with IPL." },
        { title: "Pigmented Dark Circles", description: "" },
        { title: "PIH", description: "Post-inflammatory hyperpigmentation." },
        { title: "Keratosis Pilaris", description: "Chicken skin." },
        { title: "Tattoos", description: "" }
      ]
    },
    {
      type: "specialFeature",
      title: "Revlite SI Infinite Handpiece",
      subtitle: "Unmatched Precision",
      content:
        "The newly introduced Smart Infinite Handpiece lets you adjust laser spot size in 0.1 mm increments. " +
        "This smarter, more precise handpiece enables even more reliable, tailored treatments.",
      imagePath: "/images/programs/revlite-si/핸드피스.png"
    },
    {
      type: "faq",
      title: "Revlite SI Q&A",
      faqs: [
        {
          question: "Does it treat melasma?",
          answer:
            "Unlike conventional treatments, it gently reduces melasma over time with minimal irritation. " +
            "There is no crusting or laser-induced wounds, and any redness typically subsides within about 2 hours."
        },
        {
          question: "Will crusts form?",
          answer:
            "Revlite SI laser toning is almost painless and doesn’t interfere with daily life. " +
            "You may notice slight redness afterward, but it disappears within minutes or hours."
        },
        {
          question: "Is maintenance required?",
          answer:
            "Melasma is influenced by genetic and environmental factors, so recurrence is possible. " +
            "Even if melasma clears after treatment, maintenance sessions at intervals are recommended to sustain results."
        },
        {
          question: "How painful is it?",
          answer:
            "Revlite SI laser toning is virtually painless and requires no additional anesthesia."
        },
        {
          question: "How many sessions are needed?",
          answer:
            "About 10 sessions are generally recommended, though additional treatments may be needed based on your condition."
        }
      ]
    },
    {
      type: "about",
      subtitle: "Pureene SPECIAL",
      title: "At Pureene Dermatology",
      content:
        "At Pureene Dermatology, we use the Revlite SI laser—the top-of-the-line ND:YAG device from Cob-Bio (the first to develop medical-grade ND:YAG in 1992). " +
        "Its proven efficacy and safety worldwide allow us to remove even faint pigment while preserving healthy skin tissue."
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        { content: "Apply sunscreen and moisturizer thoroughly to protect your skin." },
        { content: "Avoid saunas and steam rooms for about 2-3 days post-treatment." }
      ]
    }
  ]
};

export const revliteSiDataJP: Program = {
  id: "revlite-si",
  title: "レブライトSI",
  subtitle: "シミ・くすみ・色素疾患を一度に治療するマルチレーザー",
  heroImage: "/images/programs/revlite-si/Revlite_Device_New_GUI.png",
  description: [
    "レブライトSIレーザートーニングは、シミ、くすみ、色素疾患などを一度に治療できるマルチレーザーです。",
    "レーザー光が皮膚組織に当たる時間を短くし、組織損傷を抑えながら日常生活に支障をきたしません。",
    "残った薄い色素もしっかり除去し、健康な皮膚組織を保護します。"
  ],
  sections: [
    {
      type: "about",
      title: "レブライトSIとは？",
      content:
        "レブライトSIレーザートーニングは従来のレブライトレーザーのアップグレード版で、シミ、くすみ、色素疾患、タトゥーなどを一度に治療できる新概念のマルチ施術です。\n" +
        "レーザー光が皮膚組織に当たる時間を極めて短くし、組織損傷を最小限に抑えることで副作用がなく日常生活に支障をきたしません。"
    },
    {
      type: "featureGrid",
      title: "レブライトSIの原理",
      features: [
        {
          title: "STEP. 1",
          description: "レブライトSIレーザーで皮膚深部まで照射します。",
          icon: "/images/programs/revlite-si/1.png"
        },
        {
          title: "STEP. 2",
          description:
            "メラニンをターゲットにし、高エネルギーの短時間パルスで表皮と真皮深部の色素を細かく破砕します。",
          icon: "/images/programs/revlite-si/2.png"
        },
        {
          title: "STEP. 3",
          description:
            "破砕された色素は体内で吸収・排出され、徐々に消失します。",
          icon: "/images/programs/revlite-si/3.png"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "レブライトSIの利点",
      bulletStyle: "number",
      points: [
        { content: "0.1 mm単位で調整可能な精密ハンドピースで正確な施術が可能。" },
        { content: "周囲組織に熱損傷を与えず、真皮層の色素のみを選択的に破壊。" },
        { content: "レーザービームが均一に照射されるため、部位ごとの結果が安定し、副作用が少ない。" },
        { content: "安全で効果的。" },
        { content: "痛みがなく、かさぶたができないため日常生活に支障がない。" }
      ]
    },
    {
      type: "featureGrid",
      title: "レブライトSIで治療できるもの",
      features: [
        { title: "トーニング", description: "肌トーン、肌質改善、毛穴縮小、細かいしわ改善など" },
        { title: "肝斑", description: "従来のIPL治療では難しい肝斑や両側性太田母斑など" },
        { title: "色素性クマ", description: "" },
        { title: "PIH", description: "炎症後色素沈着" },
        { title: "毛孔性苔癬", description: "鶏肌" },
        { title: "タトゥー", description: "" }
      ]
    },
    {
      type: "specialFeature",
      title: "レブライトSIインフィニットハンドピース",
      subtitle: "精密無比",
      content:
        "レブライトSIに新搭載されたスマートインフィニットハンドピースは、レーザービームのスポットサイズを0.1 mm単位で調整できます。よりスマートで精密なハンドピースにより、さらに確実で精巧な施術が可能になります。",
      imagePath: "/images/programs/revlite-si/핸드피스.png"
    },
    {
      type: "faq",
      title: "レブライトSI Q&A",
      faqs: [
        {
          question: "シミは治りますか？",
          answer:
            "従来の治療と異なり、軽い刺激で徐々にシミを薄くします。施術後にかさぶたやレーザーによる傷はなく、約2時間ほど赤みが生じます。"
        },
        {
          question: "かさぶたはできますか？",
          answer:
            "レブライトSIレーザートーニングは痛みがほとんどなく日常生活に支障がありません。施術後にわずかな赤みが生じることがありますが、数分〜数時間で消えます。"
        },
        {
          question: "メンテナンスは必要ですか？",
          answer:
            "シミは遺伝的・外的要因で再発する可能性があります。レブライトSIレーザートーニングで消えても再発の可能性があるため、間隔を空けたメンテナンス治療をおすすめします。"
        },
        {
          question: "痛みはどれくらいですか？",
          answer: "レブライトSIレーザートーニングはほとんど痛みがなく、麻酔は不要です。"
        },
        {
          question: "何回受ければいいですか？",
          answer:
            "約10回の施術を推奨しますが、患者様の症状により追加が必要な場合があります。"
        }
      ]
    },
    {
      type: "about",
      subtitle: "ピュリン SPECIAL",
      title: "ピュリン皮膚科では",
      content:
        "ピュリン皮膚科では、シミ治療のためにND:YAGレーザーの中でも最上位機種であるRevlite SIレーザーを使用しています。\n" +
        "Revlite SIは1992年に医療用ND:YAGレーザーを世界で初めて開発したCob-Bio社製で、その効果と安全性は世界中で証明されています。薄い色素もきれいに除去し、健康な皮膚組織を保護します。"
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "肌保護のため、日焼け止めと保湿剤をしっかり塗布してください。" },
        { content: "施術後2〜3日程度はサウナや蒸し風呂を避けてください。" }
      ]
    }
  ]
};

export const revliteSiDataCN: Program = {
  id: "revlite-si",
  title: "Revlite SI",
  subtitle: "一次性治疗黄褐斑、斑点和色素疾病的多功能激光",
  heroImage: "/images/programs/revlite-si/Revlite_Device_New_GUI.png",
  description: [
    "Revlite SI 激光嫩肤是一款一次性可治疗黄褐斑、斑点及色素性疾病的多功能激光系统。",
    "通过将激光光束在皮肤组织上的暴露时间缩短，实现最小的组织损伤，且不会影响日常生活。",
    "能彻底去除残留色素，同时保留健康皮肤组织。"
  ],
  sections: [
    {
      type: "about",
      title: "什么是 Revlite SI？",
      content:
        "Revlite SI 激光嫩肤是原版 Revlite 激光的升级版本，是一种新概念多功能疗法，" +
        "可一次性治疗黄褐斑、斑点、色素性疾病和纹身。\n" +
        "通过将激光与皮肤组织的接触时间缩短到极短，实现最小化组织损伤，" +
        "无副作用且无恢复期的安全治疗。"
    },
    {
      type: "featureGrid",
      title: "Revlite SI 原理",
      features: [
        {
          title: "STEP. 1",
          description: "Revlite SI 激光深入皮肤深层照射。",
          icon: "/images/programs/revlite-si/1.png"
        },
        {
          title: "STEP. 2",
          description: "靶向黑色素，以高能短脉冲将表皮及真皮深层的色素细微分解。",
          icon: "/images/programs/revlite-si/2.png"
        },
        {
          title: "STEP. 3",
          description: "分解后的色素被身体吸收并排出，逐渐消失。",
          icon: "/images/programs/revlite-si/3.png"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "Revlite SI 的优势",
      bulletStyle: "number",
      points: [
        { content: "0.1 mm 可调精密手柄，实现精准治疗。" },
        { content: "激光束选择性破坏真皮层色素，无热损伤。" },
        { content: "均匀照射，效果稳定，副作用少。" },
        { content: "安全高效。" },
        { content: "无痛无痂，治疗后可立即恢复日常生活。" }
      ]
    },
    {
      type: "featureGrid",
      title: "Revlite SI 可治疗项目",
      features: [
        { title: "嫩肤", description: "改善肤色、质地、毛孔、细纹等" },
        { title: "黄褐斑", description: "传统 IPL 难治的黄褐斑" },
        { title: "色素性黑眼圈", description: "" },
        { title: "PIH", description: "炎症后色素沉着" },
        { title: "毛孔角化", description: "鸡皮肤" },
        { title: "纹身", description: "" }
      ]
    },
    {
      type: "specialFeature",
      title: "Revlite SI 无限手柄",
      subtitle: "精密无匹",
      content:
        "智能无限手柄可在 0.1 mm 级别调节激光光斑直径，" +
        "提供更智能、更精确的治疗。",
      imagePath: "/images/programs/revlite-si/핸드피스.png"
    },
    {
      type: "faq",
      title: "Revlite SI 常见问答",
      faqs: [
        {
          question: "能治疗黄褐斑吗？",
          answer:
            "与传统方法不同，轻度刺激可逐步淡化黄褐斑。无结痂或激光损伤，" +
            "术后约2小时内红肿可消退。"
        },
        {
          question: "会结痂吗？",
          answer:
            "Revlite SI 激光嫩肤几乎无痛，无恢复期。可能出现轻微红肿，" +
            "几分钟或几小时内消退。"
        },
        {
          question: "需要维护治疗吗？",
          answer:
            "黄褐斑受遗传和外部因素影响，易复发。即便治疗清除，也建议间隔进行维护疗程。"
        },
        {
          question: "疼痛感如何？",
          answer: "Revlite SI 激光嫩肤几乎无痛，无需麻醉。"
        },
        {
          question: "需要几次疗程？",
          answer:
            "一般建议约10次，根据病情可酌情增加疗程。"
        }
      ]
    },
    {
      type: "about",
      subtitle: "Pureene SPECIAL",
      title: "在 Pureene 皮肤科",
      content:
        "我们使用 Cob-Bio 公司出品的 Revlite SI 激光——" +
        "1992 年全球首款医用 ND:YAG 激光，其效果和安全性获得全球认可。" +
        "可有效去除顽固色素，同时保护健康皮肤组织。"
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "请充分涂抹防晒霜和保湿霜，保护皮肤。" },
        { content: "术后2-3天内避免桑拿和蒸汽房。" }
      ]
    }
  ]
};

export const revliteSiData: ProgramWithLanguage = new Map([
  ["kr", revliteSiDataKR],
  ["en", revliteSiDataEN],
  ["jp", revliteSiDataJP],
  ["cn", revliteSiDataCN],
]);