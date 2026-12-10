import type { Metadata } from 'next';
import JsonLd, { breadcrumbSchema } from '@/components/common/JsonLd';

export const metadata: Metadata = {
  title: { absolute: 'Về Chúng Tôi — Vngroup Tourist' },
  description:
    'Tìm hiểu về Vngroup Tourist — công ty du lịch uy tín thành lập năm 2023 tại TP.HCM. Đội ngũ tâm huyết, giá trị cốt lõi TRUST và cam kết mang đến hành trình đẳng cấp.',
  alternates: { canonical: '/about-page' },
  openGraph: {
    title: 'Về Chúng Tôi | Vngroup Tourist',
    description:
      'Vngroup Tourist — thành lập 2023, 3000+ khách hàng tin tưởng. Đội ngũ chuyên nghiệp, tận tâm.',
    url: '/about-page',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
        <>
            <JsonLd data={breadcrumbSchema([
                { name: 'Trang chủ', url: '/' },
                { name: 'Về chúng tôi', url: '/about-page' },
            ])} />
            {children}
        </>
    );
}
