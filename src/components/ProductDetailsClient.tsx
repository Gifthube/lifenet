"use client";

import { useTranslations } from "next-intl";
import { useCart } from "@/context/CartContext";
import { Product } from "@/data/products";
import { ShoppingCart, MessageCircle, ShieldCheck } from "lucide-react";

export default function ProductDetailsClient({ product, locale }: { product: Product, locale: string }) {
 const t = useTranslations("Product");
 const { addToCart } = useCart();

 const handleAddToCart = () => {
 addToCart({
 id: product.id,
 name: product.name,
 price: product.price,
 quantity: 1,
 image: product.image,
 });
 };

 const handleAskWhatsApp = () => {
 const waNumber = "+249 91 088 6698"; 
 const message = locale === "ar" 
 ? `مرحباً، أود الاستفسار عن المنتج:\n${product.name}\nالسعر: SDG ${product.price.toLocaleString()}`
 : `Hello, I would like to ask about:\n${product.name}\nPrice: SDG ${product.price.toLocaleString()}`;
 const encodedMessage = encodeURIComponent(message);
 window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, "_blank");
 };

 const statusColors = {
 inStock: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
 lowStock: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
 outOfStock: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
 };

 return (
 <div className="container px-4 py-12 mx-auto md:px-6">
 <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
 <div className="relative overflow-hidden bg-brand-surface-hover rounded-2xl ">
 <img src={product.image} alt={product.name} className="w-full h-auto object-cover mix-blend-multiply dark:mix-blend-screen" />
 </div>
 
 <div className="flex flex-col">
 <div className="mb-6">
 <span className="text-sm font-medium tracking-wider uppercase text-brand-text-muted">{product.brand}</span>
 <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
 {product.name}
 </h1>
 </div>
 
 <div className="flex items-center gap-4 mb-8">
 <span className="text-3xl font-bold text-brand-primary">
 SDG {product.price.toLocaleString()}
 </span>
 <span className={`px-3 py-1 text-sm font-medium rounded-md ${statusColors[product.stockStatus]}`}>
 {t(product.stockStatus)}
 </span>
 </div>
 
 <div className="flex flex-col gap-4 mb-8 sm:flex-row">
 <button 
 onClick={handleAddToCart}
 disabled={product.stockStatus === "outOfStock"}
 className="flex items-center justify-center flex-1 gap-2 px-6 py-4 text-white transition-colors rounded-xl bg-brand-primary hover:bg-brand-primary-hover font-medium disabled:opacity-50 disabled:cursor-not-allowed"
 >
 <ShoppingCart className="w-5 h-5" />
 {t("addToCart")}
 </button>
 <button 
 onClick={handleAskWhatsApp}
 className="flex items-center justify-center flex-1 gap-2 px-6 py-4 font-medium transition-colors border rounded-xl border-brand-border text-slate-700 hover:bg-brand-base dark:text-brand-text dark:hover:bg-brand-surface-hover"
 >
 <MessageCircle className="w-5 h-5" />
 {t("askOnWhatsApp")}
 </button>
 </div>
 
 <div className="p-4 mb-8 rounded-lg bg-brand-base /50 flex gap-3 items-center">
 <ShieldCheck className="w-6 h-6 text-brand-primary shrink-0" />
 <p className="text-sm text-brand-text-muted dark:text-brand-text-muted">
 {locale === 'ar' ? 'ضمان أصالة ومطابقة المواصفات. ضمان التبديل في حال وجود عيب مصنعي.' : 'Authenticity and specification matching guaranteed. Replacement warranty for manufacturing defects.'}
 </p>
 </div>
 
 {product.specs && (
 <div className="mt-auto border-t border-brand-border pt-8">
 <h2 className="text-lg font-semibold text-brand-text mb-4">
 {locale === 'ar' ? 'المواصفات التقنية' : 'Technical Specifications'}
 </h2>
 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
 {Object.entries(product.specs).map(([key, value]) => (
 <div key={key} className="flex flex-col pb-2 border-b border-slate-100 ">
 <span className="text-sm text-brand-text-muted">{key}</span>
 <span className="font-medium text-brand-text ">{value}</span>
 </div>
 ))}
 </div>
 </div>
 )}
 </div>
 </div>
 </div>
 );
}
