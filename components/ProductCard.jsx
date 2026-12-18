'use client';

import Link from 'next/link';
import { splitTags } from '@/lib/productsData';

export default function ProductCard({ product }) {
  if (!product) return null;

  const catSlug = product.categorySlug || product.category?.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'general';
  const productUrl = `/products/${catSlug}/${product.slug}`;
  const categoryUrl = `/products/${catSlug}`;
  const partnerUrl = `/partners/${product.companySlug}`;

  const typeTags = splitTags(product.type);
  const detailTags = splitTags(product.subcategory);

  return (
    <div className="product-card group bg-white rounded-2xl p-4 sm:p-6 lg:p-7 border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-royal-300 transition-all duration-300 flex flex-col justify-between h-full w-full max-w-full box-border">
      {/* TOP & MIDDLE CONTENT */}
      <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
        {/* 1. Brand & Category Badges */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {product.company && (
            <Link
              href={partnerUrl}
              className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-royal-50 text-royal-700 hover:bg-royal-100 hover:text-royal-800 transition-colors border border-royal-100/80 max-w-full truncate"
            >
              {product.company}
            </Link>
          )}
          {product.category && (
            <Link
              href={categoryUrl}
              className="text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition-colors max-w-full truncate"
            >
              {product.category}
            </Link>
          )}
        </div>

        {/* 2. Product Name */}
        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 leading-snug group-hover:text-royal-600 transition-colors break-words">
          <Link href={productUrl}>{product.name}</Link>
        </h3>

        {/* 3. Product Specifications: Type & Details */}
        <div className="space-y-1.5 pt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {/* Type */}
          {typeTags.length > 0 && (
            <p className="break-words">
              <span className="font-semibold text-slate-700">Type:</span>{' '}
              <span>{typeTags.join(', ')}</span>
            </p>
          )}

          {/* Details */}
          {detailTags.length > 0 && (
            <p className="break-words">
              <span className="font-semibold text-slate-700">Details:</span>{' '}
              <span>{detailTags.join(', ')}</span>
            </p>
          )}
        </div>
      </div>

      {/* BOTTOM ACTION AREA */}
      <div className="pt-4 sm:pt-5 border-t border-slate-100 mt-auto space-y-2.5 sm:space-y-3">
        {/* Brochure Download Button (Render ONLY if brochure exists) */}
        {product.documents && product.documents.brochure && (
          <div>
            <a
              href={product.documents.brochure.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-3 rounded-xl bg-royal-50 hover:bg-royal-100 text-royal-700 font-semibold text-xs border border-royal-200 transition-colors shadow-2xs text-center"
            >
              <svg className="w-4 h-4 text-royal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="truncate">Download Brochure ↓</span>
            </a>
          </div>
        )}

        <div
          className={
            product.documents && product.documents.datasheet
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 items-stretch'
              : 'grid grid-cols-1'
          }
        >
          {product.documents && product.documents.datasheet && (
            <a
              href={product.documents.datasheet.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full inline-flex items-center justify-center gap-1.5 py-3 sm:py-3.5 px-3 sm:px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm border border-slate-300 transition-colors shadow-2xs text-center whitespace-nowrap"
            >
              <svg className="w-4 h-4 text-slate-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>View Datasheet</span>
            </a>
          )}

          <a
            href={`https://wa.me/919371755337?text=${encodeURIComponent(`Hello Swaati Enterprises, I would like to request a quotation for ${product.name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-white w-full h-full py-3 sm:py-3.5 px-3 sm:px-4 rounded-xl font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 sm:gap-2 text-center shadow-xs hover:shadow-md transition-all group/btn whitespace-nowrap"
          >
            <span>Request Quotation</span>
            <span className="transform group-hover/btn:translate-x-1 transition-transform flex-shrink-0">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
