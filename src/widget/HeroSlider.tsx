"use client";

import React, {
  useState,
  useEffect,
  useRef,
  PointerEvent,
  JSX,
} from "react";
import { useMediaQuery } from "react-responsive";
import { useTranslations } from "next-intl"; // 추가
// 자동 슬라이드 전환 간격(3초)
const SLIDE_INTERVAL = 3000;

// 배경 이미지 경로만 담은 배열 (i18n 대상 아님)
const backgroundImages: string[] = [
  "/hero/hero-1",
  "/hero/hero-2",
  "/hero/hero-3",
  "/hero/hero-4",
];

export default function HeroSlider() {
  const t = useTranslations("heroSlider"); // heroSlider namespace 사용

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isTablet, setIsTablet] = useState(true);

  const isTabletChecker = useMediaQuery({ query: "(min-width: 768px)" });

  const pointerStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setIsTablet(isTabletChecker);
  }, [isTabletChecker]);

  // 자동 슬라이드
  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  // 터치/마우스 시작 X좌표 저장
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
    setIsAutoPlay(false);
  };

  // 터치/마우스 끝
  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const distance = pointerStartXRef.current - e.clientX;
    if (distance > 50) {
      setCurrentIndex((prev) => (prev + 1) % backgroundImages.length);
    } else if (distance < -50) {
      setCurrentIndex((prev) =>
        prev === 0 ? backgroundImages.length - 1 : prev - 1
      );
    }
    pointerStartXRef.current = null;
  };

  // (1) 오버레이(텍스트 등) 배열 - 한국어 부분 t(...) 사용
  const overlays: JSX.Element[] = [
    // Overlay #1
    (
      <div key={0} className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white md:text-font flex flex-col justify-center h-full select-none w-5/6 md:w-1/2 lg:w-5/12 lg:pr-28 md:bg-secondary/80 md:pl-10 lg:pl-32">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          {t("overlay1Title")}
        </h2>
        <p className="md:text-xl">
          {t("overlay1Desc")}
        </p>
      </div>
    ),
    // Overlay #2
    (
      <div key={1} className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white flex flex-col justify-center h-full select-none md:pl-32 lg:pl-60 md:w-1/2">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          {t("overlay2Title")}
        </h2>
        <p className="md:text-xl">
          {t("overlay2Desc")}
        </p>
      </div>
    ),
    // Overlay #3
    (
      <div key={2} className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white flex flex-col justify-center h-full select-none md:pl-32 lg:pl-60 md:w-1/2">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          {t("overlay3Title")}
        </h2>
        <p className="md:text-xl">
          {t("overlay3Desc")}
        </p>
      </div>
    ),
    // Overlay #4
    (
      <div key={3} className="relative -bottom-8 md:bottom-0 z-10 p-8 text-white flex flex-col justify-center h-full select-none md:pl-32 lg:pl-60 md:w-1/2">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          {t("overlay4Title")}
        </h2>
        <p className="md:text-xl">
          {t("overlay4Desc")}
        </p>
      </div>
    ),
  ];

  return (
    <div
      className="relative w-full h-[100svh]"
      style={{ touchAction: "pan-y" }}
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
              transition-opacity duration-700 bg-cover bg-no-repeat bg-center lg:bg-right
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
          <div
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className="w-10 h-10 flex items-center justify-center cursor-pointer"
          >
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
