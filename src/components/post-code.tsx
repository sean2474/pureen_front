'use client';

import { Dispatch, SetStateAction, useEffect, useRef } from 'react';
import { CloseIcon } from './icons';

interface PostcodeProps {
  oncomplete: (data: DaumPostcodeData) => void;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    daum: any;
  }
}

export function Postcode({ oncomplete, setOpen }: PostcodeProps) {
  const postcodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scriptId = 'daum-postcode-script';

    // 이미 스크립트가 있는 경우 재사용
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.src = '//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
      script.id = scriptId;
      script.onload = () => loadPostcode();
      document.head.appendChild(script);
    } else {
      loadPostcode();
    }

    function loadPostcode() {
      if (!window.daum) return;
      new window.daum.Postcode({
        oncomplete,
        width: '100%',
        height: '100%',
      }).embed(postcodeRef.current);
    }
  }, [oncomplete]);

  return (
    <div ref={postcodeRef} className="border border-gray-300 rounded-md w-full h-[400px] absolute z-30 top-[110%]">
      <div className='bg-white rounded-md flex justify-end pt-1 pr-1 cursor-pointer' onClick={() => setOpen(false)}>
        <CloseIcon className='w-6 h-6' />
      </div>
    </div>
  );
}

interface PostcodeProps {
  oncomplete: (data: DaumPostcodeData) => void;
}

// Daum에서 제공하는 주요 데이터 타입
export interface DaumPostcodeData {
  zonecode: string;
  address: string;
  addressEnglish?: string;
  addressType: 'R' | 'J';
  roadAddress: string;
  jibunAddress: string;
  buildingName?: string;
  sido?: string;
  sigungu?: string;
  bname?: string;
}
