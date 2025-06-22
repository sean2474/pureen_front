"use client";

import { afterCareSentences } from "@/data/after-care";
import { createBitmapFromDevices, DEVICES } from "@/data/after-care/bit-index";
import { Locale, LOCALES } from "@/i18n/languages";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function GenerateQRPage() {
  const deviceOptions: string[] = Array.from(
    new Set(
      afterCareSentences.get("kr")?.flatMap(([, slugs]) => slugs)
    )
  );  
  
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [qrUrl, setQrUrl] = useState<string>("");
  const [hostUrl, setHostUrl] = useState<string>("");
  const [localeSelected, setLocaleSelected] = useState<Locale>("kr");
  
  useEffect(() => {
    if (selectedDevices.length > 0) {
      const baseUrl = window.location.origin;
      
      // Use the helper function to create bitmap code
      const code = createBitmapFromDevices(selectedDevices);

      const aftercareUrl = `${baseUrl}/${localeSelected}/aftercare?cd=${code}`;

      setHostUrl(aftercareUrl);
      
      const qrUrl =
        `https://quickchart.io/qr` +
        `?text=${encodeURIComponent(aftercareUrl)}` +
        `&size=300x300` +
        `&ecLevel=Q` +
        `&margin=4`
      
      setQrUrl(qrUrl);
    } else {
      setQrUrl("");
      setHostUrl("");
    }
  }, [selectedDevices, localeSelected]);
  
  const toggleDevice = (device: string) => {
    setSelectedDevices(prev => 
      prev.includes(device)
        ? prev.filter(d => d !== device)
        : [...prev, device]
    );
  };

  return (
    <div className="container mx-auto py-8 px-4 mt-36">
      <h1 className="text-2xl font-bold mb-6 ml-2">{"Aftercare QR 코드 생성"}</h1>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">{"기기 선택:"}</h2>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {deviceOptions.map(device => (
            <button
              key={device}
              onClick={() => toggleDevice(device)}
              className={`px-4 py-2 rounded-md ${
                selectedDevices.includes(device)
                  ? "bg-font text-background"
                  : "bg-secondary text-font"
              } transition-colors`}
            >
              {DEVICES[device]?.displayNames[localeSelected] || device}
            </button>
          ))}
        </div>
        
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-4">{"언어 선택:"}</h2>
          <div className="flex flex-wrap gap-4">
            {LOCALES.map((locale) => (
              <button
                key={locale}
                onClick={() => setLocaleSelected(locale)}
                className={`px-4 py-2 rounded-md ${
                  localeSelected === locale
                    ? "bg-font text-background"
                    : "bg-secondary text-font"
                } transition-colors`}
              >
                {{
                  kr: "한국어",
                  en: "영어",
                  jp: "일본어",
                  cn: "중국어"
                }[locale]}
              </button>
            ))}
          </div>
        </div>
        
        {qrUrl && (
          <div className="flex flex-col items-center mt-8 space-y-4">
            <h2 className="text-lg font-semibold">
              {"QR 코드가 준비되었습니다."}
            </h2>
            <div className="border p-2 bg-white">
              <Image 
                src={qrUrl} 
                alt="Aftercare QR Code" 
                width={300} 
                height={300} 
                unoptimized 
              />
            </div>
            <p className="text-sm text-font mt-2 max-w-md text-center break-all">
              {hostUrl}
            </p>
            <Link
              href={qrUrl} 
              target="_blank"
              download="pureen-aftercare-qr.png"
              className="bg-font text-white px-4 py-2 rounded-md hover:bg-white hover:text-font border border-font transition-colors"
            >
              {"QR 코드 다운로드"}
            </Link>
          </div>
        )}
        
        {!qrUrl && selectedDevices.length === 0 && (
          <p className="text-center text-gray-500 my-8">
            {"기기 선택 후 QR 코드를 생성해주세요."}
          </p>
        )}
      </div>
    </div>
  );
}