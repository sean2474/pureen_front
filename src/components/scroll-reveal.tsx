"use client";

import { ScrollObserverManager } from "@/utils/scroll-observer";
import React, { useRef, useEffect, PropsWithChildren, useState } from "react";

type Side = "left" | "right" | "top" | "bottom";

interface ScrollRevealProps {
  side?: Side; // 기본값: "bottom"
  className?: string;
  delay?: string;
  revealHeight?: string;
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
  revealHeight = "-10%",
  children,
}: PropsWithChildren<ScrollRevealProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Observer 옵션 설정
    const observerOptions = {
      root: null,
      rootMargin: `0px 0px ${revealHeight} 0px`,
      threshold: 0,
    };

    // 콜백 함수: 요소가 화면에 나타날 때 실행됨
    const handleIntersection = () => {
      setIsRevealed(true);
    };

    // 싱글톤 Observer 매니저를 통해 요소 관찰 시작
    const observerManager = ScrollObserverManager.getInstance();
    observerManager.observe(element, handleIntersection, observerOptions);

    // 컴포넌트 언마운트 시 관찰 중단
    return () => {
      if (element) {
        observerManager.unobserve(element);
      }
    };
  }, [revealHeight]);

  // 등장 방향에 따른 초기 트랜스폼 상태 설정
  let initialTransform = "translate-y-16 opacity-0";
  if (side === "left") {
    initialTransform = "-translate-x-12 opacity-0";
  } else if (side === "right") {
    initialTransform = "translate-x-12 opacity-0";
  } else if (side === "top") {
    initialTransform = "-translate-y-16 opacity-0";
  }

  return (
    <div
      ref={ref}
      className={`scroll-reveal transition-all duration-[1300ms] delay-100 ease-[cubic-bezier(.14,.46,0,1.34)] ${isRevealed ? "scroll-reveal-show" : `${initialTransform} overflow-hidden`} ${className}`}
      style={{
        transitionDelay: delay,
      }}
    >
      {children}
    </div>
  );
}
