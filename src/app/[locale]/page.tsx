import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import TrustBar from '@/components/TrustBar';
import ProductCard from '@/components/ProductCard';
import { products, categories, brands } from '@/data/products';
import { ArrowRight, ArrowLeft, Wifi, Server, Radio, Cable, Laptop, Headphones, Tag } from 'lucide-react';

const IconMap: Record<string, any> = {
  Wifi,
  Server,
  Radio,
  Cable,
  Laptop,
  Headphones
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Home' });
  
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const highlightedCategory = products.filter(p => p.category === 'routers').slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Dubizzle Style Category Strip */}
      <section className="w-full bg-brand-surface border-b border-brand-border">
        <div className="container px-4 mx-auto md:px-6">
          <div className="flex items-center overflow-x-auto py-4 gap-6 no-scrollbar">
            {categories.map((category) => {
              const Icon = IconMap[category.iconName] || Tag;
              return (
                <Link 
                  key={category.id} 
                  href={`/products?category=${category.id}`}
                  className="flex flex-col items-center gap-2 min-w-[80px] text-brand-text-muted hover:text-brand-primary transition-colors group"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-base group-hover:bg-brand-primary/10 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium text-center whitespace-nowrap">
                    {locale === 'ar' ? category.nameAr : category.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Hero Section */}
      <section className="relative w-full py-20 bg-brand-base md:py-24 overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 opacity-20">
          <img src="https://placehold.co/1920x1080/0F172A/22D3EE?text=+" alt="Network Background" className="object-cover w-full h-full" />
        </div>
        <div className="container relative px-4 mx-auto md:px-6">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {t('heroTitle')}
            </h1>
            <p className="max-w-2xl text-lg text-brand-text sm:text-xl">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex items-center justify-center h-12 gap-2 px-8 text-sm font-medium transition-colors bg-brand-primary rounded-lg text-brand-base hover:bg-brand-primary-hover"
              >
                {t('shopNow')}
                {locale === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="w-full py-16 bg-brand-base">
          <div className="container px-4 mx-auto md:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-brand-text">
                {locale === 'ar' ? 'وصل حديثاً' : 'New Arrivals'}
              </h2>
              <Link href="/products" className="text-sm font-medium text-brand-primary hover:underline flex items-center gap-1">
                {locale === 'ar' ? 'عرض الكل' : 'View All'} 
                {locale === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="w-full py-16 bg-brand-surface border-y border-brand-border">
          <div className="container px-4 mx-auto md:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-brand-text">
                {locale === 'ar' ? 'الأكثر مبيعاً' : 'Best Sellers'}
              </h2>
              <Link href="/products" className="text-sm font-medium text-brand-primary hover:underline flex items-center gap-1">
                {locale === 'ar' ? 'عرض الكل' : 'View All'} 
                {locale === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Highlighted Category (Routers) */}
      {highlightedCategory.length > 0 && (
        <section className="w-full py-16 bg-brand-base">
          <div className="container px-4 mx-auto md:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-brand-text">
                {locale === 'ar' ? 'موزعات الشبكة (Routers)' : 'Top Routers'}
              </h2>
              <Link href="/products?category=routers" className="text-sm font-medium text-brand-primary hover:underline flex items-center gap-1">
                {locale === 'ar' ? 'عرض الكل' : 'View All'} 
                {locale === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {highlightedCategory.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Shop by Brand */}
      <section className="w-full py-16 bg-brand-surface border-t border-brand-border">
        <div className="container px-4 mx-auto md:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-brand-text">
              {locale === 'ar' ? 'تسوق حسب العلامة التجارية' : 'Shop by Brand'}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/products?q=${brand.id}`}
                className="flex items-center justify-center p-6 transition-colors border rounded-xl bg-brand-base border-brand-border hover:border-brand-primary group"
              >
                <span className="text-lg font-bold text-brand-text-muted group-hover:text-brand-primary transition-colors">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TrustBar />
    </div>
  );
}
