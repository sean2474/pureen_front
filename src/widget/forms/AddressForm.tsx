"use client";

import { Input } from '@/components/Input';
import { DaumPostcodeData, Postcode } from '@/components/Postcode';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function AddressForm({bgColor}: {bgColor?: string}) {
  const t = useTranslations("signup.info");

  const [postcode, setPostcode] = useState("");
  const [address, setAddress] = useState("");
  const [open, setOpen] = useState(false);

  const handleComplete = (data: DaumPostcodeData) => {
    setPostcode(data.zonecode);
    setAddress(data.address);
    setOpen(false);
  };

  return (
    <div>
      <div className='flex gap-2 relative'>
        <Input readOnly label={t("zipCode")} name={'zipCode'} type={'text'} value={postcode} className='w-full' bgColor={bgColor} />
        <button type="button" onClick={() => setOpen(!open)} className='text-background bg-font border-font border min-w-32 w-32 border-solid transition-all duration-300 hover:bg-transparent hover:text-font mt-4 h-14 rounded-md font-bold'>
          {t("find")}
        </button>
        {open && <Postcode oncomplete={handleComplete} setOpen={setOpen} />}
      </div>
      <Input readOnly label={t("address")} name={'address'} type={'text'} value={address} bgColor={bgColor} />
      <Input label={t("detail")} name={'detail'} type={'text'} bgColor={bgColor} />
    </div>
  );
}
