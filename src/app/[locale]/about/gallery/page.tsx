import Image from "next/image";
import { Metadata } from "next";
import { getPageMetadata } from "@/utils/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("aboutGallery");
  return {
    title: metadata.title,
    description: metadata.description
  };
}

export default function Page() {
  // 1부터 7까지 배열 생성
  const images = Array.from({ length: 7 }, (_, i) => i + 1);

  return (
    <main className="scrollbar-hide">
      {images.map((num) => (
        <picture
          key={num}
          className="relative block w-[100svw] h-[100svh] snap-start"
        >
          {/* 모바일(1024px 이하) + WebP 지원 환경: -mb.webp */}
          <source
            srcSet={`/photos/${num}-mb.webp`}
            type="image/webp"
            media="(max-width: 1024px)"
          />
          {/* 모바일(1024px 이하) + WebP 미지원 환경: -mb.jpg */}
          <source
            srcSet={`/photos/${num}-mb.jpg`}
            type="image/jpeg"
            media="(max-width: 1024px)"
          />
          {/* 그 외(1024px 초과)에는 기본 jpg를 사용, Next.js <Image>로 최적화 가능 */}
          <Image
            src={`/photos/${num}.jpg`}
            alt={`image ${num}`}
            fill
            style={{ objectFit: "cover", objectPosition: "left" }} 
          />
        </picture>
      ))}
    </main>
  );
}
