"use client";

import { signIn } from "next-auth/react";
import { signOut } from 'next-auth/react';

export const GoogleLoginBtn = () => {
  const handleGoogleLogin = async () => {
    await signIn('google', {callbackUrl: '/'});
  };
  return (
    <div onClick={handleGoogleLogin}>
      Login to Google
    </div>
  )
}

export const SignOutBtn = () => {
  return (
    <div onClick={() => signOut()}> sign out </div>
  )
}