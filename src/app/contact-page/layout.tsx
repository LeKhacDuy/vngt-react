import type { Metadata } from 'next';
import JsonLd, { breadcrumbSchema } from '@/components/common/JsonLd';

export const metadata: Metadata = {
  title: { absolute: 'Liên Hệ — Vngroup Tourist' },
  description:
    'Liên hệ Vngroup Tourist để được tư vấn tour du lịch miễn phí. Hotline: 08.1800.2728 · 08.1800.9757. Văn phòng: 93/8 Phạm Văn Hai, Phường Tân Sơn Hoà, TP. Hồ Chí Minh.',
  alternates: { canonical: '/contact-page' },
  openGraph: {
    title: 'Liên Hệ | Vngroup Tourist',
    description:
      'Liên hệ ngay: 08.1800.2728. Tư vấn tour miễn phí 24/7. Văn phòng tại Phường Tân Sơn Hoà, TP. Hồ Chí Minh.',
    url: '/contact-page',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
        <>
            <JsonLd data={breadcrumbSchema([
                { name: 'Trang chủ', url: '/' },
                { name: 'Liên hệ', url: '/contact-page' },
            ])} />
            {children}
        </>
    );
}
