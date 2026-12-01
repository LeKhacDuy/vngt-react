// src/components/common/JsonLd.tsx
// Inject JSON-LD structured data into <head> for rich results in Google

interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// --- Pre-built schema helpers ---

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vngrouptourist.vn';

/**
 * TravelAgency schema for the whole site. Contents as agreed on 01/12/2026
 * (contact details sheet from anh Benny); keep in step with vngrouptourist.com.
 * The sheet named /images/logo.png; the logo file on the site is logo-vngroup-tourist.png.
 */
export const travelAgencySchema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${siteUrl}/#organization`,
  name: 'Du lịch Vngroup Tourist',
  alternateName: 'Vngroup Tourist',
  legalName: 'CÔNG TY TNHH THƯƠNG MẠI - DỊCH VỤ VÀ DU LỊCH VNGROUP TOURIST',
  taxID: '0317723953',
  foundingDate: '2023',
  url: siteUrl,
  logo: `${siteUrl}/images/logo-vngroup-tourist.png`,
  email: 'info@vngrouptourist.com',
  telephone: ['+84818002728', '+84818009757', '+84931867376', '+84938322487'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '93/8 Phạm Văn Hai',
    addressLocality: 'Phường Tân Sơn Hoà',
    addressRegion: 'TP. Hồ Chí Minh',
    addressCountry: 'VN',
  },
  sameAs: [
    'https://vngrouptourist.com',
    'https://www.youtube.com/@vngrouptourist',
    'https://www.tiktok.com/@dulichvngrouptourist',
  ],
};

/** Tour detail schema */
export function tourSchema(tour: {
  name: string;
  description: string;
  image: string;
  slug: string;
  price: string;
  duration: number;
  destination: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.name,
    description: tour.description,
    image: tour.image,
    url: `${siteUrl}/tours/${tour.slug}`,
    touristType: 'Family, Couple, Group',
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: tour.duration,
    },
    offers: {
      '@type': 'Offer',
      price: tour.price.replace(/[^\d]/g, ''),
      priceCurrency: 'VND',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/tours/${tour.slug}`,
    },
    provider: {
      '@type': 'TravelAgency',
      name: 'Vngroup Tourist',
      url: siteUrl,
    },
  };
}

/**
 * BreadcrumbList — giúp Google hiện đường dẫn phân cấp dưới tiêu đề trong
 * kết quả tìm kiếm thay vì URL trần.
 *
 * Truyền vào theo thứ tự từ ngoài vào trong, ví dụ:
 *   [{ name: 'Trang chủ', url: '/' }, { name: 'Tour Quốc Tế', url: '/tours/international' }]
 */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.url === '/' ? '' : item.url}`,
    })),
  };
}
