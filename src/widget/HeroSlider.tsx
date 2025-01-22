"use client";

import React, {
  useState,
  useEffect,
  useRef,
  PointerEvent,
  JSX,
} from "react";
import { useMediaQuery } from "react-responsive";

// 자동 슬라이드 전환 간격(3초)
const SLIDE_INTERVAL = 3000;

// (1) 배경 이미지 경로만 담은 배열
const backgroundImages: string[] = [
  "/hero/hero-1",
  "/hero/hero-2",
  "/hero/hero-3",
  "/hero/hero-4",
];

// (2) 배경 위에 올릴 오버레이(텍스트 등)를 JSX.Element로 담은 배열
const overlays: JSX.Element[] = [
  (
    <div className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white md:text-font flex flex-col justify-center h-full select-none w-5/6 md:w-7/12 lg:pr-28 md:bg-secondary/80 md:pl-32 lg:pl-60">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 min-w-96">PURE SKIN GREEN DERMATOLOGY</h2>
      <p className="md:text-xl min-w-96">퓨린피부과는 시작부터 지금까지 안전, 좋은제품, 청결을 가장 중요시하며 편리함이나 비용과 타협하지않고 늘 최고의 것을 추구합니다.</p>
    </div>
  ),
  (
    <div className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white flex flex-col justify-center h-full select-none md:pl-32 lg:pl-60 md:w-1/2">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 min-w-96">퓨린만의 CLEAN SYSTEM</h2>
      <p className="md:text-xl min-w-96">두 퓨린은 치료 시 마다 사용되는 기구를 멸균소독하고 1인1기구 사용을 원칙으로 위생관리에 철저한 CLEAN SYSTEM을 적용하고 있습니다.</p>
    </div>
  ),
  (
    <div className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white flex flex-col justify-center h-full select-none md:pl-32 lg:pl-60 md:w-1/2">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 min-w-96">위생적인 치료환경</h2>
      <p className="md:text-xl min-w-96">퓨린피부과는 모든 시설에 청결과 위생을 가장 중요시 합니다.</p>
    </div>
  ),
  (
    <div className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white flex flex-col justify-center h-full select-none md:pl-32 lg:pl-60 md:w-1/2">
      <h2 className="text-2xl md:text-4xl font-bold mb-4 min-w-96">풍부한 경험의 의료진</h2>
      <p className="md:text-xl max-w-96 min-w-96">퓨린피부과의 의료진은 고객만족을 위해 항상 끊임없이 연구하고 노력합니다.</p>
    </div>
  ),
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  // 자동재생 on/off
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [isTablet, setIsTablet] = useState(true);

  const isTabletChecker = useMediaQuery({query : "(min-width: 768px)", })

  // 터치/마우스 시작 X좌표
  const pointerStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setIsTablet(isTabletChecker)
  }, [isTabletChecker])
  // --- (1) 자동 슬라이드 ---
  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [isAutoPlay]);

  // --- (2) PointerDown(터치 시작 or 마우스 다운) ---
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
    // 스와이프 중 자동재생 멈춤
    setIsAutoPlay(false);
  };

  // --- (3) PointerUp(터치 끝 or 마우스 업) ---
  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    // 시작점이 없다면 무시
    if (pointerStartXRef.current === null) return;

    const distance = pointerStartXRef.current - e.clientX;

    // 일정 거리 이상이면 다음/이전 슬라이드
    if (distance > 50) {
      // 왼쪽→오른쪽 드래그 → 다음 슬라이드
      setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
    } else if (distance < -50) {
      // 오른쪽→왼쪽 드래그 → 이전 슬라이드
      setCurrentIndex((prev) =>
        prev === 0 ? backgroundImages.length - 1 : prev - 1
      );
    }

    // 이벤트 종료 후 초기화
    pointerStartXRef.current = null;
    // setIsAutoPlay(true);
  };

  return (
    <div
      className="relative w-full h-svh" // overflow-hidden 제거
      style={{ touchAction: "pan-y" }} // 세로 스크롤 허용
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* 슬라이드 목록 */}
      {backgroundImages.map((bgUrl, index) => {
        const isActive = index === currentIndex;
        
        const imageSrc = isTablet ? `${bgUrl}.jpg` : `${bgUrl}-mb.jpg`;
        
        return (
          <div
            key={index}
            className={`
              absolute w-full h-full top-0 left-0 break-keep text-balance
              transition-opacity duration-700 bg-cover bg-no-repeat bg-right
              ${isActive ? "opacity-100 z-10" : "opacity-0 z-0"}
            `}
            style={{
              backgroundImage: `url(${imageSrc})`,
            }}
          >
            {/* 어두운 반투명 오버레이 */}
            <div className="absolute inset-0 bg-black bg-opacity-20" />
            {/* 슬라이드마다 다른 JSX 오버레이(텍스트 등) */}
            {overlays[index]}
          </div>
        );
      })}

      {/* 인디케이터 (현재 몇 번째인지 표시) */}
      <div className="absolute bottom-10 left-0 w-full flex justify-center items-center space-x-1 z-40">
        {backgroundImages.map((_, idx) => (
          <div key={idx} 
            onClick={() => setCurrentIndex(idx)} 
            className="w-10 h-10 flex items-center justify-center cursor-pointer">
            <span
              className={`
                block rounded-full
                ${
                  idx === currentIndex
                    ? "bg-font w-3 h-3"
                    : "bg-white w-1.5 h-1.5"
                }
              `}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
