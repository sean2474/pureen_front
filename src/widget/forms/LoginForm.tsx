'use client';

import { EmailInput, PasswordInput } from '@/components/Input';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';

export function LoginForm() {
  const t = useTranslations("login.form")
  const [state, formAction] = useActionState(async () => { // _: { error?: string } | null | undefined, _formData: FormData) => {
    // const email = formData.get('email') as string;
    // const password = formData.get('password') as string;
  
    // let result;
    // try {
    //   result = await signIn('credentials', {
    //     email,
    //     password,
    //     redirect: false,
    //   });
    // } catch {
    //   // 로그인 성공시 TypeError: Failed to construct 'URL': Invalid URL 생김
    //   // 로그인은 성공적으로 되니, 임시방편으로 페이지 refresh해서 메인페이지로 이동하게함
    //   window.location.reload();
    // }
    // if (result?.error) return { error: t("invalid") };
    return { error: "" };
  }, null);

  return (
    <form className='w-full' action={formAction}>
      {state?.error && <p className='text-red-500 text-sm absolute -translate-y-3 translate-x-2'>{state.error}</p>}
      <EmailInput />
      <PasswordInput />

      <div className="flex items-center justify-between mt-3">
        <Link href={'#'} className='underline'> {t("forgot")} </Link>
      </div>

      <button type='submit' className='w-full text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-background hover:text-font mt-3 h-14 rounded-md font-bold'>
        {t("continue")}
      </button>
    </form>
  );
}
