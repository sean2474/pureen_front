"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { signIn } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { DownArrowIcon, GlobeIcon } from "./Icons";

export const LoginBtn = ({ type }: { type: "naver" | "google" | "kakao" }) => {
  const t = useTranslations();

  const handleLogin = async () => {
    await signIn(type, {callbackUrl: '/'});
  }

  let buttonStyle;
  switch (type) {
    case "naver":
      buttonStyle = "border-[#03C75A] bg-[#03C75A] text-white";
      break;
    case "kakao":
      buttonStyle = "border-[#FEE500] bg-[#FEE500]";
      break;
    case "google":
      buttonStyle = "border-[#8e8e8e] bg-white";
      break;
  }

  return (
    <div className={`relative flex items-center cursor-pointer w-full h-14 pl-14 border-[1.5px] border-solid font-GowunBatang font-bold rounded-md hover:brightness-90 transition duration-300 ${buttonStyle}`} onClick={handleLogin}>
      <div className="absolute w-5 h-5 left-7 top-1/2 -translate-1/2">
        <Image src={`/icons/${type}_icon.svg`} alt={""} fill />
      </div>
      <div>
        {t(`login.buttons.${type}`)}
      </div>
    </div>
  );
}

export const LanguageBtn = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams ? `?${searchParams.toString()}` : "";

  const lang = locale === "kr" ? "한국어" : locale === "en" ? "English" : "日本語";
  
  return (
    <div className="border border-solid border-font bg-secondary bg-opacity-30 flex p-2 gap-1 center min-w-28 h-[50px] cursor-pointer relative group">
      <GlobeIcon className="w-6 h-6" />
      {lang}
      <DownArrowIcon className="w-4 h-4" />
      <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute flex flex-col top-[54px] w-[110%] border border-solid border-font bg-secondary/80 divide-y divide-font px-3 shadow-md transition-all duration-300">
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="kr">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/kr.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            한국어
          </div>
        </Link>
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="en">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/us.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            English
          </div>
        </Link>
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="jp">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/jp.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            日本語
          </div>
        </Link>
      </div>
    </div>
  );
};