'use client';

import { Input } from '@/components/Input';
import { useLocale } from 'next-intl';
import { useActionState } from 'react';
import AddressForm from './AddressForm';
import { useSession } from 'next-auth/react';
import { fillInfo } from '@/actions/fillInfo';

export function InfoForm() {
  const locale = useLocale();
  const [state, formAction] = useActionState(fillInfo, null);

  const session = useSession();

  return (
    <form className="w-full" action={formAction}>
      {state?.error && <p className='text-red-500 text-sm absolute -translate-y-3 translate-x-2'>{state.error}</p>}
      <Input label={locale === 'en' ? 'Name' : '이름'} name={'name'} type={'text'} defaultValue={session?.data?.user.name || ""} />
      <AddressForm />
      <button type='submit' className='w-full text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-background hover:text-font mt-6 h-14 rounded-md font-bold'>
        {locale === 'en' ? 'Complete Sign Up' : '회원가입 완료하기'}
      </button>
    </form>
  );
}
