import { Program } from "@/types/program";

export const eyeUltheraData: Program = {
  id: "eye-ulthera",
  title: "아이울쎼라",
  subtitle: "수술없이 탄력있는 눈가 만들기",
  heroImage: "/images/programs/eye-ulthera/hero.png",
  description: [
    "아이울쎼라(Eye Ulthera)는 수술없이 고강도 초음파를 이용하여, 진피층부터 피부 노화의 원인이 되는 SMAS 층까지 다양한 깊이의 팁을 활용해 맞춤 타겟팅을 하며 수술없이 탄력있는 눈가를 만들어 어려보이는 얼굴을 만들어줍니다."
  ],
  sections: [
    {
      type: "about",
      title: "울쎄라의 원리",
      subtitle: "Eye Ulthera",
      content: "함께 장착된 영상 장치로 피부 타깃층을 볼 수 있습니다. 피부로부터 3-4.5mm 깊이로 초점을 맞추어 쏘게 되면 Connective Tissue라고 불리는 결합조직(SMAS+Dermis+Facia)에 하이프 나이프가 맞게 되며 이 부위에 일련의 열 응고 부위가 만들어집니다. \n만들어진 열 응고 부위에서는 열 반응으로 인해 즉각적인 타이트닝이 일어남과 동시에 상처 치유 과정이 시작됩니다. 상처 치유 과정에서는 사이토킨이라는 물질이 나오게 되는데 이 물질은 결합조직 형성세포(Fibro Blast)를 자격하여 콜라겐을 합성하고 새로운 콜라겐을 만들어냅니다. \n이러한 콜라겐 재생 과정은 주름, 흉터, 리프팅 등의 Skin Rejuvenetion에서 중요한 과정입니다.",
    },
    {
      type: "featureGrid",
      title: "아이울쎄라 3가지 효과",
      features: [
        { 
          title: "01 비수술 눈 밑 지방제거", 
          description: "",
          icon: "/images/programs/eye-ulthera/effect-1.png"
        },
        { 
          title: "02 눈썹 리프팅 효과", 
          description: "",
          icon: "/images/programs/eye-ulthera/effect-2.png"
        },
        { 
          title: "03 눈가 주름 개선", 
          description: "",
          icon: "/images/programs/eye-ulthera/effect-3.png"
        }
      ]
    },
    {
      type: "featureGrid",
      title: "울쎄라의 작용 원리",
      features: [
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
      title: "이런 분들에게 추천합니다.",
      precautions: [
        { content: "눈가에 주름이 많아 고민이신 분들" },
        { content: "눈밑 지방이 많아 다크써클이 심하신 분들" },
        { content: "눈꺼풀이 얇아 잔주름이 있어서 고민이신 분들" },
        { content: "눈꺼풀에 힘이 없어서 쳐지신 분들" },
        { content: "수술 없이 간편하게 어려보이고 싶으신 분들" },
        { content: "탄력없는 눈가가 고민이신 분들" }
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
