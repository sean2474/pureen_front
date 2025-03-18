"use client";

import { useLocale } from "next-intl"
import { ChangeEventHandler, FocusEventHandler, PropsWithChildren, useState } from "react";
import Image from "next/image";

interface InputProps {
  label: string;
  value?: string;
  readOnly?: boolean;
  name: string;
  type: string;
  className?: string;
  defaultValue?: string;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}

export const Input = (props : InputProps & PropsWithChildren) => {
  return (
    <div className={`relative mt-4 flex ${props.className}`}>
      <input
        onChange={props.onChange}
        type={props.type}
        id={props.name}
        name={props.name}
        onFocus={props.onFocus}
        onBlur={props.onBlur}
        className="block px-3 py-2 h-14 w-full text-sm text-gray-900 bg-transparent border border-font rounded focus:outline-none focus:ring-0 peer"
        value={props.value}
        defaultValue={props.defaultValue}
        placeholder=" "
        readOnly={props.readOnly}
      />
      <label
        htmlFor={props.name}
        className="absolute text-md text-font duration-200 transform 
                  -translate-y-[160%] scale-75 top-1/2 z-10 origin-[0] left-3 
                  peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2
                  peer-focus:scale-75 peer-focus:-translate-y-[160%] bg-background px-1"
      >
        {props.label}
      </label>
      {props.children}
    </div>
  );
}

export const EmailInput = ({ defaultValue, readOnly = false } : { defaultValue?: string, readOnly?: boolean }) => {
  const locale = useLocale()

  return (
    <Input label={locale === 'en' ? "Email address*" : "이메일 주소*"} name={"email"} type={"email"} readOnly={readOnly} defaultValue={defaultValue} />
  );
}

export const PasswordConfirmInput = () => {
  const locale = useLocale();

  return (
    <Input label={locale === 'en' ? "Confirm password*" : "비밀번호 확인*"} name={"passwordConfirm"} type={"password"} />
  );
}

export const PasswordInput = ({onChange, value, onFocus, onBlur}: {onChange?: ChangeEventHandler<HTMLInputElement>, value?: string, onFocus?: FocusEventHandler<HTMLInputElement>, onBlur?: FocusEventHandler<HTMLInputElement> }) => {
  const locale = useLocale();
  const [ showPassword, setShowPassword ] = useState<boolean>(false);

  return (
    <Input label={locale === 'en' ? "Password*" : "비밀번호*"} name={"password"} type={showPassword ? "text" : "password"} onChange={onChange} value={value} onFocus={onFocus} onBlur={onBlur}>
      <button type="button" className="absolute w-5 h-4 p-1 top-1/2 -translate-y-1/2 right-4 text-font" onClick={() => setShowPassword((v) => !v)} tabIndex={-1}>
        <Image src={`/icons/${showPassword ? "hide_pw" : "show_pw"}.svg`} alt={""} fill />
      </button>
    </Input>
  );
}