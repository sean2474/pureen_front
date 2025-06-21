import { NaverMap } from "@/components/naver-map";
import { Locale } from "@/i18n/languages";
import { getTranslations, getLocale } from "next-intl/server";
import { Metadata } from "next";
import { getPageMetadata } from "@/utils/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("aboutMap");
  return {
    title: metadata.title,
    description: metadata.description
  };
}

export default async function HomePage() {
  const t = await getTranslations();
  const locale = await getLocale() as Locale;

  return (
    <div className="pt-16 lg:pt-0 flex w-dvw flex-col lg:flex-row">
      <div className="h-[50svh] lg:h-svh w-full lg:w-1/2">
        <NaverMap />
      </div>

      <div className="w-full mx-2 mb-14 lg:mx-0 lg:mb-0 pt-16 lg:pt-44 lg:w-1/2 h-full flex flex-col px-10 items-center justify-center">
        <section className="w-3/4 min-w-96 h-full flex flex-col justify-center gap-3">
          {/* 오시는 길 */}
          <div className="text-3xl leading-tight">
            {t("mapPage.title")}
          </div>
          <div className="text-lg text-pretty">
            {t("mapPage.desc")}
          </div>

          {/* 주차장 안내 */}
          <div className="text-3xl leading-tight mt-4">
            {t("mapPage.parkingTitle")}
          </div>
          <div className={`text-lg text-balanced ${locale === "jp" && "break-all"}`}>
            {t("mapPage.parkingDesc")
              .split("\n")
              .map((line, idx) => (
                <div key={idx}>
                  {line}
                  <br />
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
