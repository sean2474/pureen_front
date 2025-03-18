"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { signOut, useSession } from "next-auth/react";
import { Hamburger } from "@/components/Hamburger";
import { PlusMinusButton } from "@/components/PlusMinusButton";
import { useLocale, useTranslations } from "next-intl";
import { AdminIcon, LogoutIcon, MyInfoIcon, UserIcon } from "@/components/Icons";
import { PrismaClient } from "@prisma/client";
import { getUserRole } from "@/actions/getUserRole";

export const Header = () => {
  const t = useTranslations();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 모바일 아코디언 (열려있는 섹션)
  const [prevOpenSection, setPrevOpenSection] = useState<number | null>(null);
  const [openSection, setOpenSection] = useState<number | null>(null);

  const [ role, setRole ] = useState<"USER" | "ADMIN" | undefined>();

  const locale = useLocale();
  const pathname = usePathname();

  const { data: session, status } = useSession();

  useEffect(() => {
    if (session) {
      "use server";
      getUserRole(session.user.email || "")
      .then((role) => {
        setRole(role);
      });
    }
  }, [session]);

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
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  // 아코디언 열고/닫기
  const toggleSection = (index: number) => {
    setPrevOpenSection(openSection);
    setOpenSection(openSection === index ? null : index);
  };

  const menuItems = [
    {
      // t("header.menu.hospitalIntroduction")
      title: t("header.menu.hospitalIntroduction"),
      items: [
        { name: t("header.submenu.intro"), href: "/about/intro" },
        { name: t("header.submenu.staff"), href: "/about/staff" },
        { name: t("header.submenu.map"), href: "/about/map" },
        { name: t("header.submenu.gallery"), href: "/about/gallery" },
        { name: t("header.menu.schedule"), href: "/schedule" },
      ],
    },
    {
      title: t("header.menu.skin"),
      items: [
        {
          name: t("header.submenu.rebelliteSi"),
          href: "/program?type=skin&sub=rebellite-si",
        },
        {
          name: t("header.submenu.gmax"),
          href: "/program?type=skin&sub=gmax",
        },
        {
          name: t("header.submenu.picoway"),
          href: "/program?type=skin&sub=picoway",
        },
        { name: t("header.submenu.gv"), href: "/program?type=skin&sub=gv" },
        { name: t("header.submenu.ldm"), href: "/program?type=skin&sub=ldm" },
      ],
    },
    {
      title: t("header.menu.elastic"),
      items: [
        {
          name: t("header.submenu.thermage"),
          href: "/program?type=elastic&sub=thermage",
        },
        {
          name: t("header.submenu.ulthera"),
          href: "/program?type=elastic&sub=ulthera",
        },
        {
          name: t("header.submenu.eyeUlthera"),
          href: "/program?type=elastic&sub=eye-ulthera",
        },
        {
          name: t("header.submenu.inmode"),
          href: "/program?type=elastic&sub=inmode",
        },
        {
          name: t("header.submenu.potenza"),
          href: "/program?type=elastic&sub=potenza",
        },
        {
          name: t("header.submenu.shurink"),
          href: "/program?type=elastic&sub=shurink",
        },
      ],
    },
    {
      title: t("header.menu.acne"),
      items: [
        {
          name: t("header.submenu.clearToning"),
          href: "/program?type=acne&sub=clear-toning",
        },
        {
          name: t("header.submenu.gvg"),
          href: "/program?type=acne&sub=gvg",
        },
        {
          name: t("header.submenu.agnes"),
          href: "/program?type=acne&sub=agnes",
        },
        { name: t("header.submenu.drt"), href: "/program?type=acne&sub=drt" },
      ],
    },
    {
      title: t("header.menu.booster"),
      items: [
        {
          name: t("header.submenu.skinBotox"),
          href: "/program?type=booster&sub=skin-botox",
        },
        {
          name: t("header.submenu.rejuran"),
          href: "/program?type=booster&sub=rejuran",
        },
        {
          name: t("header.submenu.eyeRejuran"),
          href: "/program?type=booster&sub=eye-rejuran",
        },
        {
          name: t("header.submenu.juvelook"),
          href: "/program?type=booster&sub=juvelook",
        },
      ],
    },
  ];

  const singleItems = [
    {
      name: t("header.menu.store"),
      href: "/store",
      target: "",
    },
    {
      name: t("header.menu.inquiry"),
      href: "https://pf.kakao.com/_fhxhWu",
      target: "_blank",
    },
  ];

  const desktopMenu = [
    ...menuItems.map((m) => ({
      name: m.title,
      items: m.items,
      href: null,
    })),
    ...singleItems.map((s) => ({
      name: s.name,
      items: null,
      href: s.href,
      target: s.target,
    })),
  ];

  const UserBtn = () => {
    switch (status) {
      case "loading":
        return (<div className="skeleton w-24 h-8 opacity-20" />);
      case "authenticated":
        return (
          <div className="relative w-10 h-10 cursor-pointer group"> 
            <UserIcon />
            <div className="absolute right-0 top-full bg-font divide-y px-3 py-2 divide-white/15 w-40
                    shadow-lg z-50 break-keep
                    invisible opacity-0 group-hover:visible group-hover:opacity-100
                    transition-all duration-200">
              <Link href={"/myinfo"} className="flex items-center gap-3 px-4 py-2 text-sm text-center text-background hover:font-extrabold"> 
                <div className="relative w-6 h-6">
                  <MyInfoIcon /> 
                </div>
                {t("header.myInfo").replaceAll(" ", "\u00A0")} 
              </Link>
              { role === "ADMIN" && 
                <Link className="flex items-center gap-3 px-4 py-2 text-sm text-center text-background hover:font-extrabold" href={"/admin"}>
                  <div className="relative w-6 h-6">
                    <AdminIcon /> 
                  </div>
                  어드민
                </Link>
              }
              <div className="flex items-center gap-3 px-4 py-2 text-sm text-center text-background hover:font-extrabold" onClick={() => signOut()}>
                <div className="relative w-6 h-6">
                  <LogoutIcon /> 
                </div>
                {t("header.logout").replaceAll(" ", "\u00A0")}
              </div>
            </div>
          </div>
        );
      case "unauthenticated":
        return (
          <Link
            href={"/auth/login"}
            className="w-24 text-center p-3 bg-font border border-font text-background hover:bg-opacity-0 hover:font-bold hover:text-font transition-all duration-300"
          >
            {t("header.login")}
          </Link>
        );
      default:
        throw new Error("wrong status");
    }
  }

  if (pathname.includes("/auth")) return <></>;
  
  return (
    <header
      className={`fixed inset-x-0 top-0 z-[9999] px-2 lg:pr-12 transition-all duration-300 ease-in text-font backdrop-blur-md bg-white h-16
        ${!scrolled ? "lg:h-36" : ""}
        ${
          mobileMenuOpen
            ? "h-full bg-opacity-90 overflow-y-scroll overflow-x-hidden"
            : "bg-opacity-50 delay-300 lg:delay-0"
        }
      `}
    >
      {/* -------------- 상단 네비게이션 바 -------------- */}
      <nav
        className={`flex w-full items-start mt-6 lg:h-full lg:mt-0 lg:items-center justify-between`}
        aria-label="Global"
      >
        {/* 로고 */}
        <div className="flex items-center lg:gap-28 w-full">
          <Link
            className={`
              absolute lg:relative transition-all duration-500 ease-out
              flex cursor-pointer -mt-2 z-50
              ${
                mobileMenuOpen
                  ? "left-1/2 -translate-x-2/3 scale-[2] top-[72px]"
                  : "left-4 md:left-12 translate-x-0 scale-[1] top-1.5"
              }
              ${scrolled ? "lg:top-0" : "lg:-top-1"}
            `}
            href={"/"}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="relative w-[100px] h-16">
              <Image
                src={`/main_logo.png`}
                className={`transition-all duration-300 delay-100 object-contain ${
                  scrolled ? "lg:scale-100" : "lg:scale-150"
                }`}
                alt="Main Logo"
                fill
              />
            </div>
          </Link>

          {/* -------------- 데스크톱 메뉴 -------------- */}
          <div className="hidden lg:flex lg:gap-x-4 -ml-4">
            {desktopMenu.map((item, idx) =>
              item.items ? (
                // 드롭다운 (하위 items 존재)
                <div className="relative group" key={idx}>
                  <button className="inline-flex items-center text-sm font-semibold leading-6 px-3 py-2 hover:text-primary">
                    {item.name}
                  </button>
                  <div
                    className={`
                      absolute left-0 top-full bg-font divide-y px-3 py-2 divide-white/15
                      shadow-lg z-50 break-keep
                      invisible opacity-0 group-hover:visible group-hover:opacity-100
                      transition-all duration-200
                    `}
                  >
                    {item.items.map((sub, subIdx) => (
                      <Link
                        href={sub.href}
                        key={subIdx}
                        className="block px-4 py-2 text-sm text-center text-background hover:font-extrabold"
                      >
                        {sub.name.replaceAll(" ", "\u00A0")}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                // 단일 링크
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

        {/* 우측: 언어 스위치 + 로그인 */}
        <div className="hidden lg:flex items-center justify-between w-64">
          <div className="divide-x-[1px] divide-font">
            <Link
              className={`cursor-pointer px-3 inline ${
                locale === "kr" && "font-bold"
              }`}
              href={pathname}
              locale="kr"
            >
              {t("header.kr")}
            </Link>
            <Link
              className={`cursor-pointer px-3 inline ${
                locale === "en" && "font-bold"
              }`}
              href={pathname}
              locale="en"
            >
              {t("header.en")}
            </Link>
          </div>
          <UserBtn />
        </div>

        {/* -------------- 모바일 햄버거 버튼 -------------- */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 px-4 pr-6 md:pr-12"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            <Hamburger className="" size={0.8} open={mobileMenuOpen} />
          </button>
        </div>
      </nav>

      {/* -------------- 모바일 메뉴(슬라이드+아코디언) -------------- */}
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
        <nav className="h-full pt-32 pb-6 px-4">
          <div className="container mx-auto max-w-md">
            {/* 모바일 아코디언 */}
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

                  {/* 아코디언 영역 */}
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

            {/* 모바일 단일 링크들 */}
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

            {/* 언어 스위치 + 로그인 */}
            <div className="flex items-center justify-between px-1 mt-10">
              <div className="divide-x-[1px] divide-font">
                <Link
                  className={`cursor-pointer px-3 inline ${
                    locale === "kr" && "font-bold"
                  }`}
                  href={pathname}
                  locale="kr"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header.kr")}
                </Link>
                <Link
                  className={`cursor-pointer px-3 inline ${
                    locale === "en" && "font-bold"
                  }`}
                  href={pathname}
                  locale="en"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header.en")}
                </Link>
              </div>
              {session 
              ? <div>
                  <UserIcon />
                </div>
              : <Link
                  href={"/auth/login"}
                  className="w-24 text-center p-3 bg-font border border-font text-background hover:bg-opacity-0 hover:font-bold hover:text-font transition-all duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("header.login")}
                </Link>
              }
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
