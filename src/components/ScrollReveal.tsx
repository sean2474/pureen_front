"use client";

import React, { useRef, useEffect, PropsWithChildren, useState } from "react";

type Side = "left" | "right" | "top" | "bottom";

interface ScrollRevealProps {
  side?: Side; // 기본값: "bottom"
  className?: string;
  delay?: string;
  revealHeight?: string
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

    // IntersectionObserver 옵션: rootMargin을 이용해 "중앙 근처"에서 isIntersecting이 true가 되도록 조정
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: `0px 0px ${revealHeight} 0px`,
        threshold: 0, // 요소가 1px이라도 뷰포트에 들어오면 isIntersecting = true
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [revealHeight]);

  // side(방향)에 따른 초기 transform 설정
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
      className={`scroll-reveal transition-all duration-[1300ms] delay-100 ease-[cubic-bezier(.14,.46,0,1.34)] ${isRevealed ? "scroll-reveal-show" : `${initialTransform} overflow-hidden`} ${className}`}
      style={{
        transitionDelay: delay,
      }}
    >
      {children}
    </div>
  );
}
