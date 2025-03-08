
interface DoctorProfile {
  name: string;
  subTitle?: string;
  linkLabel?: string;
  sections: {
    title: string;
    items: string[];
  }[];
}

// 예: 위 인터페이스를 기반으로, 네 분 원장님의 정보를 배열에 담기
export const doctorProfiles: DoctorProfile[] = [
  {
    name: "강민정 원장",
    subTitle: "퓨린피부과 전문의",
    sections: [
      {
        title: "학회활동",
        items: [
          "대한피부과 의사회 정회원",
          "대한 피부과학회 정회원",
          "대한 여드름학회 회원",
          "대한 레이저피부모발학회 회원",
          "대한 피부미용외과학회 회원",
          "대한 항노화학회 회원",
          "대한 모발학회 회원",
          "대한 화장품의학회 회원",
          "피부과전문의",
        ],
      },
      {
        title: "학회활동",
        items: [
          "이화여자대학교 의과대학 졸업",
          "이화여자대학교 피부과 전문의",
          "이화여자대학교 의과대학 의학과 석/박사 취득",
          "전) 여의도 차앤박피부과 원장",
          "전) 양재 차앤박피부과 원장",
          "전) 목동 차앤박피부과 원장",
        ],
      },
    ],
  },
  {
    name: "김연진 대표원장",
    subTitle: "퓨린피부과 전문의",
    sections: [
      {
        title: "방송출연",
        items: [
          "SBS 모닝와이드, 좋은아침",
          "KBS 생로병사의 비밀, 아침마당, 굿모닝 대한민국",
          "MBC 기분좋은날, 생방송 오늘아침",
          "MBN 천기누설, 엄지의 제왕 JTBC 닥터의승부",
          "YTN 엄지의제왕, ChA 나는 몸신이다",
        ],
      },
      {
        title: "학력 및 경력",
        items: [
          "이화여자대학교 의과대학 졸업",
          "이화여자대학교 의과대학 대학원 졸업",
          "이화의료원 피부과 전문의, 박사학위 취득",
          "이화여자 대학교 의료원 피부과 외래교수",
        ],
      },
      {
        title: "도서 및 활동",
        items: [
          "피부미인 도서 저자 2008",
          "연예보다 패션보다 피부가 먼저다 저자 2015",
          "피부과 의사가 알려주는 반영구 메이크업 저자 2018",
          "피부과의사회 간행위원회 간사 역임",
          "봉사단체 피부사랑 나눔회 회원",
          "대한의학 레이저학회 이사",
          "서초구 의사회 공보이사",
        ],
      },
    ],
  },
  {
    name: "김희진 원장",
    subTitle: "퓨린피부과 2호점",
    linkLabel: "2호점 바로가기",
    sections: [
      {
        title: "학력 및 경력",
        items: [
          "뉴욕 마운트 사이나이 병원",
          "New York Mt Sinai Medical Center 인턴수료",
          "뉴욕 마운트 사이나이 병원",
          "New York Mt Sinai Medical Center 레지던트 수료",
          "뉴욕 코넬대 병원",
          "Weill Cornell Medical Center 전임의",
          "뉴욕대 학병원",
          "VYU Medical center 전임의",
          "토마스 제퍼슨 대학 (Thomas Jefferson University clinical instructor)",
        ],
      },
      {
        title: "학회 활동",
        items: [
          "American Society for Laser Medicine and Surgery",
          "American Academy of Aesthetic Medicine",
          "Obesity Medicine Association",
          "American Academy of Anti-Aging Medicine",
          "한국/미국의사면허 복수 소지자",
        ],
      },
    ],
  },
  {
    name: "이유나 원장",
    subTitle: "퓨린피부과 전문의",
    sections: [
      {
        title: "학력 및 경력",
        items: [
          "이화여자대학교 졸업",
          "건국대학교 의학전문대학원 졸업",
          "건국대학교병원 피부과 전문의",
          "건국대학교병원 피부과 외래부교수",
          "전) 창피부과 원장",
        ],
      },
      {
        title: "학회활동",
        items: [
          "대한 피부과의사회 정회원",
          "대한 피부과학회 정회원",
          "대한 레이저피부모발학회 회원",
          "대한 피부항노화학회 회원",
          "대한 피부미용외과학회 회원",
          "대한 여드름학회 회원",
          "대한 모발학회 회원",
          "대한 화장품의학회 회원",
        ],
      },
    ],
  },
];
