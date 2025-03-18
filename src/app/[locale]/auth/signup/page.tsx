import { auth } from '@/lib/auth';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { LoginBtn } from '@/components/Buttons';
import { getLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { EmailInput } from '@/components/Input';
import { redirect } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: locale === 'en' ? 'Sign up - Dr.Pureen' : '회원가입 - 퓨린피부과'
  };
}

export default async function LoginPage({ searchParams } : { searchParams: Promise<{ state?: string }> }) {
  const session = await auth();
  if (session) redirect(`/${await getLocale()}/`)

  const locale = await getLocale();
  const encodedEmail = (await searchParams).state;
  const email = encodedEmail ? atob(decodeURIComponent(encodedEmail)) : ''; 

  return ( 
    <main className='flex center'>
      <div className='flex flex-col justify-center items-center pt-10 max-w-[400px] lg:pt-20 px-3 md:px-10 w-[400px]'>
        <div className='flex items-center justify-start w-full'>
          <div className='relative w-20 h-20'>
            <Image src={'/icons/pureen_icon.png'} alt={'main logo'} className="object-contain" fill />
          </div>
          <div className='text-2xl font-bold'>
            {locale === 'en' ? 'Create an account' : '계정 만들기'}
          </div>
        </div>

        <form className="w-full" action={async (formData) => {
          "use server";
          const email = formData.get("email") as string;
          if (email === "") return;
          const encodedEmail = Buffer.from(email).toString('base64url');
          redirect(`/${await getLocale()}/auth/signup/password?state=${encodeURIComponent(encodedEmail)}`);
        }}>
          <EmailInput defaultValue={email} />
          <button type='submit' className='w-full text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-background hover:text-font mt-6 h-14 rounded-md font-bold'>
            {locale === 'en' ? 'Continue' : '계속'}
          </button>
        </form>

        <div className='mt-6'>
          {locale === 'en' ? "Already have an account?" : "이미 계정이 있으신가요?"}
          <Link href={'/auth/login'} className='font-bold ml-1'>
            {locale === 'en' ? 'Login' : '로그인'}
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
