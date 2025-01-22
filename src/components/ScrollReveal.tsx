"use client";

import React, { useRef, useEffect, PropsWithChildren } from "react";

type Side = "left" | "right" | "top" | "bottom";

interface ScrollRevealProps {
  side?: Side; // 기본값: "bottom"
  className?: string
  delay?: string
}

/**
 * 스크롤로 화면에 들어올 때 한 번만 나타나는 컴포넌트
 * @param side 등장 방향 (left, right, top, bottom)
 * @param className
 * @param delay 단위: milliseconds
 * @param children 자식 요소
 */
export default function ScrollReveal({
  side = "bottom",
  className,
  delay = "0ms",
  children,
}: PropsWithChildren<ScrollRevealProps>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // IntersectionObserver로 화면 진입 감지
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // 뷰포트에 들어오면 애니메이션 클래스 추가
          element.classList.add("scroll-reveal-show");
          // 한 번 나타난 뒤에는 옵저버 해제(원한다면)
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1, // 10% 정도 보이면 실행
      }
    );

    observer.observe(element);

    // cleanup
    return () => observer.disconnect();
  }, []);

  // side(방향)에 따른 초기 transform 설정
  // (Tailwind 클래스 + 커스텀 CSS 혼합 사용)
  let initialTransform = "";
  switch (side) {
    case "left":
      initialTransform = "-translate-x-10 opacity-0";
      break;
    case "right":
      initialTransform = "translate-x-10 opacity-0";
      break;
    case "top":
      initialTransform = "-translate-y-10 opacity-0";
      break;
    case "bottom":
    default:
      initialTransform = "translate-y-10 opacity-0";
      break;
  }

  return (
    <div
      ref={ref}
      // 초기 상태: transform + opacity로 숨겨놓기
      // 나타날 때 .scroll-reveal-show를 추가하여 transform, opacity가 0으로 변화
      className={`scroll-reveal transition-all duration-1000 delay-100 ease-out ${initialTransform} ${className}`}
      style={{
        transitionDelay: delay,
      }}
    >
      {children}
    </div>
  );
}
