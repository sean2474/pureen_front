import { auth } from '@/lib/auth';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';
import { SignupForm } from '@/widget/forms/SignupForm';
import { redirect } from 'next/navigation';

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
            {locale === 'en' ? 'Create an account' : '계정 만들기'}
          </div>
        </div>
        <SignupForm />
      </div>
    </main>
  );
}
