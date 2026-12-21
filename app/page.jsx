import Link from 'next/link';
import ProductSearch from '@/components/ProductSearch';
import ProductFinderPill from '@/components/ProductFinderPill';
import { getAllPartners } from '@/lib/productsData';

export const metadata = {
  title: 'Swaati Enterprises - Construction Chemical & Engineering Solutions',
  description: 'Trusted partner for Waterproofing Systems, Concrete Admixtures, Epoxy Flooring, Structural Repair and Industrial Solutions.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Swaati Enterprises - Construction Chemical & Engineering Solutions',
    description: 'Trusted partner for Waterproofing Systems, Concrete Admixtures, Epoxy Flooring, Structural Repair and Industrial Solutions.',
    url: '/',
  },
};

const partnerLogoScaleMap = {
  'fosroc': 'scale-100',
  'dr-fixit': 'scale-105',
  'sika': 'scale-105',
  'penetron': 'scale-110',
  'stp-ltd': 'scale-110',
  'cico': 'scale-110',
  'mc-bauchemie': 'scale-110',
  'apcotex-industries': 'scale-115',
  'kemper': 'scale-115',
  'myk-arment': 'scale-115',
  'constro-link': 'scale-115',
  'non-woven-geotextiles': 'scale-110',
  'reliance-recron-fiber': 'scale-115',
  'sunanda': 'scale-110',
  'kwickfix-industries-pvt-ltd': 'scale-110',
  'kangaroo-and-maris-polymers': 'scale-110',
  'alfashield-polymers': 'scale-110',
  'sp-concare': 'scale-110',
  'kerapoxy': 'scale-100',
};

export default function HomePage() {
  const partnerList = getAllPartners().filter(
    (p) => p.slug !== 'others' && p.slug !== 'other-variety'
  );

  const solutions = [
    {
      name: 'Waterproofing Systems',
      link: '/products/waterproofing',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      ),
      desc: 'Waterproofing solutions designed to prevent leakage and moisture damage in buildings. Used for terraces, basements, water tanks, bathrooms, podium slabs and foundations.',
    },
    {
      name: 'Concrete Admixtures',
      link: '/products/concrete-admixtures',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      ),
      desc: 'Admixtures that improve concrete workability, strength and long-term durability. Widely used in ready-mix plants, commercial buildings and infrastructure projects.',
    },
    {
      name: 'Flooring & Surface Hardening',
      link: '/products/flooring-and-surface-hardening',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      ),
      desc: 'Seamless, high-strength floor hardeners and leveling compounds for industrial and commercial environments.',
    },
    {
      name: 'Structural Repair',
      link: '/products/structural-repair',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      ),
      desc: 'Repair solutions for damaged concrete structures. Includes repair mortars, bonding agents, micro-concretes and strengthening technologies.',
    },
    {
      name: 'Grouts & Anchors',
      link: '/products/grouts',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
        />
      ),
      desc: 'Precision grouting and anchoring products used for machinery foundations and structural fixing with high load transfer.',
    },
    {
      name: 'Geotextiles & Reinforcement',
      link: '/products/geotextiles',
      icon: (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </>
      ),
      desc: 'Non-woven geotextiles and synthetic micro-fibers engineered for filtration, drainage, separation, and crack reduction.',
    },
  ];

  const whyChooseUs = [
    {
      title: 'Technical Expertise',
      desc: 'Our team helps clients choose the right materials and application methods for their specific project needs.',
    },
    {
      title: 'Proven Products',
      desc: 'We supply certified products that are widely used across construction and infrastructure projects.',
    },
    {
      title: 'Site Support',
      desc: 'Technical guidance helps ensure proper application and long-term performance.',
    },
    {
      title: 'Reliable Supply',
      desc: 'Strong vendor network ensures consistent product availability.',
    },
    {
      title: 'Complete Solutions',
      desc: 'From waterproofing to structural repair, we provide a full range of construction chemical solutions.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white pb-0">
        {/* Full-width Hero Background Image Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/images/swaati-enterprises-hero-img.webp"
            alt="Swaati Enterprises Hero"
            className="w-full h-full object-cover object-[78%_center] sm:object-[82%_center] lg:object-[88%_42%] 2xl:object-[88%_34%]"
          />
          {/* Subtle blue gradient overlay on text side for crisp legibility while keeping building bright */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070d2b]/95 via-[#070d2b]/75 sm:via-[#070d2b]/55 lg:via-[#070d2b]/35 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070d2b]/90 via-transparent to-[#070d2b]/30 pointer-events-none lg:hidden" />
        </div>

        {/* Main Hero Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 pt-7 sm:pt-10 lg:pt-[60px] pb-7 sm:pb-9 lg:pb-10 2xl:min-h-[450px] 2xl:flex 2xl:items-center 2xl:py-16">
          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-center">
            
            {/* Left-side Hero Content - Refined, airy typography ~15-20% smaller */}
            <div className="lg:col-span-7 flex flex-col justify-center animate-fade-in text-left">
              {/* Small Eyebrow */}
              <div className="mb-2 sm:mb-3">
                <span className="inline-block text-[9.5px] min-[375px]:text-[10.5px] sm:text-[11px] font-semibold tracking-[0.13em] sm:tracking-[0.18em] uppercase text-royal-200 leading-snug">
                  CONSTRUCTION CHEMICALS &amp; ENGINEERING SOLUTIONS
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-[26px] min-[375px]:text-[28px] sm:text-4xl lg:text-5xl font-bold text-white leading-[1.16] tracking-tight mb-3 sm:mb-4" id="hero-headline">
                Trusted brands<br />for stronger builds.
              </h1>

              {/* Supporting Text - Balanced two-line wrapping */}
              <p className="text-sm sm:text-base text-royal-100/90 leading-relaxed max-w-md mb-0 font-normal" id="hero-subtext">
                Swaati Enterprises distributes construction chemical products from leading manufacturers.
              </p>
            </div>

            {/* Right-side 2x2 Statistics Grid - Visually balanced with smaller left content */}
            <div className="lg:col-span-5 animate-fade-in delay-100 w-full mt-1 lg:mt-0">
              <div className="grid grid-cols-2 auto-rows-fr gap-2.5 sm:gap-4 lg:gap-5 w-full">
                {/* Stat Card 1 */}
                <div className="bg-[#070d2b]/65 hover:bg-[#070d2b]/80 backdrop-blur-md border border-white/15 hover:border-royal-400/40 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 flex flex-col justify-center min-h-[84px] sm:min-h-[96px] lg:min-h-[118px] h-full group">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-none mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform origin-left">
                    165+
                  </div>
                  <div className="text-xs sm:text-sm text-royal-200 font-medium leading-snug">
                    Products
                  </div>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-[#070d2b]/65 hover:bg-[#070d2b]/80 backdrop-blur-md border border-white/15 hover:border-royal-400/40 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 flex flex-col justify-center min-h-[84px] sm:min-h-[96px] lg:min-h-[118px] h-full group">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-none mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform origin-left">
                    6,500+
                  </div>
                  <div className="text-xs sm:text-sm text-royal-200 font-medium leading-snug">
                    Projects Completed
                  </div>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-[#070d2b]/65 hover:bg-[#070d2b]/80 backdrop-blur-md border border-white/15 hover:border-royal-400/40 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 flex flex-col justify-center min-h-[84px] sm:min-h-[96px] lg:min-h-[118px] h-full group">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-none mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform origin-left">
                    20+
                  </div>
                  <div className="text-xs sm:text-sm text-royal-200 font-medium leading-snug">
                    Years of Experience
                  </div>
                </div>

                {/* Stat Card 4 */}
                <div className="bg-[#070d2b]/65 hover:bg-[#070d2b]/80 backdrop-blur-md border border-white/15 hover:border-royal-400/40 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 flex flex-col justify-center min-h-[84px] sm:min-h-[96px] lg:min-h-[118px] h-full group">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-none mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform origin-left">
                    15+
                  </div>
                  <div className="text-xs sm:text-sm text-royal-200 font-medium leading-snug">
                    Renowned Manufacturers
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Full-Width Light Manufacturer Network Section - Directly Below Hero */}
      <section className="w-full bg-[#f8fafc] border-y border-slate-200/80 py-6 sm:py-9 overflow-hidden relative">
        {/* Section Header: Centered title with horizontal divider lines */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-4 sm:mb-6">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div className="h-[1px] bg-slate-300/80 flex-1 max-w-[100px] sm:max-w-[220px]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-widest text-slate-500 uppercase whitespace-nowrap">
              OUR MANUFACTURER NETWORK
            </span>
            <div className="h-[1px] bg-slate-300/80 flex-1 max-w-[100px] sm:max-w-[220px]" />
          </div>
        </div>

        {/* Moving Marquee Track Container (Right to Left) */}
        <div className="relative w-full overflow-hidden flex items-center py-1">
          {/* Subtle Edge Fades for Smooth Infinite Entrance/Exit */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-[#f8fafc] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-[#f8fafc] to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div className="animate-marquee-left shrink-0 flex items-center gap-4 sm:gap-6 lg:gap-7 pr-4 sm:pr-6 lg:pr-7 min-w-full">
            {/* Sequence Copy 1 */}
            {partnerList.map((partner, index) => (
              <Link
                key={`hero-partner-1-${partner.slug}-${index}`}
                href={`/partners/${partner.slug}`}
                className="bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-slate-300 rounded-xl px-3 sm:px-4 py-2 flex items-center justify-center shrink-0 h-[54px] sm:h-[64px] lg:h-[70px] w-[124px] sm:w-[152px] transition-all duration-300 hover:scale-105 shadow-sm hover:shadow overflow-hidden"
                title={partner.name}
              >
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-[34px] sm:max-h-[42px] lg:max-h-[46px] w-auto max-w-full object-contain opacity-100 filter-none transition-transform ${partnerLogoScaleMap[partner.slug] || 'scale-100'}`}
                />
              </Link>
            ))}

            {/* Sequence Copy 2 (for seamless infinite loop) */}
            {partnerList.map((partner, index) => (
              <Link
                key={`hero-partner-2-${partner.slug}-${index}`}
                href={`/partners/${partner.slug}`}
                className="bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-slate-300 rounded-xl px-3 sm:px-4 py-2 flex items-center justify-center shrink-0 h-[54px] sm:h-[64px] lg:h-[70px] w-[124px] sm:w-[152px] transition-all duration-300 hover:scale-105 shadow-sm hover:shadow overflow-hidden"
                title={partner.name}
              >
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-[34px] sm:max-h-[42px] lg:max-h-[46px] w-auto max-w-full object-contain opacity-100 filter-none transition-transform ${partnerLogoScaleMap[partner.slug] || 'scale-100'}`}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Search & Quick Finder Section */}
      <section className="py-8 sm:py-12 bg-white relative z-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="bg-[#f5f6fc] border border-[#dfe3f4] rounded-2xl p-5 sm:p-8 lg:p-11 shadow-[0_4px_24px_-4px_rgba(30,42,143,0.06)] text-center">
            <ProductFinderPill />

            <h2 className="text-2xl min-[375px]:text-[26px] sm:text-3xl lg:text-[2.125rem] font-bold tracking-tight leading-tight text-slate-900 mb-2.5 sm:mb-3">
              Find the <span className="text-royal-600">Right Product</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-[1.02rem] max-w-[600px] mx-auto mb-6 sm:mb-7 leading-relaxed">
              Search construction chemicals, waterproofing solutions, grouts and partner brands.
            </p>

            {/* Prominent Search Bar with Manufacturer & Category Filters */}
            <div className="max-w-[744px] mx-auto sm:px-9 mb-5 sm:mb-6 text-left">
              <ProductSearch
                placeholder="Search by product name, brand or application..."
                showFilters={true}
                showDirectResults={true}
                showSearchArrow={true}
              />
            </div>

            {/* Quick Explore Tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-1 text-xs sm:text-[13px]">
              <span className="w-full sm:w-auto text-slate-500 font-medium mb-0.5 sm:mb-0 sm:mr-0.5">Quick categories:</span>
              <Link
                href="/products?category=Waterproofing"
                className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white hover:bg-royal-50 text-slate-700 hover:text-royal-700 px-3 sm:px-3.5 py-2 rounded-lg border border-[#dce0f2] hover:border-royal-300 shadow-[0_1px_2px_rgba(30,42,143,0.04)] font-medium transition-colors duration-200 motion-reduce:transition-none"
              >
                <svg
                  width="16"
                  height="16"
                  className="w-4 h-4 text-royal-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                    d="M12 3.2c0 0-6 6.4-6 10.6a6 6 0 0012 0C18 9.6 12 3.2 12 3.2z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeWidth="1.6"
                    d="M9.5 14.3a2.7 2.7 0 002.1 2.2"
                  />
                </svg>
                <span>Waterproofing</span>
              </Link>
              <Link
                href="/products?company=Penetron"
                className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white hover:bg-royal-50 text-slate-700 hover:text-royal-700 px-3 sm:px-3.5 py-2 rounded-lg border border-[#dce0f2] hover:border-royal-300 shadow-[0_1px_2px_rgba(30,42,143,0.04)] font-medium transition-colors duration-200 motion-reduce:transition-none"
              >
                <svg
                  width="16"
                  height="16"
                  className="w-4 h-4 text-royal-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M12 4L4 8.5l8 4.5 8-4.5L12 4z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M4 12.5l8 4.5 8-4.5" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M4 16.5l8 4.5 8-4.5" />
                </svg>
                <span>Penetron</span>
              </Link>
              <Link
                href="/products?company=Fosroc"
                className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white hover:bg-royal-50 text-slate-700 hover:text-royal-700 px-3 sm:px-3.5 py-2 rounded-lg border border-[#dce0f2] hover:border-royal-300 shadow-[0_1px_2px_rgba(30,42,143,0.04)] font-medium transition-colors duration-200 motion-reduce:transition-none"
              >
                <svg
                  width="16"
                  height="16"
                  className="w-4 h-4 text-royal-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                    d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
                  />
                </svg>
                <span>Fosroc</span>
              </Link>
              <Link
                href="/products?category=Structural%20Repair"
                className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white hover:bg-royal-50 text-slate-700 hover:text-royal-700 px-3 sm:px-3.5 py-2 rounded-lg border border-[#dce0f2] hover:border-royal-300 shadow-[0_1px_2px_rgba(30,42,143,0.04)] font-medium transition-colors duration-200 motion-reduce:transition-none"
              >
                <svg
                  width="16"
                  height="16"
                  className="w-4 h-4 text-royal-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="1.5" strokeWidth="1.75" />
                  <path strokeLinecap="round" strokeWidth="1.6" d="M3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M12 9.7v4.6M9 14.3V19M15 14.3V19" />
                </svg>
                <span>Structural Repair</span>
              </Link>
              <Link
                href="/products?category=Grouts"
                className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white hover:bg-royal-50 text-slate-700 hover:text-royal-700 px-3 sm:px-3.5 py-2 rounded-lg border border-[#dce0f2] hover:border-royal-300 shadow-[0_1px_2px_rgba(30,42,143,0.04)] font-medium transition-colors duration-200 motion-reduce:transition-none"
              >
                <svg
                  width="16"
                  height="16"
                  className="w-4 h-4 text-royal-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="1.75" strokeDasharray="3.5 3" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.5 8.5h.01M15.5 8.5h.01M8.5 15.5h.01M15.5 15.5h.01" />
                </svg>
                <span>Grouts</span>
              </Link>
            </div>

            <div className="mt-6 sm:mt-7 flex items-center justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 bg-royal-600 hover:bg-royal-700 text-white font-semibold text-sm sm:text-[15px] px-7 sm:px-8 py-3 sm:py-3.5 rounded-lg shadow-[0_4px_14px_rgba(30,42,143,0.22)] hover:shadow-[0_6px_18px_rgba(30,42,143,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none w-full sm:w-auto"
              >
                <span>View Full Product Catalogue</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-royal-600 font-semibold text-xs sm:text-sm tracking-wider uppercase">
                About Swaati Enterprises
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mt-2.5 sm:mt-3 mb-4 sm:mb-6 leading-snug">
                Practical Solutions for Real Construction Challenges
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-4 sm:mb-6 max-w-[525px]">
                Swaati Enterprises provides construction chemicals and engineering solutions trusted by contractors, builders and industrial clients. Our products are designed to solve everyday site challenges like water leakage, concrete durability, surface protection and structural repair.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-6 sm:mb-8 max-w-[525px]">
                With strong industry experience and a reliable supply network, we help projects run smoothly by providing the right materials at the right time. Our team also supports clients with technical guidance so products are used correctly and deliver long-term performance.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-royal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Quality Assured</h3>
                    <p className="text-sm text-slate-500">Trusted Manufacturers</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-royal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Fast &amp; Reliable Supply</h3>
                    <p className="text-sm text-slate-500">Quick Product Availability</p>
                  </div>
                </div>
              </div>
              <Link href="/about" className="btn-primary inline-flex items-center justify-center gap-2 text-white px-6 py-3 rounded-lg font-semibold text-sm sm:text-base w-full sm:w-auto">
                Learn More About Us
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="/images/homepage-about-section-image.webp"
                  alt="Swaati Enterprises Construction Solutions"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 lg:-bottom-6 lg:-left-6 bg-royal-600 text-white px-3.5 py-3 sm:p-5 lg:p-6 rounded-xl shadow-xl">
                <div className="text-xl sm:text-3xl font-bold leading-none mb-1">20+</div>
                <div className="text-royal-200 text-[11px] sm:text-sm">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-10 sm:py-20 bg-slate-50 geometric-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-16">
            <span className="text-royal-600 font-semibold text-xs sm:text-sm tracking-wider uppercase">Our Solutions</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mt-2.5 sm:mt-3 mb-3 sm:mb-4 leading-snug">
              Construction Chemical Solutions for Every Stage of Building
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              From foundation protection to industrial flooring, we provide materials that improve the strength, durability and lifespan of structures.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {solutions.map((solution, idx) => (
              <Link
                key={idx}
                href={solution.link}
                className="card-hover bg-white rounded-xl p-5 sm:p-8 border border-slate-200 group flex flex-col"
              >
                <div className="flex items-center gap-3.5 sm:block mb-3 sm:mb-0">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 bg-royal-100 rounded-xl flex items-center justify-center flex-shrink-0 sm:mb-6 group-hover:bg-royal-600 transition-colors">
                    <svg className="w-5 h-5 sm:w-7 sm:h-7 text-royal-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {solution.icon}
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 sm:mb-3 leading-snug">{solution.name}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-3.5 sm:mb-4">{solution.desc}</p>
                <span className="inline-flex items-center gap-2 text-royal-600 font-semibold text-sm mt-auto group-hover:gap-3 transition-all">
                  View Products
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-royal-600 font-semibold text-xs sm:text-sm tracking-wider uppercase">Why Choose Us</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mt-2.5 sm:mt-3 mb-5 sm:mb-8 leading-snug">
                A Reliable Partner for Builders and Contractors
              </h2>
              <div className="space-y-4 sm:space-y-6">
                {whyChooseUs.map((item, i) => (
                  <div key={i} className="flex gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-royal-600 font-bold text-sm sm:text-base">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-0.5 sm:mb-1 text-sm sm:text-base">{item.title}</h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 auto-rows-fr gap-3 sm:gap-6">
              <div className="bg-royal-600 text-white p-4 sm:p-8 rounded-xl flex flex-col justify-center">
                <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">20+</div>
                <div className="text-royal-200 text-xs sm:text-base">Years of Experience</div>
              </div>
              <div className="bg-slate-100 p-4 sm:p-8 rounded-xl flex flex-col justify-center">
                <div className="text-2xl sm:text-4xl font-bold text-royal-600 mb-1 sm:mb-2">6,500+</div>
                <div className="text-slate-600 text-xs sm:text-base">Projects Completed</div>
              </div>
              <div className="bg-slate-100 p-4 sm:p-8 rounded-xl flex flex-col justify-center">
                <div className="text-2xl sm:text-4xl font-bold text-royal-600 mb-1 sm:mb-2">15+</div>
                <div className="text-slate-600 text-xs sm:text-base">Renowned Manufacturers</div>
              </div>
              <div className="bg-royal-600 text-white p-4 sm:p-8 rounded-xl flex flex-col justify-center">
                <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">165+</div>
                <div className="text-royal-200 text-xs sm:text-base">Products</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-royal-700 to-royal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">Need Help Choosing the Right Product?</h2>
              <p className="text-royal-200 text-sm sm:text-base max-w-xl mx-auto lg:mx-0">Our technical team can help you select the best solution for your project requirements.</p>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="tel:+919370011133"
                className="bg-white text-royal-700 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold text-sm sm:text-base hover:bg-royal-50 transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-center"
              >
                <svg width="20" height="20" className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://wa.me/919371755337?text=Hello%20Swaati%20Enterprises%2C%20I%20would%20like%20to%20get%20a%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold text-sm sm:text-base hover:bg-white hover:text-royal-700 transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-center"
              >
                <svg width="20" height="20" className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
