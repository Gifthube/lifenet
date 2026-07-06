"use client";

import { useTranslations } from "next-intl";
import { ShieldCheck, MessageCircle, Truck, BadgeCheck } from "lucide-react";

export default function TrustBar() {
 const t = useTranslations("TrustBar");

 const items = [
 { icon: BadgeCheck, label: t("authentic") },
 { icon: MessageCircle, label: t("fastResponse") },
 { icon: ShieldCheck, label: t("warranty") },
 { icon: Truck, label: t("fastDelivery") },
 ];

 return (
 <div className="w-full py-8 bg-brand-primary/10 border-y border-brand-primary/20">
 <div className="container px-4 mx-auto md:px-6">
 <div className="grid grid-cols-2 gap-6 md:grid-cols-4 sm:gap-8">
 {items.map((item, index) => (
 <div key={index} className="flex flex-col items-center text-center gap-3">
 <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-primary/20 text-brand-primary">
 <item.icon className="w-6 h-6" />
 </div>
 <span className="text-sm font-medium text-brand-text ">
 {item.label}
 </span>
 </div>
 ))}
 </div>
 </div>
 </div>
 );
}
