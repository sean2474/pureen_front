'use client';

import {
  DeviceHero,
  DeviceAbout,
  DeviceProcessSteps,
  DeviceTargetConditions,
  DeviceSpecialFeature,
  DeviceFAQ,
  DeviceKeyPoints,
  DeviceFeatureGrid
} from "@/components/device";

export default function ExamplePage() {
  // 히어로 섹션 예제 데이터
  const heroData = {
    title: "스킨 보톡스",
    subTitle: "Skin Botox",
    description: [
      "주름지고 처진 피부를 리프팅 한 듯 탄력있게 만들어주는",
      "스킨보톡스는 기존의 근육을 이완시켜 주름을 펴는데 쓰이는",
      "'보툴리눔톡신' 이라는 보톡스와는 달리 피부층에 가까운",
      "부위에 시술하기 때문에 스킨보톡스라는 명칭으로 불립니다."
    ],
    imagePath: "/images/programs/레블라이트-si/Revlite_Device_New_GUI.png"
  };

  // 어바웃 섹션 예제 데이터
  const aboutData = {
    title: "스킨보톡스란?",
    subTitle: "Skin Botox",
    content: "스킨보톡스에 쓰이는 더마톡신(Derma toxin)은 피부를 뜻하는 'Derma'와 기존 보톡스에 쓰이는 'Botulinum toxin'의 합성어로 근육에 적용하는 보톡스 시술과 달리 진피층에 주입하여 얼굴 전체적인 미세주름과 피부탄력, 모공수축에 도움이 되는 시술입니다."
  };

  // 프로세스 스텝 예제 데이터
  const processStepsData = {
    title: "아그네스의 원리",
    steps: [
      {
        step: 1,
        title: "아크네 핸드피스의 미세절연침을 주입하여 고주파(RF) 에너지를 이용하여 염증이 반복되는 특정 피지선만 선택적으로 제거합니다."
      },
      {
        step: 2,
        title: "절연된 니들을 사용하여 표피의 자극이나 화상 등의 피부 손상을 방지하며 안전하고 효과적으로 치료가 가능합니다."
      }
    ]
  };

  // 타겟 컨디션 예제 데이터
  const targetConditionsData = {
    title: "치료 가능한 증상",
    conditions: [
      {
        title: "여드름",
        description: "염증성 여드름 치료"
      },
      {
        title: "모공",
        description: "확장된 모공 축소"
      },
      {
        title: "피지 분비",
        description: "과도한 피지 분비 조절"
      },
      {
        title: "흉터",
        description: "여드름 흉터 개선"
      },
      {
        title: "블랙헤드",
        description: "모공 속 블랙헤드 제거"
      }
    ]
  };

  // 스페셜 피쳐 예제 데이터
  const specialFeatureData = {
    title: "써마지 FLX란?",
    subtitle: "4세대 써마지의 특별한 기능",
    content: "써마지 시술 중 가장 최근에 개발된 시술법으로, 써마지 시술법은 피부밑에 순간적으로 강한 고주파 에너지를 전달하여 피부를 지탱하고 있는 콜라겐 기둥의 분해 및 새로운 재생을 유도하는 방법입니다. 기존 3세대 CPT에 비해 팁의 면적을 넓혀 더욱 편안해진 에너지 전달과 진동으로 시술시간을 25% 단축시킨 모델이 바로 4세대 '써마지 FLX' 입니다.",
    imagePath: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdJ7PGZ1y_z_go6je7JA5rFD2yA4z0YiV04lXi5eazhkRtzUvY8ky0MPbTjFQFKdRrMPdYq-kvcSjucC1m7_taURUuDuwRAOuHxB47sXNrsxaRlSj-XDufmXXpi7PofKJY3GYZkpQ?key=CQz3hROyl6yXJM-AEPEu-NdB",
    imagePosition: "right"
  };

  // FAQ 예제 데이터
  const faqData = {
    title: "아그네스 Q&A",
    faqs: [
      {
        question: "시술은 몇 회 정도 받아야 하나요?",
        answer: "시술 간격은 1차 치료 후 1-2개월 정도 후 2차 치료를 하고 수 개월이 지나 간혹 여드름이 재발했을 경우 3차 치료를 받는 것이 좋습니다."
      },
      {
        question: "시술 시 통증은 어느정도 인가요?",
        answer: "통증에 대한 개인차가 있을 수 있으나, 일반적으로 중간 정도의 통증이 있습니다. 필요시 마취크림을 사용할 수 있습니다."
      }
    ]
  };

  // 키 포인트 예제 데이터
  const keyPointsData = {
    title: "스킨 보톡스의 장점",
    points: [
      { content: "얼굴 전체의 피부 진피층에 광범위하게 주입" },
      { content: "피부탄력, 잔주름 개선, 리프팅 효과" },
      { content: "얼굴 전체 탄력 증대" },
      { content: "매끈한 피부결 개선" }
    ],
    bulletStyle: "check"
  };

  // 추천 예제 데이터
  const recommendationsData = {
    title: "이런 분들에게 추천합니다",
    recommendations: [
      { number: 1, content: "이마, 눈가, 미간에 생긴 잔주름이 고민이신 분" },
      { number: 2, content: "탄력이 떨어지고, 처지는 피부가 고민이신 분" },
      { number: 3, content: "넓은 모공과 거친 피부결을 개선하고 싶으신 분" },
      { number: 4, content: "사각턱과 늘어지고 처진피부가 고민이신 분" },
      { number: 5, content: "칙칙하고 거뭇한 피부톤과 다크써클이 고민이신 분" }
    ]
  };

  // 피쳐 그리드 예제 데이터
  const featureGridData = {
    title: "탄력있는 피부 솔루션",
    features: [
      { title: "이마/미간", description: "주름개선" },
      { title: "눈가/입가", description: "주름개선" },
      { title: "사각턱", description: "근육퇴축" },
      { title: "승모근", description: "목주름 개선" }
    ],
    columns: 2
  };

  return (
    <div className="min-h-screen bg-background mt-32">
      <h1 className="sr-only">디바이스 컴포넌트 예제 페이지</h1>

      {/* 히어로 섹션 */}
      <section className="py-6 bg-white border-b">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">1. 히어로 섹션 (DeviceHero)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스 상단에 표시되는 주요 정보와 이미지</p>
        </div>
      </section>
      <DeviceHero 
        title={heroData.title}
        subTitle={heroData.subTitle}
        description={heroData.description}
        imagePath={heroData.imagePath}
      />

      {/* 어바웃 섹션 */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">2. 소개 섹션 (DeviceAbout)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스에 대한 상세 설명</p>
        </div>
      </section>
      <DeviceAbout
        title={aboutData.title}
        subTitle={aboutData.subTitle}
        content={aboutData.content}
      />

      {/* 프로세스 스텝 */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">3. 프로세스 단계 (DeviceProcessSteps)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스의 작동 원리나 단계별 과정</p>
        </div>
      </section>
      <DeviceProcessSteps
        title={processStepsData.title}
        steps={processStepsData.steps}
      />

      {/* 타겟 컨디션 */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">4. 치료 가능 증상 (DeviceTargetConditions)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스로 치료 가능한 증상이나 적응증</p>
        </div>
      </section>
      <DeviceTargetConditions
        title={targetConditionsData.title}
        conditions={targetConditionsData.conditions}
      />

      {/* 스페셜 피쳐 */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">5. 특별 기능 (DeviceSpecialFeature)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스의 특별한 기능이나 특징</p>
        </div>
      </section>
      <DeviceSpecialFeature
        title={specialFeatureData.title}
        subtitle={specialFeatureData.subtitle}
        content={specialFeatureData.content}
        imagePath={specialFeatureData.imagePath}
        imagePosition={specialFeatureData.imagePosition as 'left' | 'right'}
      />

      {/* 키 포인트 */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">6. 주요 포인트 (DeviceKeyPoints)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스의 주요 장점이나 특징</p>
        </div>
      </section>
      <DeviceKeyPoints
        title={keyPointsData.title}
        points={keyPointsData.points}
        bgColor="bg-secondary"
        bulletStyle={keyPointsData.bulletStyle as 'bullet' | 'number' | 'check' | 'none'}
      />

      {/* 피쳐 그리드 */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">8. 기능 그리드 (DeviceFeatureGrid)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스의 기능이나 솔루션을 그리드로 표시</p>
        </div>
      </section>
      <DeviceFeatureGrid
        title={featureGridData.title}
        features={featureGridData.features}
        columns={featureGridData.columns as 2 | 3 | 4}
      />

      {/* FAQ */}
      <section className="py-6 bg-white border-b border-t">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">9. 자주 묻는 질문 (DeviceFAQ)</h2>
          <p className="text-center text-gray-600 mb-4">디바이스에 관한 자주 묻는 질문과 답변</p>
        </div>
      </section>
      <DeviceFAQ
        title={faqData.title}
        faqs={faqData.faqs}
      />

      {/* 컴포넌트 조합 예시 */}
      <section className="py-12 bg-white border-t">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">컴포넌트 조합 예시</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            실제 페이지에서는 위의 컴포넌트들을 필요에 따라 조합하여 사용할 수 있습니다. 
            각 기기의 특성에 맞게 적절한 컴포넌트를 선택하고 데이터를 전달하여 구성하면 됩니다.
          </p>
        </div>
      </section>
    </div>
  );
}
