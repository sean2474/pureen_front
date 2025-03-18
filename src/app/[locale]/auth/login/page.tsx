import { auth } from '@/lib/auth';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { LoginBtn } from '@/components/Buttons';
import { getLocale } from 'next-intl/server';
import { LoginForm } from '@/widget/forms/LoginForm';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: locale === 'en' ? 'Login - Dr.Pureen' : '로그인 - 퓨린피부과'
  };
}

export default async function LoginPage() {
  const session = await auth();
  if (session) redirect(`/${await getLocale()}/`)

  const locale = await getLocale();

  return ( 
    <main className='flex center'>
      <div className='flex flex-col justify-center items-center pt-10 max-w-[400px] lg:pt-20 px-3 md:px-10 w-[400px]'>
        <div className='flex items-center justify-start w-full'>
          <div className='relative w-20 h-20'>
            <Image src={'/icons/pureen_icon.png'} alt={'main logo'} className="object-contain" fill />
          </div>
          <div className='text-2xl font-bold'>
            {locale === 'en' ? 'Welcome Back' : '로그인'}
          </div>
        </div>

        <LoginForm />

        <div className='mt-6'>
          {locale === 'en' ? "Don't have an account?" : "계정이 없으신가요?"}
          <Link href={'/auth/signup'} className='font-bold ml-1'>
            {locale === 'en' ? 'Sign up' : '회원가입'}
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
