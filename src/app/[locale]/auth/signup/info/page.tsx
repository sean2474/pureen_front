import { auth } from '@/lib/auth';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { InfoForm } from '@/widget/forms/InfoForm';
import { redirect } from 'next/navigation';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: locale === 'en' ? 'Sign up - Dr.Pureen' : '회원가입 - 퓨린피부과'
  };
}

export default async function Page() {
  const locale = await getLocale();

  const session = await auth();
  if (!session) redirect(`/${await getLocale()}/auth/login`)

  return ( 
    <main className='flex center'>
      <div className='flex flex-col justify-center items-center pt-10 max-w-[400px] lg:pt-20 px-3 md:px-10 w-[400px]'>
        <div className='flex items-center justify-start w-full'>
          <div className='relative w-20 h-20'>
            <Image src={'/icons/pureen_icon.png'} alt={'main logo'} className="object-contain" fill />
          </div>
          <div className='text-2xl font-bold'>
            {locale === 'en' ? 'Detailed Information' : '세부 정보 입력'}
          </div>
        </div>

        <InfoForm />
        <Link className='text-font bg-background border-background border border-solid hover:brightness-90 transition duration-300 mt-3 flex center text-center h-10 px-3 rounded-md font-bold' href={`/`}>
          {locale === 'en' ? 'Set Up Later' : '나중에 설정하기'}
        </Link>
      </div>
    </main>
  );
}
