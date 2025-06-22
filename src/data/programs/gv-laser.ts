import { Program, ProgramWithLanguage } from '@/types/program';

export const gvLaserDataKR: Program = {
  id: "gv-laser",
  title: "지브이 레이저",
  subtitle: "독일 명품레이저의 결정체",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfhQ2ZdtN1T8s6zo-TwHfUpFTW_-V9stzbLWJmupWm6jY3iRuwUxvYxKopz35SFt7PZG_RCNogxLTzmnya-ng_b0oZOUimp6OB1O--2kZ_hMpwa9oBoBNdOMKxuYXLf0CUWT_uk?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "독일의 최첨단 광학기술이 집약된 HLS사에서 개발한 최신 피부레이저로서 1064mm 파장의 Nd:YAG laser와 532mm 파장의 KTP laser를 한 장비에 장착시켜 혈관, 색소 및 모공, 탄력 등 피부 전반에 걸친 다양한 문제들을 최적의 방식으로 동시 개선이 가능하며 CE, KFDA인증을 받아 안전한 피부레이저 입니다."
  ],
  sections: [
    {
      type: "about",
      title: "GV 레이저란?",
      subtitle: "GV Laser",
      content: "GV레이저는 색소 뿐만 아니라 혈관, 모공, 탄력 효과까지 동시에 개선 가능한 레이저 시술입니다. 4가지 모드를 가지고 있어 혈관, 색소, 모공, 탄력 등 피부 전반에 걸친 다양한 고민에 맞춰 개선할 수 있도록 도움을 주는 토탈 솔루션 레이저입니다.",
    },
    {
      type: "featureGrid",
      title: "4가지 맞춤형 모드",
      features: [
        { 
          title: "532nm", 
          description: "표피 가까운 부위의 혈관, 색소, 여드름 자국 개선이 가능하며 헤모글로빈의 흡수도가 약 8배 높은 파장으로 확산성 혈관 홍반 및 개별 혈관 개선에도 우수한 효과를 기대할 수 있습니다." 
        },
        { 
          title: "1064nm", 
          description: "피부 깊숙한 부위의 혈관, 색소 개선이 가능합니다. 색소 흡수력이 높아 잡티, 주근깨는 물론 깊고 어두운 혈관, 색소 개선에도 우수한 효과를 기대할 수 있습니다." 
        },
        { 
          title: "532 제네시스", 
          description: "강력한 에너지와 짧은 펄스폭으로 짧은 다운타임과 적은 통증으로 홍조, 색소 개선, 피부 톤 개선 효과를 기대할 수 있습니다." 
        },
        { 
          title: "1064 제네시스", 
          description: "강력한 에너지와 짧은 펄스폭으로 짧은 다운타임과 적은 통증으로 피부결, 모공 축소, 콜라겐 재생 등의 효과를 기대할 수 있습니다." 
        }
      ],
      columns: 2
    },
    {
      type: "keyPoints",
      title: "4가지 Keyword",
      points: [
        { content: "532nm - 얕은 부위의 혈관, 색소, 여드름 자국 개선, 확산성 혈관 홍반 및 개별 혈관 개선" },
        { content: "1064nm - 깊은 부위의 혈관, 색소 개선, 잡티, 주근깨, 어두운 혈관, 색소 개선" },
        { content: "532 제네시스 - 홍조, 색소 개선, 미백" },
        { content: "1064 제네시스 - 피부결, 모공 축소, 콜라겐 재생" }
      ]
    },
    {
      type: "keyPoints",
      title: "지브이 레이저의 장점",
      subtitle: "혈관, 색소, 모공, 탄력의 토탈 솔루션",
      points: [
        { title: "다양한 병변 적용 범위", content: "혈관, 색소 뿐 아니라 콜라겐에도 모두 효과적으로 작용하므로 복합적인 병변을 동시 치료 가능" },
        { title: "제네시스 1064nm+ 제네시스 532nm= 지브이의 제네시스 듀얼 프로그램", content: "532cm GENESIS Mode는 전세계 오직 지브이에서만 가능하며, 임상효과가 뛰어납니다." },
        { title: "통증, 부작용, 다운타임 최소화", content: "통증, 부작용, 다운타임이 거의 없기 때문에 일상생활이 바로 가능한 간편한 레이저 시술입니다." },
        { title: "강력한 사파이어 컨텍 쿨링 시스템", content: "통증이나 화상(burn)과 같은 레이저로과 인한 피부손상을 최소화할 수 있습니다." },
        { title: "짧은 시술 시간", content: "10~20분 이내의 부담없이 간편한 시술을 받으실 수 있습니다." }
      ]
    },
    {
      type: "faq",
      title: "지브이레이저 Q&A",
      faqs: [
        {
          question: "지브이는 어떤 효과를 기대할 수 있나요?",
          answer: "혈관 및 색소, 모공, 탄력 등 피부전반에 걸친 다양한 문제들을 최적의 방식으로 동시에 개선되는 효과를 보실 수 있습니다."
        },
        {
          question: "시술기간과 통증은 어느 정도 인가요?",
          answer: "혈관 및 색소, 모공, 탄력 등 피부전반에 걸친 다양한 문제들을 최적의 방식으로 동시에 개선되는 효과를 보실 수 있습니다."
        },
        {
          question: "시술 주기는 어떻게 되나요?",
          answer: "혈관 및 색소, 모공, 탄력 등 피부전반에 걸친 다양한 문제들을 최적의 방식으로 동시에 개선되는 효과를 보실 수 있습니다."
        },
        {
          question: "부작용은 없나요?",
          answer: "혈관 및 색소, 모공, 탄력 등 피부전반에 걸친 다양한 문제들을 최적의 방식으로 동시에 개선되는 효과를 보실 수 있습니다"
        },
        {
          question: "시술 후 관리는 어떻게 하나요?",
          answer: "혈관 및 색소, 모공, 탄력 등 피부전반에 걸친 다양한 문제들을 최적의 방식으로 동시에 개선되는 효과를 보실 수 있습니다"
        }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "미세한 붉은 기, 화끈거리는 느낌이 있을 수 있으나 곧 완화됩니다." },
        { content: "간혹 시술 후 딱지가 생길 수 있으나 자연스럽게 탈각되니 손으로 떼지 않도록 주의해주시기 바랍니다." },
        { content: "시술 후 건조함이 동반될 수 있으므로 보습제를 자주 사용해주시고, 외출 시 선크림을 반드시 발라주세요." },
        { content: "시술 후 사우나나 찜질방, 격한 운동 등은 금지해주시기 바랍니다." }
      ]
    }
  ]
};

export const gvLaserDataEN: Program = {
  id: "gv-laser",
  title: "GV Laser",
  subtitle: "The Pinnacle of German Premium Lasers",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfhQ2ZdtN1T8s6zo-TwHfUpFTW_-V9stzbLWJmupWm6jY3iRuwUxvYxKopz35SFt7PZG_RCNogxLTzmnya-ng_b0oZOUimp6OB1O--2kZ_hMpwa9oBoBNdOMKxuYXLf0CUWT_uk?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "Developed by HLS using cutting-edge German optics, GV Laser combines a 1064 nm Nd:YAG laser and a 532 nm KTP laser in one device. It simultaneously and optimally treats vascular lesions, pigmentation, pores, and skin laxity, and is CE- and KFDA-certified for safety."
  ],
  sections: [
    {
      type: "about",
      title: "What Is GV Laser?",
      subtitle: "GV Laser",
      content:
        "GV Laser is a total-solution laser that treats not only pigmentation but also vascular lesions, pores, and skin elasticity in one session. " +
        "With four customizable modes, it delivers targeted improvement across a broad spectrum of concerns: vessels, pigmentation, pores, and firmness."
    },
    {
      type: "featureGrid",
      title: "Four Customizable Modes",
      columns: 2,
      features: [
        {
          title: "532 nm",
          description:
            "Effectively improves superficial vessels, pigmentation, and acne marks. " +
            "With ~8× higher hemoglobin absorption, it excels at diffuse erythema and individual vessel treatment."
        },
        {
          title: "1064 nm",
          description:
            "Penetrates deeper to improve vascular lesions and pigmentation. " +
            "High pigment absorption yields excellent results on blemishes, freckles, and deeper/darker lesions."
        },
        {
          title: "532 Genesis",
          description:
            "Delivers powerful energy with short pulses for minimal downtime and discomfort, improving redness, pigmentation, and overall tone."
        },
        {
          title: "1064 Genesis",
          description:
            "High-energy, short-pulse treatment tightens texture, reduces pores, and stimulates collagen with minimal pain or downtime."
        }
      ]
    },
    {
      type: "keyPoints",
      title: "Four Keywords",
      points: [
        { content: "532 nm - Superficial vessel, pigment, acne mark improvement; ideal for diffuse erythema and individual vessels." },
        { content: "1064 nm - Deep vessel and pigment remodeling; excels on blemishes, freckles, and dark lesions." },
        { content: "532 Genesis - Redness reduction, pigment improvement, brightening." },
        { content: "1064 Genesis - Texture refinement, pore reduction, collagen regeneration." }
      ]
    },
    {
      type: "keyPoints",
      title: "Advantages of GV Laser",
      subtitle: "Total Solution for Vessels, Pigment, Pores & Elasticity",
      points: [
        {
          title: "Broad Treatment Scope",
          content: "Effectively targets vessels, pigment, and collagen to treat multiple concerns simultaneously."
        },
        {
          title: "Genesis Dual Program",
          content: "Exclusive 532 nm and 1064 nm Genesis modes only at GV deliver superior clinical outcomes."
        },
        {
          title: "Minimal Pain & Downtime",
          content: "Virtually painless with almost no side effects or downtime, allowing immediate return to daily life."
        },
        {
          title: "Advanced Sapphire Cooling",
          content: "Reduces pain and prevents burns, ensuring a safe and comfortable experience."
        },
        {
          title: "Short Treatment Time",
          content: "Quick sessions—typically 10-20 minutes—provide effective results without major scheduling impact."
        }
      ]
    },
    {
      type: "faq",
      title: "GV Laser Q&A",
      faqs: [
        {
          question: "What results can I expect?",
          answer: "You can expect simultaneous, optimized improvement in vascular lesions, pigmentation, pores, and skin elasticity—all in one treatment."
        },
        {
          question: "How long does the treatment take and how painful is it?",
          answer: "Most sessions last 10-20 minutes. Thanks to the advanced cooling system and short pulse width, discomfort is minimal."
        },
        {
          question: "What is the recommended treatment interval?",
          answer: "We generally recommend 4-6 weeks between sessions, depending on your skin’s condition and treatment goals."
        },
        {
          question: "Are there any side effects?",
          answer: "Side effects are rare and mild—typically slight redness or warmth that subsides within a few hours."
        },
        {
          question: "How should I care for my skin afterward?",
          answer: "Keep the area moisturized, apply broad-spectrum SPF daily, and avoid saunas or strenuous exercise for 2-3 days."
        }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        { content: "You may experience mild redness or a warm sensation that will quickly subside." },
        { content: "Occasionally small crusts may form—do not pick; they will flake off naturally." },
        { content: "Keep your skin hydrated with moisturizer and use sunscreen when outdoors." },
        { content: "Avoid saunas, steam rooms, and vigorous exercise for at least 2-3 days post-treatment." }
      ]
    }
  ]
};

export const gvLaserDataJP: Program = {
  id: "gv-laser",
  title: "GVレーザー",
  subtitle: "ドイツ製プレミアムレーザーの結晶",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfhQ2ZdtN1T8s6zo-TwHfUpFTW_-V9stzbLWJmupWm6jY3iRuwUxvYxKopz35SFt7PZG_RCNogxLTzmnya-ng_b0oZOUimp6OB1O--2kZ_hMpwa9oBoBNdOMKxuYXLf0CUWT_uk?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "HLS社の最先端ドイツ光学技術を集結した最新皮膚レーザーで、1064 nmのNd:YAGレーザーと532 nmのKTPレーザーを一台に搭載。血管、色素、毛穴、肌の弾力を同時に最適改善し、CEおよびKFDA認証取得済みの安全性を誇ります。"
  ],
  sections: [
    {
      type: "about",
      title: "GVレーザーとは？",
      subtitle: "GV Laser",
      content:
        "GVレーザーは、色素だけでなく血管、毛穴、肌の弾力まで一度に改善できるトータルソリューションレーザーです。 " +
        "4つのモードを切り替え、血管・色素・毛穴・ハリなど、さまざまな悩みに合わせた施術が可能です。"
    },
    {
      type: "featureGrid",
      title: "4つのカスタムモード",
      columns: 2,
      features: [
        {
          title: "532 nm",
          description:
            "表皮近くの血管、色素、ニキビ跡を改善。ヘモグロビン吸収率が約8倍の高出力で、拡張性血管や単一血管にも優れた効果を発揮します。"
        },
        {
          title: "1064 nm",
          description:
            "深部の血管・色素改善に効果的。高い色素吸収力で、シミやそばかす、深く暗い病変までしっかりケアします。"
        },
        {
          title: "532 Genesis",
          description:
            "高出力・短パルスでダウンタイムと痛みを抑えつつ、赤み・色素・肌トーンを改善します。"
        },
        {
          title: "1064 Genesis",
          description:
            "高出力・短パルスで肌理を整え、毛穴引き締めやコラーゲン再生を促進。"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "4つのキーワード",
      points: [
        { content: "532 nm - 表皮血管・色素・ニキビ跡改善、拡張性血管にも効果" },
        { content: "1064 nm - 深部血管・色素改善、シミ・そばかすまでケア" },
        { content: "532 Genesis - 赤み・色素改善、美白効果" },
        { content: "1064 Genesis - 肌理、毛穴引き締め、コラーゲン再生" }
      ]
    },
    {
      type: "keyPoints",
      title: "GVレーザーのメリット",
      subtitle: "血管・色素・毛穴・ハリのトータルソリューション",
      points: [
        {
          title: "幅広い適応",
          content: "血管・色素だけでなくコラーゲンにも作用し、複合的な症状を同時にケアできます。"
        },
        {
          title: "Genesisデュアルプログラム",
          content: "532 nmと1064 nmのGenesisモードはGVだけの独自プログラムで、優れた臨床効果を発揮します。"
        },
        {
          title: "最小限の痛みとダウンタイム",
          content: "ほとんど痛みがなく、副作用やダウンタイムもほぼありません。"
        },
        {
          title: "サファイア冷却システム",
          content: "痛みや火傷リスクを軽減し、安全性を高めます。"
        },
        {
          title: "短時間施術",
          content: "通常10~20分で完了し、忙しい方にも最適です。"
        }
      ]
    },
    {
      type: "faq",
      title: "GVレーザー Q&A",
      faqs: [
        {
          question: "どのような効果が期待できますか？",
          answer: "血管、色素、毛穴、ハリなど、肌全体の悩みを同時に最適に改善できます。"
        },
        {
          question: "施術時間と痛みはどの程度ですか？",
          answer: "1回あたり10~20分の施術で、先進の冷却システムにより痛みはほとんど感じません。"
        },
        {
          question: "施術の間隔は？",
          answer: "肌状態や目的により異なりますが、4~6週間間隔での施術をおすすめします。"
        },
        {
          question: "副作用はありますか？",
          answer: "副作用は稀で、軽度の赤みや熱感が数時間で収まります。"
        },
        {
          question: "アフターケアは？",
          answer: "保湿と日焼け止めの使用を怠らず、施術後2~3日はサウナや激しい運動を避けてください。"
        }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "軽い赤みやほてりが生じる場合がありますが、すぐに収まります。" },
        { content: "稀にかさぶたが形成されることがありますが、自然に剥がれるまで触れないでください。" },
        { content: "保湿剤をこまめに使用し、外出時は日焼け止めを必ず塗ってください。" },
        { content: "施術後2~3日間はサウナ・蒸し風呂・激しい運動を避けてください。" }
      ]
    }
  ]
};

export const gvLaserDataCN: Program = {
  id: "gv-laser",
  title: "GV激光",
  subtitle: "德国制造的高端激光结晶",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfhQ2ZdtN1T8s6zo-TwHfUpFTW_-V9stzbLWJmupWm6jY3iRuwUxvYxKopz35SFt7PZG_RCNogxLTzmnya-ng_b0oZOUimp6OB1O--2kZ_hMpwa9oBoBNdOMKxuYXLf0CUWT_uk?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "GV激光汇集了HLS公司先进的德国光学技术，将1064 nm Nd:YAG激光和532 nm KTP激光集成于一体，可同时、最佳地改善血管、色素、毛孔和肌肤弹性，并已获得CE和KFDA认证，安全可靠。"
  ],
  sections: [
    {
      type: "about",
      title: "什么是GV激光？",
      subtitle: "GV Laser",
      content:
        "GV激光是一种一站式解决方案激光，不仅能同时改善色素，还能解决血管问题、毛孔粗大以及肌肤弹性等多重肌肤困扰。" +
        "通过四种可切换模式，可针对血管、色素、毛孔和紧致等多种需求进行个性化治疗。"
    },
    {
      type: "featureGrid",
      title: "4种定制模式",
      columns: 2,
      features: [
        {
          title: "532 nm",
          description:
            "532 nm波长专注于表皮浅层的血管和色素，可改善痤疮痕迹；由于对血红蛋白的吸收高出约8倍，对扩张性血管和单一血管也具有出色效果。"
        },
        {
          title: "1064 nm",
          description:
            "1064 nm波长可深入皮肤深层，改善血管和色素问题。高效的色素吸收能力，对雀斑、色斑及深层暗沉病变都有显著疗效。"
        },
        {
          title: "532 Genesis",
          description:
            "高能量、短脉冲设计，在最小化疼痛和恢复期的同时，改善红血丝、色素和肤色。"
        },
        {
          title: "1064 Genesis",
          description:
            "高能量、短脉冲设计，重塑肌理，收紧毛孔并促进胶原蛋白再生。"
        }
      ]
    },
    {
      type: "keyPoints",
      title: "4大关键词",
      points: [
        { content: "532 nm - 改善表皮血管、色素和痤疮痕迹，对扩张性血管亦有效" },
        { content: "1064 nm - 改善深层血管和色素，适用于雀斑、色斑及暗沉病变" },
        { content: "532 Genesis - 改善红血丝、色素，提亮肤色" },
        { content: "1064 Genesis - 重塑肌理、收紧毛孔、促进胶原再生" }
      ]
    },
    {
      type: "keyPoints",
      title: "GV激光的优势",
      subtitle: "血管、色素、毛孔与弹性的全方位解决方案",
      points: [
        {
          title: "广泛适应症",
          content: "不仅能改善血管和色素问题，还能促进胶原作用，实现综合多重病变的同步治疗。"
        },
        {
          title: "专属Genesis双模程序",
          content: "独有的532 nm和1064 nm Genesis模式，提供卓越的临床效果。"
        },
        {
          title: "最小疼痛与恢复期",
          content: "几乎无痛、无副作用、恢复期极短，可即时恢复日常生活。"
        },
        {
          title: "高级蓝宝石冷却系统",
          content: "减少疼痛和灼伤风险，提升治疗安全性与舒适度。"
        },
        {
          title: "短时间治疗",
          content: "通常10~20分钟完成，适合忙碌的现代人。"
        }
      ]
    },
    {
      type: "faq",
      title: "GV激光 常见问答",
      faqs: [
        {
          question: "可以期待哪些效果？",
          answer: "一次治疗即可同步优化血管、色素、毛孔和肌肤弹性等多重问题。"
        },
        {
          question: "治疗时长及疼痛程度？",
          answer: "一般治疗时间为10~20分钟，先进冷却系统和短脉冲使不适感降到最低。"
        },
        {
          question: "推荐的治疗间隔？",
          answer: "通常建议根据肤质和目标，以4~6周为周期进行治疗。"
        },
        {
          question: "有副作用吗？",
          answer: "副作用极少，可能出现轻微红肿和温热感，通常数小时内消退。"
        },
        {
          question: "术后如何护理？",
          answer: "保持肌肤滋润，外出时务必使用防晒，并在术后2~3天内避免桑拿和剧烈运动。"
        }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "可能出现轻微红肿和热感，但会迅速缓解。" },
        { content: "如形成痂皮，请勿手动撕除，自然脱落即可。" },
        { content: "术后保持皮肤保湿，并在户外使用防晒。" },
        { content: "治疗后2~3天内请避免桑拿、蒸汽房和剧烈运动。" }
      ]
    }
  ]
};

export const gvLaserData: ProgramWithLanguage = new Map([
  ["kr", gvLaserDataKR],
  ["en", gvLaserDataEN],
  ["jp", gvLaserDataJP],
  ["cn", gvLaserDataCN],
]);
