import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { MessageCircle } from "lucide-react";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
 const t = useTranslations("Navigation");
 const currentYear = new Date().getFullYear();

 return (
 <footer className="w-full py-12 mt-auto border-t bg-brand-base border-brand-border ">
 <div className="container grid grid-cols-1 gap-8 px-4 mx-auto md:grid-cols-3 md:px-6">
 <div>
 <span className="text-2xl font-bold tracking-tight text-brand-primary">
 Life<span className="text-brand-text ">NET</span>
 </span>
 <p className="mt-4 text-sm leading-relaxed text-brand-text-muted dark:text-brand-text-muted">
 Reliable networking solutions, hardware, and accessories. Genuine products with fast delivery across Sudan.
 </p>
 </div>
 
 <div className="flex flex-col gap-3">
 <h3 className="text-sm font-semibold text-brand-text ">Quick Links</h3>
 <Link href="/" className="text-sm text-brand-text-muted hover:text-brand-primary dark:text-brand-text-muted dark:hover:text-brand-primary">{t("home")}</Link>
 <Link href="/products" className="text-sm text-brand-text-muted hover:text-brand-primary dark:text-brand-text-muted dark:hover:text-brand-primary">{t("products")}</Link>
 <Link href="/about" className="text-sm text-brand-text-muted hover:text-brand-primary dark:text-brand-text-muted dark:hover:text-brand-primary">{t("about")}</Link>
 </div>

 <div className="flex flex-col gap-4">
 <h3 className="text-sm font-semibold text-brand-text ">Connect with us</h3>
 <div className="flex gap-4 text-brand-text-muted">
 <a href="#" className="hover:text-brand-primary transition-colors" aria-label="Facebook"><FaFacebook className="w-5 h-5" /></a>
 <a href="#" className="hover:text-brand-primary transition-colors" aria-label="Instagram"><FaInstagram className="w-5 h-5" /></a>
 <a href="#" className="hover:text-brand-primary transition-colors" aria-label="X (Twitter)"><FaXTwitter className="w-5 h-5" /></a>
 <a href="#" className="hover:text-brand-primary transition-colors" aria-label="WhatsApp"><MessageCircle className="w-5 h-5" /></a>
 </div>
 <p className="text-xs text-brand-text-muted dark:text-brand-text-muted mt-4">
 &copy; {currentYear} LifeNET. All rights reserved.
 </p>
 </div>
 </div>
 </footer>
 );
}
