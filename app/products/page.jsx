import { getAllProducts, getAllPartners, getAllCategories } from '@/lib/productsData';
import ProductsCatalogueClient from '@/components/ProductsCatalogueClient';

export const metadata = {
  title: 'Products Catalogue - Swaati Enterprises',
  description:
    'Search and browse 165+ certified construction chemicals, waterproofing systems, grouts, and engineering solutions from leading manufacturers.',
  alternates: {
    canonical: '/products/',
  },
  openGraph: {
    title: 'Products Catalogue - Swaati Enterprises',
    description:
      'Search and browse 165+ certified construction chemicals, waterproofing systems, grouts, and engineering solutions from leading manufacturers.',
    url: '/products/',
  },
};

export default function ProductsPage() {
  const allProducts = getAllProducts();
  const allPartners = getAllPartners();
  const allCategories = getAllCategories();

  return (
    <>
      {/* Unified Products Hero + Catalogue */}
      <ProductsCatalogueClient
        initialProducts={allProducts}
        initialPartners={allPartners}
        initialCategories={allCategories}
      />

      {/* Technical Support CTA */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-royal-700 to-royal-900 rounded-2xl p-6 sm:p-10 lg:p-12 text-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
              Need Technical Guidance for Product Selection?
            </h2>
            <p className="text-royal-200 text-sm sm:text-base mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              Our engineering and technical team is available to assist you with material recommendations, compatibility, and site solutions.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <a
                href="https://wa.me/919371755337?text=Hello%20Swaati%20Enterprises%2C%20I%20would%20like%20to%20get%20a%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-royal-700 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold hover:bg-royal-50 transition-all inline-block shadow-lg text-center w-full sm:w-auto"
              >
                Contact Technical Team
              </a>
              <a
                href="tel:+919370011133"
                className="border-2 border-white text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-royal-700 transition-all inline-block text-center w-full sm:w-auto"
              >
                Call +91 93700 11133
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
