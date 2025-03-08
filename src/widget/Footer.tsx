import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

export async function Footer({ locale }: { locale: string }) {
  let messages;
  try {
    // locale에 맞는 메시지 파일(kr.json 또는 en.json) 불러오기
    messages = (await import(`/messages/${locale}.json`)).default;
  } catch {
    notFound();
  }

  // getTranslations: 주어진 messages로부터 t 함수 생성
  // JSON 내에서 t('footer.xxx')로 접근 가능
  const t = await getTranslations({ locale, messages });

  return (
    <footer className="bg-gray-100 py-8">
      <div className="max-w-screen-xl mx-auto px-4 divide-y divide-gray-300 text-xs lg:text-sm">
        {/* 상단 메뉴 (HOME, 개인정보취급방침 등) */}
        <nav className="mb-6 flex text-xs lg:text-sm divide-x divide-gray-300">
          <Link href="/" className="px-2 hover:underline">
            {t("footer.menu.home")}
          </Link>
          <Link href="#" className="px-2 hover:underline">
            {t("footer.menu.privacy")}
          </Link>
          <Link href="#" className="px-2 hover:underline">
            {t("footer.menu.terms")}
          </Link>
          <Link href="/schedule" className="px-2 hover:underline">
            {t("footer.menu.schedule")}
          </Link>
          <Link href="/about/intro" className="px-2 hover:underline">
            {t("footer.menu.about")}
          </Link>
        </nav>

        {/* 2 x 5 그리드 */}
        <div className="w-full">
          <div className="grid grid-cols-[150px_auto] lg:grid-cols-[200px_auto] gap-y-2 gap-x-4 max-w-2xl py-6">
            {/* COMPANY */}
            <div className="font-semibold">{t("footer.companyLabel")}</div>
            <div>{t("footer.companyName")}</div>

            {/* TEL */}
            <div className="font-semibold">{t("footer.telLabel")}</div>
            <div>{t("footer.telNumber")}</div>

            {/* HOURS */}
            <div className="font-semibold">{t("footer.hoursLabel")}</div>
            <div>
              {/* hoursText를 줄바꿈(\n) 기준으로 분리한 뒤, 기존 <br> 위치에 매핑 */}
              {t("footer.hoursText").split("\n")[0]}
              <br />
              {t("footer.hoursText").split("\n")[1]}
            </div>

            {/* BUSINESS LICENSE */}
            <div className="font-semibold">
              {t("footer.businessLicenseLabel")}
            </div>
            <div>{t("footer.businessLicenseNumber")}</div>

            {/* ADDRESS */}
            <div className="font-semibold">{t("footer.addressLabel")}</div>
            <div>
              {t("footer.addressText").split("\n")[0]}
              <br />
              {t("footer.addressText").split("\n")[1]}
            </div>
          </div>
        </div>

        {/* 하단 카피라이트 영역 */}
        <div className="text-center py-6">
          <span>{t("footer.copyright.part1")}</span>
          <span className="mx-2">{t("footer.copyright.separator")}</span>
          <span>{t("footer.copyright.part2")}</span>
        </div>
      </div>
    </footer>
  );
}
