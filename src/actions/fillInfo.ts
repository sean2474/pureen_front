'use server';

import { redirect } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';

export async function fillInfo(_: { error?: string} | null | undefined, formData: FormData) {
  const name = formData.get("name") as string;
  const address = formData.get("address") as string;
  const detail = formData.get("detail") as string;
  const zipCode = formData.get("zipCode") as string;

  if (!name || !address || !detail || !zipCode) {
    return { error: "missing form" };
  }

  redirect({ locale: await getLocale(), href: '/' })
}
