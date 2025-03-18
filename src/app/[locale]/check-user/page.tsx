import { redirect } from "@/i18n/navigation";
import { auth } from "@/lib/auth"
import { log } from "console"
import { getLocale } from "next-intl/server";

export default async function CheckPage() {
  const session = await auth();
  const locale = await getLocale();
  
  if (!session) redirect({ locale: locale, href: "/" })

  const user = await prisma!.user.findUnique({ where: { email: session!.user.email!} })

  if (!user) redirect({ locale: locale, href: "/auth/login" });
  
  if (user!.isNewUser) {
    await prisma!.user.update({ 
      where: { email: session!.user.email! },
      data: { isNewUser: false }
    })
    redirect({ locale: locale, href: "/auth/signup/info" });
  }
  else {
    redirect({ locale: locale, href: "/" })
  }
}