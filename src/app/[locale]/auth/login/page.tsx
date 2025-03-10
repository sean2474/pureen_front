import { GoogleLoginBtn, SignOutBtn } from '@/components/Buttons';
import { auth } from '@/lib/auth';
import { redirect } from '@/i18n/navigation';

export default async function ServerProfile() {
  const session = await auth();

  if (session) redirect({ href: "/", locale: "" });

  return ( 
    <div className='w-dvw h-dvh flex items-center justify-center'> <GoogleLoginBtn /> </div>
  );
}
