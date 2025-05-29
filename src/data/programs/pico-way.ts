import { Program } from "@/types/program";

export const picoWayData: Program = {
  id: "pico-way",
  title: "피코웨이",
  subtitle: "미국 FDA 승인 차세대 레이저 문신 제거 솔루션",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfhQ2ZdtN1T8s6zo-TwHfUpFTW_-V9stzbLWJmupWm6jY3iRuwUxvYxKopz35SFt7PZG_RCNogxLTzmnya-ng_b0oZOUimp6OB1O--2kZ_hMpwa9oBoBNdOMKxuYXLf0CUWT_uk?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "기존의 문신제거 시술을 대체할 차세대 레이저 시술로, 시술 시 표적이 되는 문신 잉크에 피코초, 즉 천억분의 일초 단위로 측정되는 매우 빠른 극초단 펄스로 잉크분해 에너지를 전달하는 레이저 시술 장비입니다."
  ],
  sections: [
    {
      type: "about",
      title: "피코웨이란?",
      content: "피코웨이는 기존의 문신제거 시술을 대체할 차세대 레이저 시술입니다. 시술 시 표적이 되는 문신 잉크에 피코초, 즉 천억분의 일초 단위로 측정되는 매우 빠른 극초단 펄스로 잉크분해 에너지를 전달하는 레이저 시술 장비로, 보다 효과적이고 부작용이 적은 문신 제거를 가능하게 합니다.",
      image: "/images/programs/레블라이트-si/PICO5.png"
    },
    {
      type: "keyPoints",
      title: "피코웨이의 차별성",
      points: [
        { content: "**시술 횟수 감소**: 다양한 종류의 문신에 대해 FDA 승인을 얻은 PICOWAY는 적은 횟수로도 좋은 결과를 제공합니다." },
        { content: "**빠른 시술 결과**: 고출력 에너지를 집중적으로 매우 빠르게 전달하는 PICOWAY는 아주 작은 잉크 입자까지 잘게 쪼개어 몸에서 문신 잉크가 쉽게 제거되도록 합니다." },
        { content: "**시술 위험 최소화**: PICOWAY의 극초단 펄스는 표적 잉크 입자로의 에너지 전달을 최적화하여 잉크는 효과적으로 처리하면서도 피부에 전달되는 열의 양은 최소화합니다." },
        { content: "**불편함 최소화**: 빠른 시술 시간과 회복 기간으로 불편함을 최소화합니다." }
      ]
    },
    {
      type: "specialFeature",
      title: "첨단 기술의 혁신",
      subtitle: "피코초 단위의 정밀한 치료",
      content: "피코웨이는 최첨단 피코초 레이저 기술을 사용하여 이전의 나노초 레이저로는 불가능했던 정밀한 치료를 가능하게 합니다. 이 기술은 문신 잉크를 더 작은 입자로 파쇄하고, 주변 조직의 손상을 최소화하여 더 효율적으로 몸의 면역 체계가 잉크를 제거할 수 있게 도와줍니다.",
      imagePath: "/images/programs/레블라이트-si/PICO5.png"
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 해당 부위는 깨끗하게 유지하고 자극을 피해주세요." },
        { content: "시술 부위가 닿지 않게 주의하며 충분한 휴식을 취해주세요." },
        { content: "시술 후 2주간은 직사광선을 피하고 자외선 차단제를 꼼꼼히 바르세요." },
        { content: "의사가 처방한 약물이 있다면 지시에 따라 정확히 복용하세요." },
        { content: "시술 후 붓기, 발적, 가려움이 심하거나 오래 지속된다면 병원에 연락하세요." }
      ]
    }
  ]
};
