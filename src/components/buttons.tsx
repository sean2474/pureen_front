"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { DownArrowIcon, GlobeIcon } from "./icons";

export const LoginBtn = ({ type }: { type: "naver" | "google" | "kakao" }) => {
  const t = useTranslations();

  const handleLogin = async () => {
    console.log("login");
  }

  let buttonStyle;
  switch (type) {
    case "naver":
      buttonStyle = "border-[#03C75A] bg-[#03C75A] text-white";
      break;
    case "kakao":
      buttonStyle = "border-[#FEE500] bg-[#FEE500]";
      break;
    case "google":
      buttonStyle = "border-[#8e8e8e] bg-white";
      break;
  }

  return (
    <div className={`relative flex items-center cursor-pointer w-full h-14 pl-14 border-[1.5px] border-solid font-GowunBatang font-bold rounded-md hover:brightness-90 transition duration-300 ${buttonStyle}`} onClick={handleLogin}>
      <div className="absolute w-5 h-5 left-7 top-1/2 -translate-1/2">
        <Image src={`/icons/${type}_icon.svg`} alt={""} fill />
      </div>
      <div>
        {t(`login.buttons.${type}`)}
      </div>
    </div>
  );
}

export const LanguageBtn = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams ? `?${searchParams.toString()}` : "";

  const lang = {kr: "한국어", en: "English", cn: "中国人", jp: "日本語"}[locale];
  
  return (
    <div className="border border-solid border-font bg-secondary bg-opacity-30 flex p-2 gap-1 center min-w-28 h-[50px] cursor-pointer relative group">
      {/* <GlobeIcon className="w-6 h-6" /> */}
      <Image src={`/icons/${locale}.png`} className="border border-font border-solid rounded-full" width={24} height={24} alt="icon"/>
      {lang}
      <DownArrowIcon className="w-4 h-4" />
      <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute flex flex-col top-[54px] w-[110%] border border-solid border-font bg-secondary/80 divide-y divide-font px-3 shadow-md transition-all duration-300">
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="kr">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/kr.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            한국어
          </div>
        </Link>
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="en">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/en.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            English
          </div>
        </Link>
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="cn">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/cn.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            中国人
          </div>
        </Link>
        <Link className={`cursor-pointer grid grid-cols-3 items-center py-2.5 px-0.5 gap-2`} href={`${pathname}${query}`} locale="jp">
          <div className="relative w-[18px] h-[18px]">
            <Image src={"/icons/jp.png"} className="border border-font border-solid rounded-full" alt="icon" fill/>
          </div>
          <div className="col-span-2">
            日本語
          </div>
        </Link>
      </div>
    </div>
  );
};

export const LineBtn = () => (
  <Link href={"https://lin.ee/5zNKuyY"} className="bg-[#00b900] text-white flex items-center gap-2 break-keep h-[50px] px-2 rounded hover:brightness-75 transition-all">
    <div className="relative w-10 h-10">
      <Image src={"/icons/line-icon.svg"} alt={""} fill />
    </div>
    お問い合わせ
  </Link>
)

// export const UserBtn = () => {
//   const { data: session, status } = useSession();
//   const t = useTranslations();

//   const [ role, setRole ] = useState<"USER" | "ADMIN" | undefined>();
  
//   useEffect(() => {
//     if (session) {
//       getUserRole(session.user.email || "")
//       .then((role) => {
//         setRole(role);
//       });
//     }
//   }, [session]);

//   switch (status) {
//     case "loading":
//       return (<div className="skeleton w-24 h-8 opacity-20" />);
//     case "authenticated":
//       return (
//         <div className="relative w-10 h-10 cursor-pointer group ml-6"> 
//           <UserIcon />
//           <div className="absolute right-0 top-full bg-font divide-y px-3 py-2 divide-white/15 w-40
//                   shadow-lg z-50 break-keep
//                   invisible opacity-0 group-hover:visible group-hover:opacity-100
//                   transition-all duration-200">
//             <Link href={"/myInfo"} className="flex items-center gap-3 px-4 py-2 text-sm text-center text-background hover:font-extrabold"> 
//               <div className="relative w-6 h-6">
//                 <MyInfoIcon /> 
//               </div>
//               {t("header.myInfo").replaceAll(" ", "\u00A0")} 
//             </Link>
//             { role === "ADMIN" && 
//               <Link className="flex items-center gap-3 px-4 py-2 text-sm text-center text-background hover:font-extrabold" href={"/admin"}>
//                 <div className="relative w-6 h-6">
//                   <AdminIcon /> 
//                 </div>
//                 어드민
//               </Link>
//             }
//             <div className="flex items-center gap-3 px-4 py-2 text-sm text-center text-background hover:font-extrabold" onClick={() => signOut()}>
//               <div className="relative w-6 h-6">
//                 <LogoutIcon /> 
//               </div>
//               {t("header.logout").replaceAll(" ", "\u00A0")}
//             </div>
//           </div>
//         </div>
//       );
//     case "unauthenticated":
//       return (
//         <Link
//           href={"/auth/login"}
//           className="min-w-24 w-24 text-center p-3 bg-font border border-font text-background hover:bg-opacity-0 hover:font-bold hover:text-font transition-all duration-300"
//         >
//           {t("header.login")}
//         </Link>
//       );
//     default:
//       throw new Error("wrong status");
//   }
// }