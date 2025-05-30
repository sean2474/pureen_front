import { Program } from "@/types/program";

export const ultheraData: Program = {
  id: "ulthera",
  title: "울쎄라 Ulthera",
  subtitle: "절개없는 초음파 이미징 장치로 안전하게 시술하는 안면 성형술 시스템",
  heroImage: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdJ7PGZ1y_z_go6je7JA5rFD2yA4z0YiV04lXi5eazhkRtzUvY8ky0MPbTjFQFKdRrMPdYq-kvcSjucC1m7_taURUuDuwRAOuHxB47sXNrsxaRlSj-XDufmXXpi7PofKJY3GYZkpQ?key=CQz3hROyl6yXJM-AEPEu-NdB",
  description: [
    "울쎄라는 하이프 나이프(HIFU-Knife) 즉, 고강도 집적 초음파를 이용한 최초의 성형 장비로 칼을 대지 않고 안면 거상술을 하는 장비입니다.",
    "절개하지 않아도 장착된 초음파 이미징 장치로 시술 부위를 보면서 시술할 수 있는 안전한 시스템입니다."
  ],
  sections: [
    {
      type: "about",
      title: "울쎄라의 원리",
      subtitle: "Ulthera",
      content: "함께 장착된 영상 장치로 피부 타깃층을 볼 수 있습니다. 피부로부터 3-4.5mm 깊이로 초점을 맞추어 쏘게 되면 Connective Tissue라고 불리는 결합조직(SMAS+Dermis+Facia)에 하이프 나이프가 맞게 되며 이 부위에 일련의 열 응고 부위가 만들어집니다. \n만들어진 열 응고 부위에서는 열 반응으로 인해 즉각적인 타이트닝이 일어남과 동시에 상처 치유 과정이 시작됩니다. 상처 치유 과정에서는 사이토킨이라는 물질이 나오게 되는데 이 물질은 결합조직 형성세포(Fibro Blast)를 자격하여 콜라겐을 합성하고 새로운 콜라겐을 만들어냅니다. \n이러한 콜라겐 재생 과정은 주름, 흉터, 리프팅 등의 Skin Rejuvenetion에서 중요한 과정입니다.",
    },
    {
      type: "recommendations",
      title: "이런 분들에게 추천합니다.",
      recommendations: [
        { number: 1, content: "절개하는 수술 없이 리프팅을 원하시는 분" },
        { number: 2, content: "턱선의 경계가 처지고 무너지신 분" },
        { number: 3, content: "피부탄력과 주름이 고민이신 분" },
        { number: 4, content: "즉각적인 효과와 빠른 일상생활을 원하시는 분" }
      ]
    },
    {
      type: "effects",
      title: "울쎄라의 작용 원리",
      effects: [
        {
          title: "STEP. 1",
          description: "피부조직의 변화는 시간이 지나면서 주름과 피부 쳐짐을 일으킵니다.",
          icon: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfKKIvOwIl-N-UkD6V7__DCJA8v0Sy68hSaidj5zrlcY_hHZZDlUSr0MtTs9jlAbAkjmp7pZhVuPs4fiw8fyATH4oqPvZ3csFCMhFWICjXoFBIiNicmdu7IrREQKAllfXpX33ZT7w?key=CQz3hROyl6yXJM-AEPEu-NdB"
        },
        {
          title: "STEP. 2",
          description: "수술이 아닌 초음파 에너지 전달 시술로 콜라겐 재생을 촉진시킵니다.",
          icon: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXcl6bgq-YmMhzmUsq7vMKFBCMl2rWElBfxFj-EPKtllrS7-EyHWXF9SStpzAN7AMGnza99Ze5PJ3Mhb1eAgHH22mRW5Mt2JDHEj6aYodmRhxeG4fsunN56_pzmnUzYz9eztDnBC6g?key=CQz3hROyl6yXJM-AEPEu-NdB"
        },
        {
          title: "STEP. 3",
          description: "결과는 점차적으로 나타나며, 시술 후 수개월 동안 지속됩니다.",
          icon: "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdlX89HZq7TE2sIY4peUNcRgVrXujlUPuiqJlNOCEILkK6YKXl1VXyGNRqywqvoV55X8LNuffqCtyTAmMC5rIaJ1F7_hHDZ0TK808vmxZ0fyFu2u2atRs3_XzAt3Tdp94UFNrfR?key=CQz3hROyl6yXJM-AEPEu-NdB"
        }
      ]
    },
    {
      type: "precautions",
      title: "시술 후 주의사항",
      precautions: [
        { content: "시술 후 1주일정도는 멍과 붓기가 있을 수 있지만 시간이 지나면 자연스럽게 사라집니다." },
        { content: "시술 후 시술 부위를 문지르거나 자극을 주는 행동은 삼가주세요." },
        { content: "시술 후 1주일 정도는 사우나, 과격한 운동, 얼굴 마사지, 한증막 등은 피해주세요." },
        { content: "시술 후 1주일 정도는 음주나 흡연을 자제해주세요." }
      ]
    }
  ]
};
