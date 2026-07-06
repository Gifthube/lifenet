"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { useTransition } from "react";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
 const locale = useLocale();
 const router = useRouter();
 const pathname = usePathname();
 const [isPending, startTransition] = useTransition();

 const toggleLocale = () => {
 const nextLocale = locale === "en" ? "ar" : "en";
 startTransition(() => {
 router.replace(pathname, { locale: nextLocale });
 });
 };

 return (
 <button
 onClick={toggleLocale}
 disabled={isPending}
 className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-brand-surface-hover dark:hover:bg-brand-surface-hover disabled:opacity-50"
 >
 <Globe className="w-4 h-4" />
 <span className="hidden sm:inline">{locale === "en" ? "العربية" : "English"}</span>
 </button>
 );
}
