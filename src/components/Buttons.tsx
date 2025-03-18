"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { signIn } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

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
  return (
    <div className="divide-x-[1px] divide-font text-md flex center">
      <Link
        className={`cursor-pointer px-3 inline ${
          locale === "kr" && "font-bold"
        }`}
        href={pathname}
        locale="kr"
      >
        KR
      </Link>
      <Link
        className={`cursor-pointer px-3 inline ${
          locale === "en" && "font-bold"
        }`}
        href={pathname}
        locale="en"
      >
        EN
      </Link>
    </div>
  );
}