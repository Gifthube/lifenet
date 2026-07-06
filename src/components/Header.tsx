"use client";

import { Link, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import LanguageToggle from "./LanguageToggle";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const t = useTranslations("Navigation");
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { items, setIsCartOpen } = useCart();

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
      setSearchQuery("");
    }
  };

  const links = [
    { href: "/", label: t("home") },
    { href: "/products", label: t("products") },
    { href: "/about", label: t("about") },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-surface/80 backdrop-blur-md border-b border-brand-border">
      <div className="container flex items-center justify-between h-16 px-4 mx-auto md:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl font-bold tracking-tight text-brand-primary">
            Life<span className="text-brand-text">NET</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 mx-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-text-muted hover:text-brand-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center flex-1 max-w-sm mx-4">
          <form onSubmit={handleSearch} className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-9 pl-4 pr-10 text-sm bg-brand-base border border-brand-border rounded-full text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            />
            <button type="submit" className="absolute right-0 top-0 h-full px-3 text-brand-text-muted hover:text-brand-primary flex items-center justify-center rtl:right-auto rtl:left-0">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <LanguageToggle />
          
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-brand-text-muted transition-colors rounded-md hover:bg-brand-surface-hover hover:text-brand-primary"
            aria-label={t("cart")}
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-brand-base bg-brand-primary rounded-full">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={toggleMobileMenu}
            className="p-2 md:hidden text-brand-text-muted hover:bg-brand-surface-hover rounded-md transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-brand-border bg-brand-surface p-4 animate-in slide-in-from-top-4">
          <form onSubmit={handleSearch} className="relative w-full mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-10 pl-4 pr-10 text-sm bg-brand-base border border-brand-border rounded-full text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            />
            <button type="submit" className="absolute right-0 top-0 h-full px-4 text-brand-text-muted hover:text-brand-primary flex items-center justify-center rtl:right-auto rtl:left-0">
              <Search className="w-4 h-4" />
            </button>
          </form>
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-medium text-brand-text-muted hover:text-brand-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
