import { Program } from '../../types/program';

export const skinBotoxData: Program = {
  id: "skinbotox",
  title: "스킨 보톡스",
  subtitle: "주름지고 처진 피부를 리프팅 한 듯 탄력있게 만들어주는",
  heroImage: "/images/programs/skinbotox/hero.jpg",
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
      image: "/images/programs/skinbotox/about.jpg"
    },
    {
      type: "keyPoints",
      title: "스킨 보톡스의 장점",
      points: [
        { content: "얼굴 전체의 피부 진피층에 광범위하게 주입" },
        { content: "피부탄력, 잔주름 개선, 리프팅 효과" },
        { content: "얼굴 전체 탄력 증대" },
        { content: "매끈한 피부결 개선" }
      ],
      bulletStyle: "bullet"
    },
    {
      type: "featureGrid",
      title: "스킨보톡스 효과",
      features: [
        {
          title: "Skin Botox",
          description: "스킨보톡스에 쓰이는 더마톡신(Derma toxin)은 피부를 뜻하는 'Derma'와 기존 보톡스에 쓰이는 'Botulinum toxin'의 합성어로 근육에 적용하는 보톡스 시술과 달리 진피층에 주입하여 얼굴 전체적인 미세주름과 피부탄력, 모공수축에 도움이 되는 시술입니다."
        }
      ]
    },
    {
      type: "specialFeature",
      title: "스킨 보톡스의 차이점",
      content: "스킨보톡스는 근육층의 국소부위에 소량으로 주입하여 근육을 퇴축시키는 기존 보톡스의 시술 방법과는 달리 메조 테라피 형식으로 피부층의 여러부위에 나눠서 소량씩 주입합니다."
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "이마, 눈가, 미간에 생긴 잔주름이 고민이신 분" },
        { number: 2, content: "탄력이 떨어지고, 처지는 피부가 고민이신 분" },
        { number: 3, content: "넓은 모공과 거친 피부결을 개선하고 싶으신 분" },
        { number: 4, content: "사각턱과 늘어지고 처진피부가 고민이신 분" },
        { number: 5, content: "칙칙하고 거뭇한 피부톤과 다크써클이 고민이신 분" }
      ]
    },
    {
      type: "featureGrid",
      title: "탄력있는 피부 솔루션",
      subtitle: "Skin Botox",
      features: [
        { title: "이마/미간", description: "주름개선" },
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
