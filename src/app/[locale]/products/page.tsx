import { getTranslations } from 'next-intl/server';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Fuse from 'fuse.js';

export default async function ProductsPage({ params, searchParams }: { 
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Navigation' });
  const search = await searchParams;
  const categoryFilter = search.category as string | undefined;
  const q = search.q as string | undefined;

  let filteredProducts = products;
  if (categoryFilter) {
    filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
  }
  
  if (q) {
    const fuse = new Fuse(filteredProducts, {
      keys: ['name', 'brand', 'category'],
      threshold: 0.4,
      ignoreLocation: true,
    });
    const results = fuse.search(q);
    filteredProducts = results.map(result => result.item);
  }

  return (
    <div className="container px-4 py-12 mx-auto md:px-6">
      <div className="flex flex-col items-start gap-4 mb-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-text">
            {t('products')} {categoryFilter && `- ${categories.find(c => c.id === categoryFilter)?.[locale === 'ar' ? 'nameAr' : 'name']}`}
          </h1>
          <p className="mt-2 text-brand-text-muted">
            {locale === 'ar' ? 'تصفح جميع معدات الشبكات والملحقات' : 'Browse all networking equipment and accessories'}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-medium text-brand-text-muted">
            {locale === 'ar' ? 'لا توجد منتجات مطابقة' : 'No products found'}
          </p>
        </div>
      )}
    </div>
  );
}
