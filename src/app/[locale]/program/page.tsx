import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

// Import device components
import {
  DeviceHero,
  DeviceAbout,
  DeviceProcessSteps,
  DeviceTargetConditions,
  DeviceSpecialFeature,
  DeviceFAQ
} from "@/components/device";

// Import program dat

// Import types
import { DeviceProgramData } from "@/types/device";

export default async function Page({
  searchParams
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = (await searchParams)!;
  const t = await getTranslations();

  const type = params.type as string;
  const sub = params.sub as string;

  if (!(type || sub)) notFound();

  // 프로그램 타입과 서브타입에 따라 적절한 데이터를 로드합니다
  let programInfo: DeviceProgramData | null = null;

  // 프로그램 정보가 없는 경우 기본 메시지 표시
  return (
    <div className="min-h-screen flex flex-col items-center justify-center mt-20">
      <h1 className="text-2xl font-bold">Program: {type} - {sub}</h1>
      <p className="mt-4 text-gray-600">이 프로그램 페이지는 준비 중입니다.</p>
    </div>
  );
}