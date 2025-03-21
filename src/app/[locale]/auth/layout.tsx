import { LanguageBtn } from "@/components/Buttons";
import { BackIcon } from "@/components/Icons";
import { Link } from "@/i18n/navigation";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  // "signup" 네임스페이스로부터 번역 정보를 가져옵니다
  const t = await getTranslations("signup");

  return {
    // en.json / kr.json 내 "signup.metadata.title" 값을 title로 사용
    title: t("metadata.title")
  };
}

export default async function LocaleLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations();
  
  return (
    <div>
      <div className="absolute p-3 w-svw justify-between flex">
        <Link href={"/"} className="flex gap-2 justify-start items-center">
          <div className="w-6 h-6">
            <BackIcon />
          </div>
          <div className="font-bold">
            {t("layout.back")}
          </div>
        </Link>
        <LanguageBtn />
      </div>
      {children}
    </div>
  );
}
