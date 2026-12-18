import { getAllProducts, getAllPartners, getAllCategories } from '@/lib/productsData';

export const dynamic = 'force-static';

const BASE_URL = 'https://www.swaatienterprises.com';

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/products/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/partners/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/projects/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/services/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/about/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/quote/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/contact/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const categoryRoutes = getAllCategories().map((cat) => ({
    url: `${BASE_URL}/products/${cat.slug}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const partnerRoutes = getAllPartners().map((partner) => ({
    url: `${BASE_URL}/partners/${partner.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const productRoutes = getAllProducts().map((product) => {
    const catSlug = product.categorySlug || 'general';
    return {
      url: `${BASE_URL}/products/${catSlug}/${product.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...partnerRoutes, ...productRoutes];
}
