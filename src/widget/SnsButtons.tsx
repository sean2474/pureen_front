"use client"

import Link from "next/link"
import Image from "next/image"
import { DotToX } from "@/components/DotToX"
import { useState } from "react"

const snsLinks = [
  {
    name: "KakaoTalk",
    icon: "/sns_logo/kakao_talk.png",
    url: "http://pf.kakao.com/_fhxhWu",
  },
  {
    name: "Naver",
    icon: "/sns_logo/naver_reserve.png",
    url: "https://m.booking.naver.com/booking/13/bizes/487902",
  },
  {
    name: "Map",
    icon: "/sns_logo/naver_map.png",
    url: "https://map.naver.com/p/entry/place/11887253",
  },
  {
    name: "Youtube",
    icon: "/sns_logo/youtube.png",
    url: "https://www.youtube.com/@doctor_pureen",
  },
  {
    name: "Instagram",
    icon: "/sns_logo/instagram.png",
    url: "https://www.instagram.com/pureenskin/",
  },
  {
    name: "Blog",
    icon: "/sns_logo/youtube.png", // 예시로 중복 아이콘
    url: "https://blog.naver.com/pureen_skin",
  },
]

export function SnsButtons() {
  const [open, setOpen] = useState(true)

  const onClick = () => {
    setOpen(!open)
  }

  return (
    <div
      className="fixed bottom-10 right-5 z-40">
      {/* 
        아이콘들과 버튼을 하나의 relative 컨테이너에 담아서
        아이콘들을 absolute로 배치하고 bottom 값 애니메이션 
      */}
      <div className="relative w-10 h-10">
        {snsLinks.map((sns, idx) => (
          <Link
            key={idx}
            href={sns.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              absolute right-0
              w-10 h-10 
              flex items-center justify-center
              rounded-full shadow-md bg-white
              transition-all duration-300
              hover:scale-150
              ${open ? "opacity-100 scale-100" : "opacity-0 scale-50"}
            `}
            style={{
              // open이면 각 아이콘이 버튼 위로 순서대로 펼쳐지도록
              // (idx+1)에 따라 위로 배치. 예: 1번째 아이콘 60px 위, 2번째 120px 위, ...
              bottom: open ? `${(idx + 1) * 60}px` : "0px",
            }}
          >
            <Image
              src={sns.icon}
              alt={sns.name}
              width={28}   // 아이콘 크기
              height={28}
            />
          </Link>
        ))}
        
        {/* DotToX 버튼 (맨 아래 고정) */}
        <button
          type="button"
          onClick={onClick}
          className={`
            absolute right-0 bottom-0
            w-10 h-10
            flex items-center justify-center
            rounded-full shadow-md bg-white
          `}
        >
          <DotToX size={0.8} open={open} onClick={onClick} />
        </button>
      </div>
    </div>
  )
}
