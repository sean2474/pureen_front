"use client";

import { Input } from '@/components/Input';
import { DaumPostcodeData, Postcode } from '@/components/Postcode';
import { useState } from 'react';

export default function AddressForm() {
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
      <div className='grid grid-cols-3 gap-2 relative'>
        <Input readOnly label={'우편번호'} name={'zipCode'} type={'text'} value={postcode} className='col-span-2' />
        <button type="button" onClick={() => setOpen(!open)} className=' text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-background hover:text-font mt-4 h-14 rounded-md font-bold '>
          주소 찾기
        </button>
        {open && <Postcode oncomplete={handleComplete} setOpen={setOpen} />}
      </div>
      <Input readOnly label={'주소'} name={'address'} type={'text'} value={address} />
      <Input label={'상세주소'} name={'detail'} type={'text'}/>
    </div>
  );
}
