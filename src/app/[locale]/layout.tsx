import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppCartDrawer from "@/components/WhatsAppCartDrawer";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });

export const metadata: Metadata = {
 title: "LifeNET - Networking Solutions",
 description: "Reliable Networking Solutions for Sudan",
};

export default async function LocaleLayout({
 children,
 params
}: {
 children: React.ReactNode;
 params: Promise<{ locale: string }>;
}) {
 const { locale } = await params;

 if (!routing.locales.includes(locale as any)) {
 notFound();
 }
 
 const messages = await getMessages();
 const dir = locale === 'ar' ? 'rtl' : 'ltr';

 return (
 <html lang={locale} dir={dir}>
 <body
 className={`${inter.variable} ${cairo.variable} antialiased bg-brand-base text-brand-text ${locale === 'ar' ? 'font-cairo' : 'font-inter'}`}
 >
 <NextIntlClientProvider messages={messages}>
 <CartProvider>
 <div className="flex flex-col min-h-screen">
 <Header />
 <main className="flex-grow">{children}</main>
 <Footer />
 </div>
 <WhatsAppCartDrawer />
 </CartProvider>
 </NextIntlClientProvider>
 </body>
 </html>
 );
}
