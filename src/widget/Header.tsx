"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Hamburger } from "@/components/Hamburger";
import { PlusMinusButton } from "@/components/PlusMinusButton";

// ------------------ 공통 메뉴 데이터 ------------------
// 1) 하위 항목 있는 섹션들 (모바일 아코디언 & 데스크톱 드롭다운)
const menuItems = [
  {
    title: "병원소개",
    items: [
      { name: "원장인사말", href: "/about/intro" },
      { name: "의료진안내", href: "/about/staff" },
      { name: "오시는길", href: "/about/map" },
      { name: "병원내부사진", href: "/about/gallery" },
    ],
  },
  {
    title: "피부",
    items: [
      { name: "레블라이트 Si", href: "/program?type=skin&sub=rebellite-si" },
      { name: "Gmax Pro", href: "/program?type=skin&sub=gmax" },
      { name: "피코웨이", href: "/program?type=skin&sub=picoway" },
      { name: "Gv", href: "/program?type=skin&sub=gv" },
      { name: "LDM", href: "/program?type=skin&sub=ldm" },
    ],
  },
  {
    title: "탄력",
    items: [
      { name: "써마지FLX", href: "/program?type=elastic&sub=thermage" },
      { name: "울쎄라", href: "/program?type=elastic&sub=ulthera" },
      { name: "아이울쎄라", href: "/program?type=elastic&sub=eye-ulthera" },
      { name: "인모드", href: "/program?type=elastic&sub=inmode" },
      { name: "포텐자", href: "/program?type=elastic&sub=potenza" },
      { name: "슈링크", href: "/program?type=elastic&sub=shurink" },
    ],
  },
  {
    title: "여드름",
    items: [
      { name: "클리어토닝", href: "/program?type=acne&sub=clear-toning" },
      { name: "Gv_Genesis", href: "/program?type=acne&sub=gvg" },
      { name: "아그네스", href: "/program?type=acne&sub=agnes" },
      { name: "Drt", href: "/program?type=acne&sub=drt" },
    ],
  },
  {
    title: "부스터",
    items: [
      { name: "스킨보톡스", href: "/program?type=booster&sub=skin-botox" },
      { name: "리쥬란힐러", href: "/program?type=booster&sub=rejuran" },
      { name: "아이리쥬란", href: "/program?type=booster&sub=eye-rejuran" },
      { name: "쥬베룩", href: "/program?type=booster&sub=juvelook" },
    ],
  },
];

// 2) 단일 링크 항목들
const singleItems = [
  { name: "진료시간표", href: "/schedule", target: "" },
  { name: "문의하기", href: "https://pf.kakao.com/_fhxhWu", target: "_blank" },
];

// ------------------ Header 컴포넌트 ------------------
export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 모바일 아코디언: 열려 있는 섹션 index
  const [prevOpenSection, setPrevOpenSection] = useState<number | null>(null);
  const [openSection, setOpenSection] = useState<number | null>(null);

  // 토글 아코디언 섹션
  const toggleSection = (index: number) => {
    setPrevOpenSection(openSection);
    if (openSection === index) setOpenSection(null);
    else setOpenSection(index);
  };

  // 스크롤 감지
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 모바일 메뉴 닫힐 때 아코디언 초기화
  useEffect(() => {
    if (!mobileMenuOpen) {
      setOpenSection(null);
      setPrevOpenSection(null);
    }
  }, [mobileMenuOpen]);

  // 모바일 메뉴 열릴 때 Body 스크롤 막기
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  // ------------------ 데스크톱 메뉴용 (드롭다운) ------------------
  // menuItems + singleItems를 합쳐서, "items"가 있으면 드롭다운, 없으면 단일 링크.
  const desktopMenu = [
    ...menuItems.map((m) => ({
      name: m.title,
      items: m.items, // 하위 메뉴
      href: null,
    })),
    ...singleItems.map((s) => ({
      name: s.name,
      items: null,
      href: s.href, // 하위 메뉴 없이 바로 이동
      target: s.target,
    })),
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[9999] px-2 md:px-12 transition-all duration-300 ease-in text-font backdrop-blur-md bg-white h-16
        ${!scrolled ? "lg:h-36" : ""}
        ${
          mobileMenuOpen
            ? "h-full bg-opacity-90"
            : "bg-opacity-50 delay-300 lg:delay-0"
        }
      `}
    >
      {/* ----------------- 상단 네비게이션 바 ----------------- */}
      <nav
        className={`flex w-full items-start mt-6 lg:h-full lg:mt-0 lg:items-center`}
        aria-label="Global"
      >
        {/* 로고 */}
        <div className="flex items-center gap-x-40 w-full">
          <Link
            className={`
              absolute top-6 lg:relative lg:top-0 transition-all duration-500 ease-out
              flex cursor-pointer -mt-2 z-50
              ${
                mobileMenuOpen
                  ? "left-1/2 -translate-x-2/3 scale-[2] top-[72px]"
                  : "left-4 md:left-12 translate-x-0 scale-[1]"
              }
              ${!scrolled ? "lg:-mt-4" : ""}
            `}
            href={"/"}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src={`/main_logo.png`}
              className={`transition-all duration-300 delay-100 ${
                scrolled ? "lg:scale-100" : "lg:scale-150"
              }`}
              alt="Main Logo"
              width={88}
              height={31}
            />
          </Link>

          {/* -------------- 데스크톱 메뉴 -------------- */}
          <div className="hidden lg:flex lg:gap-x-4 -ml-4">
            {desktopMenu.map((item, idx) =>
              item.items ? (
                // 드롭다운 (하위 items가 존재)
                <div className="relative group" key={idx}>
                  {/* 상위 버튼 (hover 시 드롭다운 열림) */}
                  <button className="inline-flex items-center text-sm font-semibold leading-6 px-3 py-2 hover:text-primary">
                    {item.name}
                  </button>
                  {/* 드롭다운 박스 */}
                  <div
                    className={`
                      absolute left-0 top-full min-w-[10rem] bg-font divide-y px-3 py-2 divide-white/15
                      shadow-lg z-50
                      invisible opacity-0 group-hover:visible group-hover:opacity-100
                      transition-all duration-200
                    `}
                  >
                    {item.items.map((sub, subIdx) => (
                      <Link
                        href={sub.href}
                        key={subIdx}
                        className="block px-4 py-2 text-sm text-background hover:font-extrabold"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                // 단일 링크 (items가 없으면 바로 이동)
                <Link
                  href={item.href || "#"}
                  key={idx}
                  className="text-sm font-semibold leading-6 px-3 py-2 hover:text-primary"
                  target={item.target}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>
        </div>

        {/* -------------- 모바일 햄버거 버튼 -------------- */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 px-4 md:px-2.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            <Hamburger className="" size={0.8} open={mobileMenuOpen} />
          </button>
        </div>
      </nav>

      {/* ----------------- 모바일 메뉴 (슬라이드 + 아코디언) ----------------- */}
      <div
        className={`
          transform transition-all duration-500 ease-in-out
          ${
            mobileMenuOpen
              ? "translate-y-0 opacity-100 delay-300"
              : "translate-y-32 opacity-0 select-none pointer-events-none"
          }
          lg:hidden
        `}
      >
        <nav className="h-full overflow-y-auto pt-24 pb-6 px-4">
          <div className="container mx-auto max-w-md">
            {/* -------------- 모바일 아코디언: 하위 메뉴 있는 섹션들 -------------- */}
            <div className="w-full">
              {menuItems.map((section, index) => (
                <div key={index} className="border-b">
                  <button
                    type="button"
                    className="text-lg font-medium py-4 w-full text-left flex justify-between items-center px-4"
                    onClick={() => toggleSection(index)}
                  >
                    {section.title}
                    <PlusMinusButton open={openSection === index} size={0.5} />
                  </button>

                  {/* 아코디언 콘텐츠 */}
                  <div
                    className={`
                      overflow-hidden transition-all ease-out px-4
                      ${
                        openSection === index
                          ? `max-h-[300px] duration-[1000ms] ${
                              prevOpenSection !== null && "delay-200"
                            }`
                          : "max-h-0 duration-300"
                      }
                    `}
                  >
                    <div className="flex flex-col space-y-3 px-4 pb-3">
                      {section.items.map((item, i) => (
                        <Link
                          key={i}
                          href={item.href}
                          className="text-base text-muted-foreground hover:text-primary hover:font-extrabold hover:text-yellow-900 py-1"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* -------------- 모바일: 단일 링크들 -------------- */}
            <div className="mt-4 flex flex-col space-y-2">
              {singleItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="text-lg font-medium hover:text-primary hover:font-extrabold hover:text-yellow-900 py-2 px-4"
                  onClick={() => setMobileMenuOpen(false)}
                  target={item.target}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
