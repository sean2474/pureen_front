"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export const Tab = () => {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab"));
  const t = useTranslations("info.tabs");

  const getLeftPosition = () => {
    switch (activeTab) {
      case "personal":
        return "0%";
      case "shipping":
        return "33.33%";
      case "security":
        return "66.66%";
      default:
        return "0%";
    }
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-3 mb-8 relative">
        <Link
          href={"/myInfo?tab=personal"}
          type="button"
          onClick={() => setActiveTab("personal")}
          shallow
          className={`py-2 text-center font-medium transition-all duration-300 ${activeTab === "personal" ? "text-font font-bold": "text-subfont"}`}
        >
          {t("personal")}
        </Link>
        <Link
          href={"/myInfo?tab=shipping"}
          type="button"
          onClick={() => setActiveTab("shipping")}
          shallow
          className={`py-2 text-center font-medium transition-all duration-300 ${activeTab === "shipping" ? "text-font font-bold": "text-subfont"}`}
        >
          {t("shipping")}
        </Link>
        <Link
          href={"/myInfo?tab=security"}
          type="button"
          onClick={() => setActiveTab("security")}
          shallow
          className={`py-2 text-center font-medium transition-all duration-300 ${activeTab === "security" ? "text-font font-bold": "text-subfont"}`}
        >
          {t("security")}
        </Link>
      </div>
      {/* 배경 border (얇은 선) */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-font/20" />
      {/* 슬라이딩 인디케이터 */}
      <span
        className="absolute bottom-0 h-0.5 bg-font transition-all duration-300"
        style={{
          width: "calc(100% / 3)",
          left: getLeftPosition(),
        }}
      />
    </div>
  );
}