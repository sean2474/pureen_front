import { Program } from "@/types/program";

export const picoWayData: Program = {
  id: "pico-way",
  title: "피코웨이 PicoWay",
  subtitle: "미국 FDA 승인 차세대 레이저 문신 제거 솔루션",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXcfaJhBdakTCTmK7HAVvdvbynakDJqcwR5G72g0cKBEqJplFUxvS3uCO9nwSajBCnz7Ly0gY0TrPVvvQkFZkstWeeDp8OTThRZJeKHxRukIHeVnn4uh4CTfecepcOIpFTMVpOuYxA?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "기존의 문신제거 시술을 대체할 차세대 레이저 시술로, 시술 시 표적이 되는 문신 잉크에 피코초, 즉 천억분의 일초 단위로 측정되는 매우 빠른 극초단 펄스로 잉크분해 에너지를 전달하는 레이저 시술 장비입니다."
  ],
  sections: [
    {
      type: "keyPoints",
      title: "피코웨이의 차별성",
      points: [
        { title: "시술 횟수 감소", content: "다양한 종류의 문신에 대해 FDA 승인을 얻은 PICOWAY는 적은 횟수로도 좋은 결과를 제공합니다." },
        { title: "빠른 시술 결과", content: "고출력 에너지를 집중적으로 매우 빠르게 전달하는 PICOWAY는 아주 작은 잉크 입자까지 잘게 쪼개어 몸에서 문신 잉크가 쉽게 제거되도록 합니다." },
        { title: "시술 위험 최소화", content: "PICOWAY의 극초단 펄스는 표적 잉크 입자로의 에너지 전달을 최적화하여 잉크는 효과적으로 처리하면서도 피부에 전달되는 열의 양은 최소화합니다." },
        { title: "불편함 최소화", content: "PICOWAY의 레이저 펄스는 매우 빠르기 때문에 시술 중 불편함이 감소합니다." }
      ]
    },
    {
      type: "featureGrid",
      title: "문신제거 시술 방식",
      features: [
        {
          title: "STEP. 1",
          description: "시술 전 문신 잉크를 확인 후 시술 부위에 연고 마취 크림을 도포 후 약 20~30분 대기합니다.",
          icon: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXcwZKcon_AVS4gI6N592h-sQ2WlrS4VYTMb8d0H49YmoIjuHdrDqy7z7EuacfFuuLAmx2_ipEOP_1y7pru5Rcdv95-e-IBTi4USJq2JgXHPLqDFViKQO9od6RsSGPZ-AJepCykP8Q?key=CQz3hROyl6yXJM-AEPEu-NdB"
        },
        {
          title: "STEP. 2",
          description: "핸드피스가 매우 정밀·고에너지 레이저를 짧은 펄스로 표적 잉크 입자에 전달하여 강한 충격을 가합니다.",
          icon: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXeFz3HeEZbVAIjCbs4uRa6sK4XM_Or_uGdH2EQWJV_BcHwpsvgQS140zlH3HBcA28eiSVOcIt5MVxYKM3hnTEfXD3dZ3IFy6w8tGWLH2lz440Xy1-FYQr-xxmLH-rxjM8G-MZE9Qg?key=CQz3hROyl6yXJM-AEPEu-NdB"
        },
        {
          title: "STEP. 3",
          description: "펄스 에너지가 문신 잉크를 아주 작은 입자로 잘게 쪼게어 문신이 점차 얻어지며 몸에서 서서히 제거됩니다.",
          icon: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXc4y0DJ5PkLQYgSHcFedSK_aYuGMX9hvBMyGwQHAZtGLlbYHhsW-toOKd0AqUN8nxLoyYsMxqqgBmBI1zX7tr7udb9JmiEhIscONDtEE1osWXHZdLi9rqDy81ACxvArsardWzc6zA?key=CQz3hROyl6yXJM-AEPEu-NdB"
        }
      ]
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
