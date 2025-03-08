import { NaverMap } from "@/components/NaverMap";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  // locale 불러오기
  const { locale } = await params;

  let messages;
  try {
    messages = (await import(`/messages/${locale}.json`)).default;
  } catch {
    notFound();
  }

  // t() 생성
  const t = await getTranslations({ locale, messages });

  return (
    <div className="pt-16 lg:pt-0 flex w-dvw flex-col lg:flex-row">
      <div className="h-[50svh] lg:h-svh w-full lg:w-1/2">
        <NaverMap />
      </div>

      <div className="w-full mx-2 mb-14 lg:mx-0 lg:mb-0 pt-16 lg:pt-44 lg:w-1/2 h-full flex flex-col px-10 items-center justify-center break-keep">
        <section className="w-3/4 min-w-96 h-full flex flex-col justify-center gap-3">
          {/* 오시는 길 */}
          <div className="text-3xl leading-tight">
            {t("mapPage.title")}
          </div>
          <div className="text-lg mt-2 text-pretty">
            {t("mapPage.desc1")}
          </div>
          <div className="text-lg text-pretty">
            {t("mapPage.desc2")}
          </div>

          {/* 주차장 안내 */}
          <div className="text-3xl leading-tight mt-8">
            {t("mapPage.parkingTitle")}
          </div>
          <div className="text-lg text-balanced">
            {/* 주차장 안내 문구(여러 줄) 처리 */}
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
