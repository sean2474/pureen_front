import { LanguageBtn } from "@/components/Buttons";
import { BackIcon } from "@/components/Icons";
import { Link } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";

export default async function LocaleLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  
  return (
    <div>
      <div className="absolute p-3 w-svw justify-between flex">
        <Link href={"/"} className="flex gap-2 justify-start items-center">
          <div className="w-6 h-6">
            <BackIcon />
          </div>
          <div className="font-bold">
            { locale === "en" ? <>Back to home</> : <>홈페이지로 돌아가기</>}
          </div>
        </Link>
        <LanguageBtn />
      </div>
      {children}
    </div>
  );
}
