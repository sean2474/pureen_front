import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  // locale & 메시지 로딩
  const { locale } = await params;

  let messages;
  try {
    messages = (await import(`/messages/${locale}.json`)).default;
  } catch {
    notFound();
  }

  const t = await getTranslations({ locale, messages });

  return (
    <>
    </>
  );
}