import { getProgramById } from "@/data/programs";
import { Locale } from "@/i18n/languages";
import { getLocale, getTranslations } from "next-intl/server";

/**
 * 메타데이터 유틸리티 함수
 * 
 * 각 언어별 메타데이터를 불러오는 함수들을 제공합니다.
 * Next.js의 메타데이터 API와 함께 사용하여 다국어 메타데이터를 제공합니다.
 */

/**
 * 지정된 페이지의 메타데이터를 불러옵니다.
 * @param page 페이지 키 ('home', 'about', 'program' 등)
 * @returns {title, description} 형태의 메타데이터 객체
 */
export async function getPageMetadata(
  page: string,
): Promise<{ title: string; description: string }> {
  const locale = await getLocale() as Locale;
  let metaMessages: Record<string, Record<string, string>>;
  try {
    metaMessages = (
      await import(`../../messages/metadata/${locale}.json`)
    ).default;
  } catch {
    throw new Error(
      `메타데이터 파일을 찾을 수 없습니다: messages/metadata/${locale}.json`
    );
  }

  return {
    title: metaMessages[`${page}`]['title'] ?? "",
    description: metaMessages[`${page}`]['description'] ?? "",
  };
}


export async function getProgramMetadata(sub: string): Promise<{ title: string, description: string }> {
  const locale = await getLocale() as Locale;
  const programData = getProgramById(sub, locale);
  const description = programData?.description.join(" ") || "";

  return {
    title: programData?.title || "",
    description: description
  };
}