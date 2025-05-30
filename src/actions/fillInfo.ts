'use server';

import { redirect } from '@/i18n/navigation';
import { auth } from '@/lib/auth';
import { getLocale } from 'next-intl/server';

export async function fillInfo(_: { error?: string} | null | undefined, formData: FormData) {
  const name = formData.get("name") as string;
  const address = formData.get("address") as string;
  const detail = formData.get("detail") as string;
  const zipCode = formData.get("zipCode") as string;

  if (!name || !address || !detail || !zipCode) {
    return { error: "missing form" };
  }

  const session = await auth();

  if (!session || !session?.user.email) return { error: "unauthorized" };

  try {
    await prisma?.user.update({
      where: { email: session.user.email },
      data: { address: `${address}, ${detail}, ${zipCode}`, name: name }
    });
  } catch (error) {
    console.error(error);
    return { error: 'Something went wrong...' };
  }

  redirect({ locale: await getLocale(), href: '/' })
}
