'use client';

import React, { useState, useMemo, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ProductCard from './ProductCard';

function SearchParamsSync({ onSync }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    onSync({
      search: searchParams.get('search') || '',
      company: searchParams.get('company') || '',
      category: searchParams.get('category') || '',
    });
  }, [searchParams, onSync]);

  return null;
}

export default function ProductsCatalogueClient({ initialProducts, initialPartners, initialCategories }) {
  const router = useRouter();
  const resultsRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleParamsSync = React.useCallback(({ search, company, category }) => {
    setSearchQuery(search);
    setSelectedCompany(company);
    setSelectedCategory(category);
  }, []);

  // Dynamic dropdown options directly from data
  const companyOptions = useMemo(() => {
    return Array.from(new Set(initialProducts.map((p) => p.company).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [initialProducts]);

  const partnerSlugByName = useMemo(() => {
    const map = new Map();
    initialPartners.forEach((part) => {
      if (part.name && part.slug) {
        map.set(part.name.toLowerCase(), part.slug.toLowerCase());
      }
    });
    return map;
  }, [initialPartners]);

  const categoryOptions = useMemo(() => {
    return initialCategories.map((c) => c.name).sort((a, b) => a.localeCompare(b));
  }, [initialCategories]);

  // Combined instant filtering across Name, Manufacturer, Category, Sub Category/Details, Type
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const comp = selectedCompany.trim().toLowerCase();
    const cat = selectedCategory.trim().toLowerCase();

    // If no filters are active, return empty to show category grid
    if (!q && !comp && !cat) {
      return [];
    }

    return initialProducts.filter((p) => {
      // Manufacturer filter
      if (comp) {
        const mappedPartnerSlug = partnerSlugByName.get(comp);
        if (
          p.company.toLowerCase() !== comp &&
          p.companySlug.toLowerCase() !== comp &&
          (!mappedPartnerSlug || p.companySlug.toLowerCase() !== mappedPartnerSlug)
        ) {
          return false;
        }
      }

      // Category filter
      if (cat) {
        if (p.category.toLowerCase() !== cat && p.categorySlug.toLowerCase() !== cat) {
          return false;
        }
      }

      // Live search across: name, manufacturer, category, subcategory, type
      if (q) {
        const searchable = `${p.name} ${p.company} ${p.category} ${p.type || ''} ${p.subcategory || ''}`.toLowerCase();
        const terms = q.split(/\s+/).filter(Boolean);
        if (!terms.every((t) => searchable.includes(t))) {
          return false;
        }
      }

      return true;
    });
  }, [initialProducts, searchQuery, selectedCompany, selectedCategory, partnerSlugByName]);

  const hasActiveFilters = Boolean(searchQuery.trim() || selectedCompany || selectedCategory);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCompany('');
    setSelectedCategory('');
    router.push('/products', { scroll: false });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsSync onSync={handleParamsSync} />
      </Suspense>

      {/* Unified Products Hero Banner with Integrated Discovery Controls */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#dcecfb] via-[#ebf4fd] to-[#cfe4fa] text-royal-900 md:border-b md:border-slate-200/80 m-0 p-0 2xl:min-h-[465px] 2xl:flex 2xl:items-center">
        {/* Desktop Full-Height, Right-Flush Product Packs Visual */}
        <div
          className="hidden lg:flex justify-end items-stretch absolute inset-y-0 right-0 z-0 pointer-events-none select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, transparent 10%, black 34%, black 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, transparent 10%, black 34%, black 100%)',
          }}
        >
          <img
            src="/images/SwaatiEnterprises_ProductPage_HeroBanner.webp"
            alt="Construction chemical products including Penetron, Fosroc, MYK Arment and Kemperol"
            className="h-full w-auto max-w-none block"
          />
        </div>

        {/* Hero Inner Container */}
        <div className="max-w-7xl mx-auto px-0 md:px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 lg:gap-8 items-stretch">
            {/* Left Side: Heading, Description, Search & Filter Controls */}
            <div className="lg:col-span-5 xl:col-span-6 relative z-20 md:pt-7 md:pb-5 lg:py-9 2xl:py-14 text-left">
              {/* PART A: Mobile Architectural Product Hero (<=767px) / Transparent Wrapper (>=768px) */}
              <div className="relative overflow-hidden md:overflow-visible">
                {/* Mobile Sky & Floor Backdrop matching existing artwork */}
                <div
                  aria-hidden="true"
                  className="md:hidden absolute inset-0 z-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(215,233,252,0) 0%, rgba(215,233,252,0) 76%, #6a85ae 92%, #4f607d 100%), linear-gradient(120deg, #dceefe 0%, #b9daf9 34%, #67a4e4 74%, #1d6ec0 100%)',
                  }}
                />
                {/* Mobile Soft Top-Left Sky Readability Wash */}
                <div
                  aria-hidden="true"
                  className="md:hidden absolute inset-x-0 top-0 h-[52%] z-[1] pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 88% 78% at 18% 18%, rgba(232,243,254,0.92) 0%, rgba(212,232,253,0.55) 55%, rgba(212,232,253,0) 100%)',
                  }}
                />
                {/* Mobile Architectural & Product-Cluster Artwork */}
                <div
                  className="md:hidden absolute inset-x-0 bottom-4 z-[2] pointer-events-none select-none flex justify-end items-end"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, black 30%, black 95%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, black 30%, black 95%, transparent 100%)',
                  }}
                >
                  <img
                    src="/images/SwaatiEnterprises_ProductPage_HeroBanner.webp"
                    alt="Construction chemical products including Penetron, Fosroc, MYK Arment and Kemperol"
                    className="w-[clamp(560px,182vw,880px)] max-w-none h-auto block flex-shrink-0"
                  />
                </div>

                {/* Heading & Description */}
                <div className="relative z-10 px-4 sm:px-6 pt-5 min-[375px]:pt-6 pb-3 md:p-0">
                  {/* Main Heading */}
                  <h1 className="text-[clamp(27px,8vw,36px)] md:text-4xl lg:text-[42px] xl:text-[46px] font-bold text-royal-900 leading-[1.1] md:leading-[1.13] tracking-tight mb-0 md:mb-4 lg:mb-6">
                    Build Stronger,
                    <br />
                    <span className="text-royal-600">Last Longer.</span>
                  </h1>

                  {/* Mobile Accent Divider */}
                  <div aria-hidden="true" className="md:hidden w-10 h-[2.5px] bg-royal-900/80 rounded-full my-2.5" />

                  {/* Supporting Text */}
                  <p className="text-[clamp(13.5px,3.7vw,16px)] md:text-base text-slate-800 md:text-slate-700 leading-[1.38] md:leading-relaxed max-w-[72vw] sm:max-w-lg md:max-w-lg font-normal mb-0 md:mb-6 lg:mb-7">
                    Waterproofing, Structural Repair, Admixtures, Grouts and more.
                  </p>
                </div>

                {/* Mobile Product-Cluster & Podium Vertical Space */}
                <div
                  aria-hidden="true"
                  className="md:hidden relative z-[3] h-[clamp(212px,calc(55vw+34px),300px)] pointer-events-none"
                />
              </div>

              {/* PART B & C: Integrated Overlapping Search Panel + Filter Controls (Mobile) / Integrated Column Controls (Tablet & Desktop) */}
              <div className="-mt-6 relative z-30 rounded-t-[24px] sm:rounded-t-[28px] bg-gradient-to-b from-[#f1f7fe] via-[#ebf3fd] to-[#e6f0fc] border-t border-white/80 border-b border-slate-200/80 shadow-[0_-10px_28px_-10px_rgba(15,26,92,0.14)] px-3.5 min-[360px]:px-4 sm:px-6 pt-5 pb-5 md:mt-0 md:rounded-none md:bg-none md:bg-transparent md:border-0 md:shadow-none md:p-0">
                {/* Integrated Search Bar */}
                <form onSubmit={handleSearchSubmit} className="w-full">
                  <div className="relative flex items-center bg-white border border-slate-200/80 md:border-slate-200/90 rounded-2xl md:rounded-xl shadow-[0_8px_24px_-6px_rgba(15,26,92,0.12)] focus-within:border-royal-600 focus-within:ring-2 focus-within:ring-royal-100 transition-all p-1.5">
                    <div className="pl-2.5 min-[360px]:pl-3 pr-1.5 min-[360px]:pr-2 text-slate-400 pointer-events-none flex items-center">
                      <svg width="20" height="20" className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>

                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products, brands..."
                      aria-label="Search products, brands, applications"
                      className="flex-1 min-w-0 bg-transparent !border-0 py-2.5 pr-1.5 min-[360px]:pr-2 text-[13.5px] min-[360px]:text-[15px] md:text-[15px] text-slate-800 placeholder-slate-400 !outline-none !shadow-none"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="text-slate-400 hover:text-slate-600 w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 inline-flex items-center justify-center mr-1 rounded-lg transition-colors flex-shrink-0"
                        aria-label="Clear search"
                      >
                        <svg width="16" height="16" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}

                    <button
                      type="submit"
                      className="bg-royal-600 hover:bg-royal-700 text-white font-semibold text-[13px] min-[360px]:text-sm px-3.5 min-[360px]:px-4 sm:px-5 py-2.5 rounded-xl md:rounded-lg transition-colors flex-shrink-0 shadow-sm"
                    >
                      Search
                    </button>
                  </div>
                </form>

                {/* Two Uniform Filter Dropdowns */}
                <div className="grid grid-cols-2 gap-2 min-[360px]:gap-2.5 sm:gap-3 mt-3">
                  {/* 1. All Manufacturers */}
                  <div className="relative">
                    <label htmlFor="hero-filter-manufacturer" className="sr-only">
                      All Manufacturers
                    </label>
                    <select
                      id="hero-filter-manufacturer"
                      value={selectedCompany}
                      onChange={(e) => setSelectedCompany(e.target.value)}
                      className="w-full h-11 appearance-none bg-white md:bg-white/95 md:backdrop-blur-sm border border-slate-200/80 md:border-slate-200/90 rounded-xl pl-2.5 min-[360px]:pl-3.5 pr-6 min-[360px]:pr-9 text-[12px] min-[360px]:text-[13px] min-[414px]:text-[13.5px] md:text-sm font-medium text-slate-800 md:text-slate-700 shadow-[0_4px_14px_-4px_rgba(15,26,92,0.08)] md:shadow-sm hover:border-royal-300 focus:bg-white focus:border-royal-600 focus:ring-2 focus:ring-royal-100 transition-all cursor-pointer truncate"
                    >
                      <option value="">All Manufacturers</option>
                      {companyOptions.map((comp) => (
                        <option key={comp} value={comp}>
                          {comp}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-2 min-[360px]:right-3 top-1/2 -translate-y-1/2 text-slate-500 md:text-slate-400">
                      <svg width="16" height="16" className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* 2. All Categories */}
                  <div className="relative">
                    <label htmlFor="hero-filter-category" className="sr-only">
                      All Categories
                    </label>
                    <select
                      id="hero-filter-category"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full h-11 appearance-none bg-white md:bg-white/95 md:backdrop-blur-sm border border-slate-200/80 md:border-slate-200/90 rounded-xl pl-2.5 min-[360px]:pl-3.5 pr-6 min-[360px]:pr-9 text-[12px] min-[360px]:text-[13px] min-[414px]:text-[13.5px] md:text-sm font-medium text-slate-800 md:text-slate-700 shadow-[0_4px_14px_-4px_rgba(15,26,92,0.08)] md:shadow-sm hover:border-royal-300 focus:bg-white focus:border-royal-600 focus:ring-2 focus:ring-royal-100 transition-all cursor-pointer truncate"
                    >
                      <option value="">All Categories</option>
                      {categoryOptions.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-2 min-[360px]:right-3 top-1/2 -translate-y-1/2 text-slate-500 md:text-slate-400">
                      <svg width="16" height="16" className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet Product Visual (CSS-framed on right-side product podium) */}
        <div className="hidden md:flex lg:hidden relative w-full md:h-[350px] overflow-hidden items-end justify-end">
          <img
            src="/images/SwaatiEnterprises_ProductPage_HeroBanner.webp"
            alt="Construction chemical products including Penetron, Fosroc, MYK Arment and Kemperol"
            className="md:w-[142%] max-w-none h-auto block flex-shrink-0"
          />
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#e4f0fc] via-[#e4f0fc]/50 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Main Catalogue Section: Filtered Results or Category-First Grid */}
      <section ref={resultsRef} id="products-catalogue-results" className="py-8 sm:py-12 lg:py-14 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="w-full">
            {/* Active Filter Pills Bar (shown only when filters are active) */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 bg-white rounded-xl border border-slate-200 px-3.5 sm:px-4 py-2.5 sm:py-3 mb-5 sm:mb-6 shadow-xs text-xs">
                <span className="text-slate-400 font-medium">Active filters:</span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 bg-royal-50 text-royal-700 pl-3 pr-1.5 py-1 rounded-full border border-royal-100 font-medium max-w-full">
                    <span className="truncate max-w-[180px] sm:max-w-none">Keyword: &quot;{searchQuery}&quot;</span>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="hover:text-royal-900 font-bold w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-royal-100/80 transition-colors flex-shrink-0"
                      aria-label="Remove keyword filter"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedCompany && (
                  <span className="inline-flex items-center gap-1.5 bg-royal-50 text-royal-700 pl-3 pr-1.5 py-1 rounded-full border border-royal-100 font-medium">
                    <span>Manufacturer: {selectedCompany}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedCompany('')}
                      className="hover:text-royal-900 font-bold w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-royal-100/80 transition-colors flex-shrink-0"
                      aria-label="Remove manufacturer filter"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 bg-royal-50 text-royal-700 pl-3 pr-1.5 py-1 rounded-full border border-royal-100 font-medium">
                    <span>Category: {selectedCategory}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('')}
                      className="hover:text-royal-900 font-bold w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-royal-100/80 transition-colors flex-shrink-0"
                      aria-label="Remove category filter"
                    >
                      ×
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-royal-600 hover:text-royal-800 font-semibold underline ml-auto py-1.5 px-2 rounded-lg"
                >
                  Reset All
                </button>
              </div>
            )}

      {/* Main Content Area */}
      {hasActiveFilters ? (
        /* FILTERED RESULTS VIEW (1-Column Layout) */
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-royal-600 hover:text-royal-800 inline-flex items-center gap-1 py-1.5"
                >
                  <span>←</span>
                  <span>Back to Categories Grid</span>
                </button>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-800">
                Filtered Products
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Showing <span className="font-semibold text-slate-700">{filteredProducts.length}</span> matching products
              </p>
            </div>

            <button
              type="button"
              onClick={handleClearFilters}
              className="text-xs font-semibold w-full sm:w-auto px-3.5 py-2.5 sm:py-1.5 rounded-lg bg-royal-50 text-royal-700 hover:bg-royal-100 border border-royal-200 transition-colors text-center"
            >
              Clear &amp; View Categories Grid
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            /* Empty State */
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-12 text-center my-6 sm:my-8 shadow-sm">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-royal-50 text-royal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-2">
                No products found. Try changing your search or filters.
              </h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                We could not find any products matching your current search term and filter criteria.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="btn-primary w-full sm:w-auto text-white text-sm font-semibold px-6 py-3 sm:py-2.5 rounded-lg shadow"
              >
                Clear All Filters &amp; Browse Categories
              </button>
            </div>
          ) : (
            /* 2-Column Product Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-16">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* DEFAULT CATEGORY-FIRST VIEW (Clean 3-Column / 4-Column Grid) */
        <div>
          <div className="mb-6 sm:mb-8 pb-4 border-b border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Product Categories
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Select a category to view all certified products and technical specifications
            </p>
          </div>

          {/* Refined Engaging Category Tiles Grid: 3 columns on desktop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-16">
            {initialCategories.map((category, index) => {
              const formattedIndex = String(index + 1).padStart(2, '0');
              return (
                <Link
                  key={category.slug}
                  href={`/products/${category.slug}`}
                  className="group relative bg-white rounded-2xl p-5 sm:p-7 lg:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-royal-400 overflow-hidden border-l-4 border-l-transparent hover:border-l-royal-600"
                >
                  <div className="relative z-10">
                    {/* Category Title */}
                    <h3 className="text-lg lg:text-xl font-bold text-slate-900 group-hover:text-royal-600 transition-colors mb-2.5 sm:mb-3 tracking-tight leading-snug">
                      {category.name}
                    </h3>

                    {/* Subcategories preview / description */}
                    {category.subcategories && category.subcategories.length > 0 && (
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4 sm:mb-6">
                        {category.subcategories.slice(0, 3).join(' • ')}
                        {category.subcategories.length > 3 ? ' • more' : ''}
                      </p>
                    )}
                  </div>

                  {/* Bottom Footer: Explore Action */}
                  <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between relative z-10">
                    <span className="text-xs font-bold text-royal-600 group-hover:text-royal-800 inline-flex items-center gap-1.5 transition-colors">
                      <span>Explore Category</span>
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-royal-600 group-hover:text-white transition-all transform group-hover:translate-x-0.5 shadow-2xs">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
          </div>
        </div>
      </section>
    </>
  );
}
