import ScrollReveal from '@/components/scroll-reveal';
import Image from "next/image";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";

interface DoctorProfile {
  name: string;
  subTitle?: string;
  linkLabel?: string;
  sections: {
    title: string;
    items: string[];
  }[];
}

function getDoctorProfiles(t: (key: string) => string): DoctorProfile[] {
  return [
    {
      name: t("staff.doctor1.name"),
      subTitle: t("staff.doctor1.subTitle"),
      linkLabel: t("staff.doctor1.linkLabel"),
      sections: [
        {
          title: t("staff.doctor1.section1Title"),
          items: [
            t("staff.doctor1.section1Item1"),
            t("staff.doctor1.section1Item2"),
            t("staff.doctor1.section1Item3"),
            t("staff.doctor1.section1Item4"),
            t("staff.doctor1.section1Item5"),
          ],
        },
        {
          title: t("staff.doctor1.section2Title"),
          items: [
            t("staff.doctor1.section2Item1"),
            t("staff.doctor1.section2Item2"),
            t("staff.doctor1.section2Item3"),
            t("staff.doctor1.section2Item4"),
          ],
        },
        {
          title: t("staff.doctor1.section3Title"),
          items: [
            t("staff.doctor1.section3Item1"),
            t("staff.doctor1.section3Item2"),
            t("staff.doctor1.section3Item3"),
            t("staff.doctor1.section3Item4"),
            t("staff.doctor1.section3Item5"),
            t("staff.doctor1.section3Item6"),
            t("staff.doctor1.section3Item7"),
          ],
        },
      ],
    },
    {
      name: t("staff.doctor2.name"),
      subTitle: t("staff.doctor2.subTitle"),
      linkLabel: t("staff.doctor2.linkLabel"),
      sections: [
        {
          title: t("staff.doctor2.section1Title"),
          items: [
            t("staff.doctor2.section1Item1"),
            t("staff.doctor2.section1Item2"),
            t("staff.doctor2.section1Item3"),
            t("staff.doctor2.section1Item4"),
            t("staff.doctor2.section1Item5"),
            t("staff.doctor2.section1Item6"),
            t("staff.doctor2.section1Item7"),
            t("staff.doctor2.section1Item8"),
            t("staff.doctor2.section1Item9"),
          ],
        },
        {
          title: t("staff.doctor2.section2Title"),
          items: [
            t("staff.doctor2.section2Item1"),
            t("staff.doctor2.section2Item2"),
            t("staff.doctor2.section2Item3"),
            t("staff.doctor2.section2Item4"),
            t("staff.doctor2.section2Item5"),
            t("staff.doctor2.section2Item6"),
          ],
        },
      ],
    },
    {
      name: t("staff.doctor3.name"),
      subTitle: t("staff.doctor3.subTitle"),
      linkLabel: t("staff.doctor3.linkLabel"),
      sections: [
        {
          title: t("staff.doctor3.section1Title"),
          items: [
            t("staff.doctor3.section1Item1"),
            t("staff.doctor3.section1Item2"),
            t("staff.doctor3.section1Item3"),
            t("staff.doctor3.section1Item4"),
            t("staff.doctor3.section1Item5"),
          ],
        },
        {
          title: t("staff.doctor3.section2Title"),
          items: [
            t("staff.doctor3.section2Item1"),
            t("staff.doctor3.section2Item2"),
            t("staff.doctor3.section2Item3"),
            t("staff.doctor3.section2Item4"),
            t("staff.doctor3.section2Item5"),
            t("staff.doctor3.section2Item6"),
            t("staff.doctor3.section2Item7"),
            t("staff.doctor3.section2Item8"),
          ],
        },
      ],
    },
    {
      name: t("staff.doctor4.name"),
      subTitle: t("staff.doctor4.subTitle"),
      linkLabel: t("staff.doctor4.linkLabel"),
      sections: [
        {
          title: t("staff.doctor4.section1Title"),
          items: [
            t("staff.doctor4.section1Item1"),
            t("staff.doctor4.section1Item2"),
            t("staff.doctor4.section1Item3"),
            t("staff.doctor4.section1Item4"),
            t("staff.doctor4.section1Item5"),
            t("staff.doctor4.section1Item6"),
            t("staff.doctor4.section1Item7"),
            t("staff.doctor4.section1Item8"),
            t("staff.doctor4.section1Item9"),
          ],
        },
        {
          title: t("staff.doctor4.section2Title"),
          items: [
            t("staff.doctor4.section2Item1"),
            t("staff.doctor4.section2Item2"),
            t("staff.doctor4.section2Item3"),
            t("staff.doctor4.section2Item4"),
            t("staff.doctor4.section2Item5"),
          ],
        },
      ],
    },
  ];
}

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("aboutStaff");
  return {
    title: metadata.title,
    description: metadata.description
  };
}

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

  // 번역 기반 DoctorProfile 배열 생성
  const doctorProfiles = getDoctorProfiles(t);

  // 상단 배너 문구
  const bannerSubtitle = t("staff.banner.subtitle");
  const bannerTitle = t("staff.banner.title");
  const bannerP1 = t("staff.banner.paragraph1");
  const bannerP2 = t("staff.banner.paragraph2");

  return (
    <main className="overflow-x-hidden">
      {/* ---------------- Banner ---------------- */}
      <section className="relative w-svw h-svh">
        <div className="absolute top-0 left-0 w-svw h-svh">
          <Image
            src="/staff/banner-1.jpg"
            className="object-cover hidden lg:block"
            fill
            alt="banner 1"
            priority
          />
          <Image
            src="/staff/banner-1-mb.jpg"
            className="object-cover lg:hidden"
            fill
            alt="banner 1"
            priority
          />
        </div>
        <div className="h-full flex flex-col justify-end pb-20 lg:justify-center items-center relative z-10 w-3/4 lg:w-1/2 max-w-2xl">
          <div>
            <ScrollReveal revealHeight="-10%" side="top" className="font-bold ml-1">
              {bannerSubtitle}
            </ScrollReveal>
            <ScrollReveal revealHeight="-10%" side="left" className="text-5xl font-bold mt-3">
              {bannerTitle}
            </ScrollReveal>
            <ScrollReveal revealHeight="-10%" className="mt-6 ml-1">
              {bannerP1} <br />
              {bannerP2}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ---------------- Doctors Loop ---------------- */}
      {doctorProfiles.map((doctor, i) => {
        return (
          <section
            key={i}
            className="relative w-svw lg:aspect-[1.5] lg:max-h-[80svh] flex flex-col lg:flex-row"
          >
            <ScrollReveal
              side={i % 2 === 0 ? "left" : "right"}
              className={`relative w-full lg:w-1/2 aspect-square flex justify-center items-center ${
                i % 2 === 1 && "lg:order-2"
              }`}
            >
              <div className="relative w-[90%] max-w-2xl aspect-square lg:aspect-video lg:w-full lg:max-w-max lg:h-full">
                <Image
                  src={`/staff/banner-${i + 2}.jpg`}
                  alt={`banner ${i}`}
                  className="object-cover"
                  fill
                />
              </div>
            </ScrollReveal>

            <div
              className={`w-full lg:w-1/2 h-full ${
                i % 2 === 1 && "lg:order-1"
              } flex flex-col justify-center items-center text-font`}
            >
              <div className="w-[80%] flex flex-col lg:flex-row gap-4 lg:gap-10 justify-between">
                <div>
                  <ScrollReveal side="left" className="text-xl font-bold ml-1">
                    {doctor.subTitle}
                  </ScrollReveal>
                  <ScrollReveal side="left" className="text-3xl lg:text-5xl font-bold mt-2">
                    {doctor.name}
                  </ScrollReveal>
                </div>
                <ScrollReveal side="top" className="flex">
                  {doctor.linkLabel && (
                    <Link
                      className="my-auto border border-font bg-font font-bold text-background hover:bg-background hover:text-font transition-all duration-300 rounded-full p-3 px-6"
                      href="https://www.pureenmd.com/"
                      target="_blank"
                    >
                      {doctor.linkLabel}
                    </Link>
                  )}
                </ScrollReveal>
              </div>

              <div className="lg:grid lg:grid-cols-2 w-[80%] mt-2 lg:mt-5 pl-1 lg:pl-2 mb-5 lg:mb-0">
                {doctor.sections.map((section, j) => {
                  return (
                    <div
                      className={`lg:mr-3 mt-5 ${j >= 2 ? "col-span-2" : ""}`}
                      key={j}
                    >
                      <ScrollReveal side="left" className="font-bold text-lg mt-3">
                        {section.title}
                      </ScrollReveal>
                      <div className="mt-2">
                        {section.items.map((item, k) => (
                          <ScrollReveal
                            side="left"
                            delay={`${k * 50}ms`}
                            className="mt-1 ml-1"
                            key={k}
                          >
                            {item}
                          </ScrollReveal>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
