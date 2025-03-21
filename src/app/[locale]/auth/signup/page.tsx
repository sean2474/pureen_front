import { auth } from '@/lib/auth';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { LoginBtn } from '@/components/Buttons';
import { getLocale, getTranslations } from 'next-intl/server';
import { EmailInput } from '@/components/Input';
import { redirect } from 'next/navigation';

export default async function LoginPage({ searchParams } : { searchParams: Promise<{ state?: string }> }) {
  const session = await auth();
  const locale = await getLocale();

  // 이미 세션이 있다면 메인 페이지로 리다이렉트
  if (session) redirect(`/${locale}/`);

  // "signup" 네임스페이스의 번역 키를 가져옵니다
  const t = await getTranslations("signup");

  // 쿼리 파라미터(state)에 담긴 이메일(인코딩된 값)을 복호화
  const encodedEmail = (await searchParams).state;
  const email = encodedEmail ? atob(decodeURIComponent(encodedEmail)) : ''; 

  return ( 
    <main className='flex center'>
      <div className='flex flex-col justify-center items-center pt-10 max-w-[400px] lg:pt-20 px-3 md:px-10 w-[400px]'>
        <div className='flex items-center justify-start w-full'>
          <div className='relative w-20 h-20'>
            <Image
              src={'/icons/pureen_icon.png'}
              alt={'main logo'}
              className="object-contain"
              fill
            />
          </div>
          <div className='text-2xl font-bold'>
            {t('createAnAccount')}
          </div>
        </div>

        <form
          className="w-full"
          action={async (formData) => {
            "use server";
            const email = formData.get("email") as string;
            if (!email) return; // 이메일이 비어있다면 종료

            // base64url로 이메일 인코딩 후, state 값으로 전달
            const encodedEmail = Buffer.from(email).toString('base64url');
            redirect(`/${locale}/auth/signup/password?state=${encodeURIComponent(encodedEmail)}`);
          }}
        >
          <EmailInput defaultValue={email} />

          <button
            type='submit'
            className='w-full text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-background hover:text-font mt-6 h-14 rounded-md font-bold'
          >
            {t('continue')}
          </button>
        </form>

        <div className='mt-6'>
          {t('alreadyHaveAccount')}
          <Link href={'/auth/login'} className='font-bold ml-1'>
            {t('login')}
          </Link>
        </div>

        <div className="border border-solid border-font/30 w-[99%] mt-6" />

        <div className="flex flex-col space-y-2 w-full mt-6">
          <LoginBtn type="google" />
          <LoginBtn type="kakao" />
          <LoginBtn type="naver" />
        </div>
      </div>
    </main>
  );
}
