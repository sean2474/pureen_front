import { Program, ProgramWithLanguage } from '@/types/program';

export const skinBotoxDataKR: Program = {
  id: "skinbotox",
  title: "스킨 보톡스",
  subtitle: "주름지고 처진 피부를 \n리프팅 한 듯 탄력있게 만들어주는",
  heroImage: "/images/programs/skinbotox/hero.png",
  description: [
    "스킨보톡스는 기존의 근육을 이완시켜 주름을 펴는데 쓰이는",
    "'보툴리눔톡신' 이라는 보톡스와는 달리 피부층에 가까운",
    "부위에 시술하기 때문에 스킨보톡스라는 명칭으로 불립니다.",
    "스킨보톡스에 쓰이는 더모톡신은 보툴리늄톡신 소량을 근육이",
    "아닌 피부층 여러곳에 나눠 주사하며 얼굴전체의",
    "잔주름이나 처진얼굴을 리프팅하는데 효과적입니다."
  ],
  sections: [
    {
      type: "about",
      title: "스킨보톡스란?",
      subtitle: "Skin Botox",
      content: "스킨보톡스에 쓰이는 더마톡신(Derma toxin)은 피부를 뜻하는 'Derma'와 기존 보톡스에 쓰이는 'Botulinum toxin'의 합성어로 근육에 적용하는 보톡스 시술과 달리 진피층에 주입하여 얼굴 전체적인 미세주름과 피부탄력, 모공수축에 도움이 되는 시술입니다.",
    },
    {
      type: "treatmentSteps",
      title: "스킨 보톡스의 차이점",
      steps: [
        {
          title: "Skin Botox",
          description: "- 얼굴 전체의 피부 진피층에 광범위하게 주입\n- 피부탄력 , 잔주름 개선 , 리프팅 효과\n- 얼굴 전체 탄력 증대\n- 매끈한 피부결 개선",
          image: "/images/programs/skinbotox/1.png"
        },
        {
          title: "Skin Botox",
          description: "스킨보톡스는 근육층의 국소부위에 소량으로주입하여 근육을 퇴축시키는 기존 보톡스의 시술 방법과는 달리 메조 테라피 형식으로 피부층의 여러부위에 나눠서 소량씩 주입합니다.",
          image: "/images/programs/skinbotox/2.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "이런 분들에게 추천합니다.",
      precautions: [
        { content: "이마, 눈가, 미간에 생긴 잔주름이 고민이신 분" },
        { content: "탄력이 떨어지고, 처지는 피부가 고민이신 분" },
        { content: "넓은 모공과 거친 피부결을 개선하고 싶으신 분" },
        { content: "사각턱과 늘어지고 처진피부가 고민이신 분" },
        { content: "칙칙하고 거뭇한 피부톤과 다크써클이 고민이신 분" }
      ]
    },
    {
      type: "featureGrid",
      title: "탄력있는 피부 솔루션",
      subtitle: "Skin Botox",
      features: [
        { title: "이마/미간", description: "주름개선"},
        { title: "눈가/입가", description: "주름개선" },
        { title: "사각턱", description: "근육퇴축" },
        { title: "승모근", description: "목주름 개선" }
      ],
      columns: 4
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 뻐근한 느낌과 약간의 부기와 멍이 있을 수 있으나, 시간이 지나면 자연스럽게 사라집니다." },
        { content: "시술 후 약물이 주변 근육으로 퍼지지 않도록 3-5시간 정도는 눕지 않으셔야 합니다." },
        { content: "시술 당일부터 세안과 샤워는 가능하나 사우나 찜질방, 과격한 운동은 피해주세요." }
      ]
    }
  ]
};

export const skinBotoxDataEN: Program = {
  id: "skinbotox",
  title: "Skin Botox",
  subtitle: "Lifts and Firms Sagging, Wrinkled Skin",
  heroImage: "/images/programs/skinbotox/hero.png",
  description: [
    "Unlike traditional botulinum toxin (Botox) treatments that target muscles to relax wrinkles, Skin Botox is administered into superficial skin layers, hence its name ‘Skin Botox’.",
    "Derma toxin used in Skin Botox injects small amounts of botulinum toxin not into muscles but across multiple areas of the dermis, effectively lifting fine wrinkles and sagging skin across the entire face."
  ],
  sections: [
    {
      type: "about",
      title: "What Is Skin Botox?",
      subtitle: "Skin Botox",
      content:
        "Derma toxin combines ‘Derma’ (skin) and ‘Botulinum toxin’. " +
        "Unlike conventional Botox injections applied to muscles, it is injected into the dermis to improve fine lines, skin elasticity, and pore tightening across the entire face."
    },
    {
      type: "treatmentSteps",
      title: "How Skin Botox Differs",
      steps: [
        {
          title: "Skin Botox",
          description:
            "- Broad injections across the dermis layer\n" +
            "- Improves skin elasticity, fine lines, and lifting effect\n" +
            "- Increases firmness across the entire face\n" +
            "- Enhances overall skin texture",
          image: "/images/programs/skinbotox/1.png"
        },
        {
          title: "Traditional Botox",
          description:
            "- Targets localized muscle areas with small doses to relax muscles\n" +
            "- Uses mesotherapy technique to distribute small amounts across multiple dermal sites",
          image: "/images/programs/skinbotox/2.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "Recommended For",
      precautions: [
        { content: "Those concerned about fine lines on the forehead, around the eyes, or between the brows" },
        { content: "Those bothered by sagging, less elastic skin" },
        { content: "Those wanting to improve enlarged pores and rough texture" },
        { content: "Those concerned about a square jaw and drooping skin" },
        { content: "Those troubled by dull, uneven skin tone and dark circles" }
      ]
    },
    {
      type: "featureGrid",
      title: "Firm, Elastic Skin Solutions",
      subtitle: "Skin Botox",
      columns: 4,
      features: [
        { title: "Forehead & Glabella", description: "Wrinkle improvement" },
        { title: "Eye & Perioral Area", description: "Wrinkle improvement" },
        { title: "Masseter", description: "Muscle relaxation" },
        { title: "Trapezius", description: "Neck line improvement" }
      ]
    },
    {
      type: "precautions",
      title: "Post-Treatment Precautions",
      precautions: [
        { content: "Some soreness, mild swelling, and bruising may occur but will subside naturally over time." },
        { content: "Avoid lying down for 3-5 hours post-treatment to prevent migration of the toxin to surrounding muscles." },
        { content: "You may wash your face and shower from the day of treatment, but avoid saunas, steam rooms, and strenuous exercise." }
      ]
    }
  ]
};

export const skinBotoxDataJP: Program = {
  id: "skinbotox",
  title: "スキンボトックス",
  subtitle: "リフトアップしたような弾力のある肌へ",
  heroImage: "/images/programs/skinbotox/hero.png",
  description: [
    "スキンボトックスは、従来の筋肉を弛緩させてシワを伸ばすボトックスとは異なり、皮膚に近い層に施術するためこの名称が使われます。",
    "使用するダーマトキシンは少量のボツリヌストキシンを筋肉ではなく真皮層の複数箇所に分散注入し、顔全体の細かいシワやたるみをリフトアップします。"
  ],
  sections: [
    {
      type: "about",
      title: "スキンボトックスとは？",
      subtitle: "Skin Botox",
      content:
        "ダーマトキシン(Derma toxin)は「皮膚」を意味するDermaと「ボツリヌストキシン」を組み合わせた造語です。 " +
        "従来の筋肉に施術するボトックスとは異なり、真皮層に注入することで顔全体の細かいシワや肌の弾力、毛穴の引き締めに効果的です。"
    },
    {
      type: "treatmentSteps",
      title: "スキンボトックスの違い",
      steps: [
        {
          title: "スキンボトックス",
          description:
            "- 真皮層全体に広く注入\n" +
            "- 肌の弾力、小ジワの改善、リフティング効果\n" +
            "- 顔全体のハリ感アップ\n" +
            "- 滑らかな肌質改善",
          image: "/images/programs/skinbotox/1.png"
        },
        {
          title: "従来のボトックス",
          description:
            "- 筋肉層の局所部位に少量注入し筋肉を弛緩させる\n" +
            "- メソセラピー形式で複数箇所に分散注入",
          image: "/images/programs/skinbotox/2.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "こんな方におすすめ",
      precautions: [
        { content: "額、目元、眉間の小ジワが気になる方" },
        { content: "弾力が低下し、たるみが気になる方" },
        { content: "毛穴の開きや肌質の粗さを改善したい方" },
        { content: "エラ張りやたるみ肌が気になる方" },
        { content: "くすみや暗い肌トーン、クマが気になる方" }
      ]
    },
    {
      type: "featureGrid",
      title: "ハリのある肌ソリューション",
      subtitle: "Skin Botox",
      columns: 4,
      features: [
        { title: "額・眉間", description: "シワ改善" },
        { title: "目元・口元", description: "シワ改善" },
        { title: "咬筋", description: "筋肉弛緩" },
        { title: "僧帽筋", description: "首のシワ改善" }
      ]
    },
    {
      type: "precautions",
      title: "施術後の注意事項",
      precautions: [
        { content: "施術後、鈍い痛みや軽度の腫れ、内出血が現れることがありますが、時間とともに自然に治まります。" },
        { content: "施術後3~5時間は薬剤が周囲の筋肉に広がらないよう仰向けにならないでください。" },
        { content: "施術当日から洗顔やシャワーは可能ですが、サウナや蒸し風呂、激しい運動は避けてください。" }
      ]
    }
  ]
};

export const skinBotoxDataCN: Program = {
  id: "skinbotox",
  title: "皮肤肉毒杆菌注射",
  subtitle: "让松弛、皱纹肌肤宛如提拉般紧致",
  heroImage: "/images/programs/skinbotox/hero.png",
  description: [
    "皮肤肉毒杆菌注射与传统用于放松肌肉以抚平皱纹的“肉毒杆菌毒素”（Botox）不同，因其注射于皮肤表层而得名。",
    "所用的皮肤肉毒素（Derma toxin）将少量肉毒杆菌毒素分散注入真皮多处，而非肌肉，能有效提升细纹、提拉松弛肌肤并收缩毛孔。"
  ],
  sections: [
    {
      type: "about",
      title: "什么是皮肤肉毒杆菌注射？",
      subtitle: "Skin Botox",
      content:
        "“Derma toxin”由“Derma”（真皮）和“Botulinum toxin”（肉毒杆菌毒素）组合而成。"
        + "与传统注射至肌肉的Botox不同，皮肤肉毒杆菌注射将毒素注入真皮层，有助于改善细纹、提升皮肤弹性及收紧毛孔。"
    },
    {
      type: "treatmentSteps",
      title: "与传统Botox的不同",
      steps: [
        {
          title: "皮肤肉毒杆菌注射",
          description:
            "- 广泛注射于真皮层\n"
            + "- 改善皮肤弹性、细纹和提拉效果\n"
            + "- 全脸紧致提升\n"
            + "- 优化整体肤质",
          image: "/images/programs/skinbotox/1.png"
        },
        {
          title: "传统Botox",
          description:
            "- 将少量肉毒杆菌毒素注射于肌肉局部以放松肌肉\n"
            + "- 采用中胚层疗法形式，将少量分散注射于真皮多处",
          image: "/images/programs/skinbotox/2.jpg"
        }
      ]
    },
    {
      type: "precautions",
      title: "适用人群",
      precautions: [
        { content: "有额头、眼周或眉间细纹困扰者" },
        { content: "为皮肤松弛、弹性下降感到烦恼者" },
        { content: "想改善粗大毛孔和粗糙肤质者" },
        { content: "对方颌突出和皮肤松垂感到困扰者" },
        { content: "对暗沉肤色和黑眼圈感到烦恼者" }
      ]
    },
    {
      type: "featureGrid",
      title: "紧致弹润肌肤方案",
      subtitle: "Skin Botox",
      columns: 4,
      features: [
        { title: "额头/眉间", description: "细纹改善" },
        { title: "眼周/口周", description: "细纹改善" },
        { title: "咬肌", description: "肌肉放松" },
        { title: "斜方肌", description: "颈纹改善" }
      ]
    },
    {
      type: "precautions",
      title: "术后注意事项",
      precautions: [
        { content: "术后可能出现酸胀感、轻微肿胀和淤青，但会随时间自然消退。" },
        { content: "术后3~5小时内请勿平躺，以防药物扩散至周围肌肉。" },
        { content: "施术当日可洗脸和淋浴，但请避免桑拿、蒸汽房及剧烈运动。" }
      ]
    }
  ]
};

export const skinBotoxData: ProgramWithLanguage = new Map([
  ["kr", skinBotoxDataKR],
  ["en", skinBotoxDataEN],
  ["jp", skinBotoxDataJP],
  ["cn", skinBotoxDataCN],
]);