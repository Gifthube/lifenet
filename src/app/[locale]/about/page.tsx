import { getTranslations } from 'next-intl/server';
import { ShieldCheck, Truck } from 'lucide-react';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
 const { locale } = await params;
 const t = await getTranslations({ locale, namespace: 'Navigation' });

 return (
 <div className="container px-4 py-12 mx-auto md:px-6 md:py-20">
 <div className="max-w-3xl mx-auto space-y-12">
 <div className="text-center">
 <h1 className="text-4xl font-bold tracking-tight text-brand-text sm:text-5xl">
 {locale === 'ar' ? 'من نحن' : 'About Us'}
 </h1>
 <p className="mt-4 text-lg text-brand-text-muted dark:text-brand-text-muted">
 {locale === 'ar' 
 ? 'مؤسسة رائدة في تقديم حلول شبكات الإنترنت والمعدات المتقدمة في السودان.' 
 : 'A leading provider of internet networking solutions and advanced equipment in Sudan.'}
 </p>
 </div>

 <div className="relative w-full overflow-hidden bg-brand-surface-hover rounded-2xl ">
 <img src="https://placehold.co/1200x675/0F172A/22D3EE?text=LifeNET+Team+Photo+Placeholder" alt="LifeNET Team" className="w-full h-auto object-cover mix-blend-multiply dark:mix-blend-screen" />
 </div>

 <div className="space-y-6 text-brand-text-muted dark:text-brand-text">
 <h2 className="text-2xl font-bold text-brand-text ">
 {locale === 'ar' ? 'قصتنا' : 'Our Story'}
 </h2>
 <p>
 {locale === 'ar' 
 ? 'تأسست LifeNET بهدف سد الفجوة في سوق أجهزة الشبكات عالي الجودة في السودان. من خلال العمل الوثيق مع أفضل العلامات التجارية مثل MikroTik و Cisco و Ubiquiti، نضمن حصول الشركات والمنازل على معدات شبكات أصلية وموثوقة.'
 : 'LifeNET was founded with the goal of bridging the gap in the high-quality networking hardware market in Sudan. By working closely with top brands like MikroTik, Cisco, and Ubiquiti, we ensure that businesses and homes have access to genuine and reliable networking equipment.'}
 </p>
 <p>
 {locale === 'ar'
 ? 'نحن نفهم التحديات المحلية، ولذلك نعتمد على تجربة طلب سريعة ومباشرة عبر الواتساب لتوفير أسهل طريقة للتواصل، والدعم الفني، وطلب المنتجات بدون الحاجة لبوابات دفع إلكترونية معقدة.'
 : 'We understand local challenges, which is why we rely on a fast and direct ordering experience via WhatsApp to provide the easiest way to communicate, receive technical support, and order products without the need for complex payment gateways.'}
 </p>
 </div>

 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
 <div className="p-6 bg-brand-surface border rounded-xl border-brand-border flex flex-col gap-3 hover:shadow-md transition-shadow">
 <ShieldCheck className="w-8 h-8 text-brand-primary" />
 <h3 className="text-lg font-bold text-brand-text ">
 {locale === 'ar' ? 'الجودة الأصيلة' : 'Authentic Quality'}
 </h3>
 <p className="text-sm text-brand-text-muted dark:text-brand-text-muted">
 {locale === 'ar' ? 'جميع منتجاتنا أصلية 100% مع ضمان مباشر.' : 'All our products are 100% genuine with a direct warranty.'}
 </p>
 </div>
 <div className="p-6 bg-brand-surface border rounded-xl border-brand-border flex flex-col gap-3 hover:shadow-md transition-shadow">
 <Truck className="w-8 h-8 text-brand-primary" />
 <h3 className="text-lg font-bold text-brand-text ">
 {locale === 'ar' ? 'توصيل سريع' : 'Fast Delivery'}
 </h3>
 <p className="text-sm text-brand-text-muted dark:text-brand-text-muted">
 {locale === 'ar' ? 'نحن نوفر خدمة التوصيل السريع داخل السودان للوصول لعملائنا حيثما كانوا.' : 'We provide fast delivery inside Sudan to reach our customers wherever they are.'}
 </p>
 </div>
 </div>

 </div>
 </div>
 );
}
