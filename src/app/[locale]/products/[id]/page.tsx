import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import ProductDetailsClient from '@/components/ProductDetailsClient';

export default async function ProductDetailsPage({ 
 params 
}: { 
 params: Promise<{ locale: string; id: string }> 
}) {
 const { id, locale } = await params;
 
 const product = products.find((p) => p.id === id);

 if (!product) {
 notFound();
 }

 return <ProductDetailsClient product={product} locale={locale} />;
}
