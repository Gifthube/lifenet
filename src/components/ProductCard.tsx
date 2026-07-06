"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
 const t = useTranslations("Product");
 const { addToCart } = useCart();

 const handleAddToCart = (e: React.MouseEvent) => {
 e.preventDefault(); // Prevent navigating when clicking add to cart
 addToCart({
 id: product.id,
 name: product.name,
 price: product.price,
 quantity: 1,
 image: product.image,
 });
 };

 const statusColors = {
 inStock: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
 lowStock: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
 outOfStock: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
 };

 return (
 <Link href={`/products/${product.id}`} className="group flex flex-col overflow-hidden transition-all bg-brand-surface border rounded-xl hover:shadow-lg border-brand-border ">
 <div className="relative overflow-hidden bg-brand-surface-hover ">
 <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-10">
 <span className={`px-2 py-1 text-xs font-medium rounded-md ${statusColors[product.stockStatus]}`}>
 {t(product.stockStatus)}
 </span>
 </div>
 <img src={product.image} alt={product.name} className="w-full h-auto object-cover mix-blend-multiply dark:mix-blend-screen transition-transform duration-300 group-hover:scale-105" />
 </div>
 <div className="flex flex-col flex-1 p-5">
 <span className="text-xs font-medium tracking-wider uppercase text-brand-text-muted mb-1">{product.brand}</span>
 <h3 className="text-base font-semibold text-brand-text line-clamp-2 mb-2 group-hover:text-brand-primary transition-colors">
 {product.name}
 </h3>
 <div className="mt-auto flex items-center justify-between">
 <span className="text-lg font-bold text-brand-primary">SDG {product.price.toLocaleString()}</span>
 <button 
 onClick={handleAddToCart}
 disabled={product.stockStatus === "outOfStock"}
 className="flex items-center justify-center w-10 h-10 transition-colors rounded-full bg-brand-surface-hover text-brand-text-muted hover:bg-brand-primary hover:text-white dark:text-brand-text dark:hover:bg-brand-primary dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
 aria-label={t("addToCart")}
 >
 <ShoppingCart className="w-5 h-5" />
 </button>
 </div>
 </div>
 </Link>
 );
}
