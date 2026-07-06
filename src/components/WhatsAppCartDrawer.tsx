"use client";

import { useTranslations } from "next-intl";
import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, Trash2, MessageCircle, ShoppingCart } from "lucide-react";
import Image from "next/image";

export default function WhatsAppCartDrawer() {
 const t = useTranslations("Cart");
 const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart } = useCart();

 if (!isCartOpen) return null;

 const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

 const handleOrder = () => {
 // Generate WhatsApp Message
 // WHATSAPP NUMBER PLACEHOLDER - replace with real one when provided
 const waNumber = "+249 91 088 6698"; 
 
 let message = "مرحباً LifeNET، أود طلب المنتجات التالية:\n\n";
 items.forEach((item) => {
 message += `- ${item.name} (الكمية: ${item.quantity})\n`;
 });
 message += `\nالمجموع: SDG ${total.toLocaleString()}`;
 
 const encodedMessage = encodeURIComponent(message);
 window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, "_blank");
 };

 return (
 <>
 <div 
 className="fixed inset-0 z-50 bg-brand-base/50 backdrop-blur-sm rtl:inset-0"
 onClick={() => setIsCartOpen(false)}
 />
 
 <div className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 z-50 w-full max-w-md bg-brand-surface shadow-xl flex flex-col animate-in slide-in-from-right rtl:slide-in-from-left sm:border-l rtl:sm:border-l-0 rtl:sm:border-r border-brand-border ">
 <div className="flex items-center justify-between p-4 border-b border-brand-border ">
 <h2 className="text-lg font-semibold text-brand-text ">{t("title")}</h2>
 <button 
 onClick={() => setIsCartOpen(false)}
 className="p-2 transition-colors rounded-full text-brand-text-muted hover:bg-brand-surface-hover dark:hover:bg-brand-surface-hover"
 >
 <X className="w-5 h-5" />
 </button>
 </div>

 <div className="flex-1 p-4 overflow-y-auto">
 {items.length === 0 ? (
 <div className="flex flex-col items-center justify-center h-full gap-4 text-brand-text-muted">
 <ShoppingCart className="w-12 h-12 opacity-20" />
 <p>{t("empty")}</p>
 </div>
 ) : (
 <div className="flex flex-col gap-6">
 {items.map((item) => (
 <div key={item.id} className="flex gap-4">
 <div className="relative w-20 h-20 overflow-hidden bg-brand-surface-hover rounded-lg shrink-0">
 <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
 </div>
 <div className="flex flex-col flex-1 gap-1">
 <h3 className="text-sm font-medium text-brand-text line-clamp-2">
 {item.name}
 </h3>
 <p className="text-sm font-bold text-brand-primary">
 SDG {item.price.toLocaleString()}
 </p>
 <div className="flex items-center justify-between mt-auto">
 <div className="flex items-center border rounded-md border-brand-border ">
 <button 
 onClick={() => updateQuantity(item.id, item.quantity - 1)}
 className="p-1 transition-colors hover:bg-brand-surface-hover dark:hover:bg-brand-surface-hover text-brand-text-muted dark:text-brand-text-muted"
 >
 <Minus className="w-4 h-4" />
 </button>
 <span className="w-8 text-sm text-center text-brand-text ">
 {item.quantity}
 </span>
 <button 
 onClick={() => updateQuantity(item.id, item.quantity + 1)}
 className="p-1 transition-colors hover:bg-brand-surface-hover dark:hover:bg-brand-surface-hover text-brand-text-muted dark:text-brand-text-muted"
 >
 <Plus className="w-4 h-4" />
 </button>
 </div>
 <button 
 onClick={() => removeFromCart(item.id)}
 className="p-1 text-red-500 transition-colors rounded hover:bg-red-50 dark:hover:bg-red-900/20"
 >
 <Trash2 className="w-4 h-4" />
 </button>
 </div>
 </div>
 </div>
 ))}
 </div>
 )}
 </div>

 {items.length > 0 && (
 <div className="p-4 border-t bg-brand-base border-brand-border ">
 <div className="flex items-center justify-between mb-4">
 <span className="font-medium text-brand-text-muted dark:text-brand-text-muted">{t("total")}</span>
 <span className="text-lg font-bold text-brand-text ">
 SDG {total.toLocaleString()}
 </span>
 </div>
 <button 
 onClick={handleOrder}
 className="flex items-center justify-center w-full gap-2 px-4 py-3 text-white transition-colors rounded-lg bg-[#25D366] hover:bg-[#128C7E] font-medium"
 >
 <MessageCircle className="w-5 h-5" />
 {t("orderViaWhatsApp")}
 </button>
 </div>
 )}
 </div>
 </>
 );
}
