'use server';

import { redirect } from '@/i18n/navigation';
import bcrypt from 'bcrypt';
import { signIn } from 'next-auth/react';
import { getLocale } from 'next-intl/server';

export async function signup(_: { error?: string } | null | undefined, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const passwordConfirm = formData.get('passwordConfirm') as string;

  console.log(email, password, passwordConfirm);

  try {
    // 비밀번호 확인 체크
    if (password !== passwordConfirm) {
      return { error: '비밀번호가 일치하지 않습니다.' };
    }

    // 이메일 중복 확인
    const existingUser = await prisma?.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: '이미 사용 중인 이메일입니다.' };
    }

    // 비밀번호 해싱
    const hashedPassword = await bcrypt.hash(password, 12);

    // 유저 생성
    await prisma?.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
  } catch (error) {
    console.error(error);
    return { error: '회원가입 중 오류가 발생했습니다. 다시 시도해주세요.' };
  }

  console.log('sign up');
}
