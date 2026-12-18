import Link from 'next/link';
import { getAllPartners } from '@/lib/productsData';

export const metadata = {
  title: 'Partners - Swaati Enterprises',
  description:
    'We are authorised distributors and channel partners for leading brands serving the construction, waterproofing, repair and speciality solutions industry.',
  alternates: {
    canonical: '/partners/',
  },
  openGraph: {
    title: 'Partners - Swaati Enterprises',
    description:
      'We are authorised distributors and channel partners for leading brands serving the construction, waterproofing, repair and speciality solutions industry.',
    url: '/partners/',
  },
};

const partnerLogoScale = {
  'fosroc': 'scale-[0.9] md:scale-100 md:group-hover:scale-105',
  'dr-fixit': 'scale-[0.9] md:scale-105 md:group-hover:scale-110',
  'sika': 'scale-[0.95] md:scale-105 md:group-hover:scale-110',
  'penetron': 'scale-[2.35] md:scale-100 md:group-hover:scale-105',
  'stp-ltd': 'scale-[0.95] md:scale-100 md:group-hover:scale-105',
  'cico': 'scale-[1.15] md:scale-100 md:group-hover:scale-105',
  'mc-bauchemie': 'scale-[1.25] md:scale-100 md:group-hover:scale-105',
  'apcotex-industries': 'scale-[2.15] md:scale-125 md:group-hover:scale-[1.3]',
  'kemper': 'scale-[1.85] md:scale-125 md:group-hover:scale-[1.3]',
  'myk-arment': 'scale-[1.85] md:scale-125 md:group-hover:scale-[1.3]',
  'constro-link': 'scale-[2.5] md:scale-125 md:group-hover:scale-[1.3]',
  'non-woven-geotextiles': 'scale-[1.8] md:scale-100 md:group-hover:scale-105',
  'reliance-recron-fiber': 'scale-[1.4] md:scale-125 md:group-hover:scale-[1.3]',
  'relience-recron-fiber': 'scale-[1.4] md:scale-125 md:group-hover:scale-[1.3]',
  'sunanda': 'scale-[1.85] md:scale-100 md:group-hover:scale-105',
  'kwickfix-industries-pvt-ltd': 'scale-[1.15] md:scale-100 md:group-hover:scale-105',
  'kangaroo-and-maris-polymers': 'scale-[1.75] md:scale-100 md:group-hover:scale-105',
  'kangaroo-maris-polymers': 'scale-[1.75] md:scale-100 md:group-hover:scale-105',
  'alfashield-polymers': 'scale-[1.8] md:scale-100 md:group-hover:scale-105',
  'sp-concare': 'scale-[1.35] md:scale-100 md:group-hover:scale-105',
  'kerapoxy': 'scale-100 md:scale-110 md:group-hover:scale-[1.15]',
};

export default function PartnersPage() {
  const partners = getAllPartners();

  return (
    <>
      {/* Partners Page Header */}
      <section className="relative w-full overflow-hidden bg-[#0c285e] text-white">
        {/* Full-Bleed Architectural Chain-Link Background */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img
            src="/images/SwaatiEnterprises_PartnerPage_HeroBanner.webp"
            alt="Carved concrete link emblem representing brand partnerships"
            className="w-full h-full object-cover object-[12%_center] md:object-[18%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#071a44]/95 via-[#0a2356]/84 to-[#0a2356]/20 md:from-[#0b275c]/80 md:via-[#0b275c]/35 lg:from-[#0b275c]/25 lg:via-transparent md:to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 min-h-[196px] min-[375px]:min-h-[208px] sm:min-h-[224px] md:min-h-[304px] lg:min-h-[344px] xl:min-h-[376px] 2xl:min-h-[410px] flex items-center py-5 md:py-8">
          <div className="w-full ml-auto max-w-[65%] min-[375px]:max-w-[63%] sm:max-w-[54%] md:max-w-[48%] lg:max-w-[45%] text-left">
            <h1 className="text-[20px] min-[375px]:text-[22px] sm:text-[32px] md:text-4xl lg:text-[44px] xl:text-5xl font-bold text-white leading-[1.15] tracking-tight mb-1.5 sm:mb-3 md:mb-4 drop-shadow-[0_1px_2px_rgba(6,10,46,0.45)] md:drop-shadow-none">
              A Network of
              <br className="md:hidden" />{' '}
              <span className="text-[#7cc4ff]">Trusted Brands.</span>
            </h1>
            <p className="text-[12.5px] min-[375px]:text-[13px] sm:text-[15px] md:text-base lg:text-lg text-slate-100/95 md:text-slate-100/90 leading-[1.38] md:leading-relaxed max-w-lg font-normal">
              Authorised partnerships that give you access to high-performance, certified construction solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Grid: Exactly 4 Columns on Desktop, 2 on Tablet, 1 on Mobile */}
      <section className="pt-5 pb-10 md:pt-8 md:pb-16 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="sr-only">Authorised Brand Partners</h2>
          {/* 4-COLUMN DESKTOP GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-6">
            {partners.map((partner, index) => (
              <Link
                key={partner.slug}
                href={`/partners/${partner.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.06)] md:shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-royal-300"
              >
                <div>
                  {/* A. Prominent Company Logo Area (compact uniform mobile box, larger on tablet/desktop) */}
                  <div className="relative w-full h-[94px] md:h-36 lg:h-40 bg-slate-50/70 group-hover:bg-white flex items-center justify-center px-5 py-2.5 md:p-4 border-b border-slate-100 transition-colors overflow-hidden">
                    <img
                      src={partner.image}
                      alt={`${partner.name} Logo`}
                      loading={index < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                      className={`w-full h-full max-h-[74px] max-w-[82%] md:max-h-28 lg:max-h-32 md:max-w-[85%] object-contain transition-transform duration-300 ${partnerLogoScale[partner.slug] || 'scale-[0.9] md:scale-100'}`}
                    />
                  </div>

                  {/* B. Partner Information */}
                  <div className="px-4 py-3 md:p-6">
                    <h3 className="text-[15.5px] min-[375px]:text-base md:text-lg font-bold text-slate-900 mb-1 md:mb-1.5 group-hover:text-royal-600 transition-colors leading-snug">
                      {partner.name}
                    </h3>

                    <p className="text-[12.5px] md:text-xs text-slate-500 md:line-clamp-2 leading-relaxed">
                      {partner.categories.join(', ')}
                    </p>
                  </div>
                </div>

                {/* C. Card Footer */}
                <div className="px-4 py-2.5 md:px-6 md:py-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs bg-slate-50/50 md:bg-slate-50/40 group-hover:bg-transparent transition-colors">
                  <span className="font-semibold text-slate-600">
                    {partner.productCount} {partner.productCount === 1 ? 'Product' : 'Products'}
                  </span>
                  <span className="text-royal-600 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 whitespace-nowrap">
                    <span>View Partner</span>
                    <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-royal-700 to-royal-900 rounded-2xl p-6 sm:p-10 lg:p-12 text-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
              Looking for a Specific Brand or Specification?
            </h2>
            <p className="text-royal-200 text-sm sm:text-base mb-6 sm:mb-8 max-w-2xl mx-auto">
              We supply original materials with complete manufacturer test reports and technical support.
            </p>
            <a
              href="https://wa.me/919371755337?text=Hello%20Swaati%20Enterprises%2C%20I%20would%20like%20to%20get%20a%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-royal-700 px-8 py-3.5 sm:py-4 rounded-lg font-semibold hover:bg-royal-50 transition-all inline-block shadow-lg w-full sm:w-auto text-center"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
