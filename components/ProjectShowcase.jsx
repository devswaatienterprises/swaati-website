'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';

const projects = [
  {
    id: 'pune-metro-station-project',
    title: 'Pune Metro Station Project',
    location: 'Pune',
    category: 'Infrastructure',
    coverImage: '/images/Pune Metro Station Project-1.webp',
    images: [
      '/images/Pune Metro Station Project-1.webp',
      '/images/Pune Metro Station Project-2.webp',
      '/images/Pune Metro Station Project-3.webp',
    ],
  },
  {
    id: 'underground-parking-penetron',
    title: 'Underground Parking by Penetron',
    category: 'Crystalline Waterproofing',
    coverImage: '/images/Underground Parking by Penetron-1.webp',
    images: [
      '/images/Underground Parking by Penetron-1.webp',
      '/images/Underground Parking by Penetron-2.webp',
      '/images/Underground Parking by Penetron-3.webp',
      '/images/Underground Parking by Penetron-4.webp',
      '/images/Underground Parking by Penetron-5.webp',
    ],
  },
  {
    id: 'elpro-mall-chinchwad',
    title: 'Elpro Mall Chinchwad',
    location: 'Chinchwad',
    category: 'Commercial',
    coverImage: '/images/Elpro Mall Chinchwad-1.webp',
    images: [
      '/images/Elpro Mall Chinchwad-1.webp',
      '/images/Elpro Mall Chinchwad-2.webp',
      '/images/Elpro Mall Chinchwad-3.webp',
      '/images/Elpro Mall Chinchwad-4.webp',
      '/images/Elpro Mall Chinchwad-5.webp',
      '/images/Elpro Mall Chinchwad-6.webp',
      '/images/Elpro Mall Chinchwad-7.webp',
      '/images/Elpro Mall Chinchwad-8.webp',
      '/images/Elpro Mall Chinchwad-9.webp',
    ],
  },
  {
    id: 'palwe-house',
    title: 'Palwe House',
    category: 'Waterproofing',
    coverImage: '/images/Palwe House-1.webp',
    images: [
      '/images/Palwe House-1.webp',
      '/images/Palwe House-2.webp',
      '/images/Palwe House-3.webp',
      '/images/Palwe House-4.webp',
    ],
  },
  {
    id: 'chemical-anchor-fastening-chakan',
    title: 'Chemical Anchor Fastening at Chakan',
    location: 'Chakan',
    category: 'Grouts & Anchors',
    coverImage: '/images/Chemical Anchor Fastening at Chakan-1.webp',
    images: [
      '/images/Chemical Anchor Fastening at Chakan-1.webp',
      '/images/Chemical Anchor Fastening at Chakan-2.webp',
      '/images/Chemical Anchor Fastening at Chakan-3.webp',
    ],
  },
  {
    id: 'clear-coat-for-stone-walls',
    title: 'Clear Coat for Stone Walls',
    category: 'Protective Coatings',
    coverImage: '/images/Clear Coat For Stone Walls-1.webp',
    images: [
      '/images/Clear Coat For Stone Walls-1.webp',
      '/images/Clear Coat For Stone Walls-2.webp',
      '/images/Clear Coat For Stone Walls-3.webp',
      '/videos/clear-coat-for-stone-walls-4.mp4',
      '/videos/clear-coat-for-stone-walls-5.mp4',
    ],
  },
  {
    id: 'coal-tar-epoxy-anticorrosive-coating',
    title: 'Coal Tar Epoxy & Anti-corrosive Coating',
    category: 'Industrial Coatings',
    coverImage: '/images/Coal Tar Epoxy & Anti-corrosive Coating-1.webp',
    images: [
      '/images/Coal Tar Epoxy & Anti-corrosive Coating-1.webp',
      '/images/Coal Tar Epoxy & Anti-corrosive Coating-2.webp',
      '/images/Coal Tar Epoxy & Anti-corrosive Coating-3.webp',
      '/images/Coal Tar Epoxy & Anti-corrosive Coating-4.webp',
      '/images/Coal Tar Epoxy & Anti-corrosive Coating-5.webp',
    ],
  },
  {
    id: 'external-wall-waterproofing-coating',
    title: 'External Wall Waterproofing Coating',
    category: 'External Waterproofing',
    coverImage: '/images/External Wall Waterproofing Coating-1.webp',
    images: [
      '/images/External Wall Waterproofing Coating-1.webp',
      '/images/External Wall Waterproofing Coating-2.webp',
      '/images/External Wall Waterproofing Coating-3.webp',
      '/images/External Wall Waterproofing Coating-4.webp',
      '/images/External Wall Waterproofing Coating-5.webp',
      '/images/External Wall Waterproofing Coating-6.webp',
      '/images/External Wall Waterproofing Coating-7.webp',
      '/videos/external-wall-waterproofing-coating-8.mp4',
    ],
  },
  {
    id: 'kemperol-v210-expansion-joint-treatment',
    title: 'Kemperol V210 Expansion Joint Treatment',
    category: 'Expansion Joint Systems',
    coverImage: '/images/Kemperol V210 Expansion Joint Treatment-1.webp',
    images: [
      '/images/Kemperol V210 Expansion Joint Treatment-1.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-2.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-3.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-4.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-5.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-6.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-7.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-8.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-9.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-10.webp',
      '/images/Kemperol V210 Expansion Joint Treatment-11.webp',
    ],
  },
  {
    id: 'penetron-crystalline-coating',
    title: 'Penetron Crystalline Coating',
    category: 'Crystalline Waterproofing',
    coverImage: '/images/Penetron Crystalline Coating-1.webp',
    images: [
      '/images/Penetron Crystalline Coating-1.webp',
      '/images/Penetron Crystalline Coating-2.webp',
      '/images/Penetron Crystalline Coating-3.webp',
      '/images/Penetron Crystalline Coating-4.webp',
      '/images/Penetron Crystalline Coating-5.webp',
      '/images/Penetron Crystalline Coating-6.webp',
      '/images/Penetron Crystalline Coating-7.webp',
      '/images/Penetron Crystalline Coating-8.webp',
    ],
  },
  {
    id: 'pune-cantonement-water-filteration-work',
    title: 'Pune Cantonement Water Filteration Work',
    location: 'Pune Cantonement',
    category: 'Water Retaining Structures',
    coverImage: '/images/Pune Cantonement Water Filteration Work-1.webp',
    images: [
      '/images/Pune Cantonement Water Filteration Work-1.webp',
      '/images/Pune Cantonement Water Filteration Work-2.webp',
      '/images/Pune Cantonement Water Filteration Work-3.webp',
      '/images/Pune Cantonement Water Filteration Work-4.webp',
      '/images/Pune Cantonement Water Filteration Work-5.webp',
      '/images/Pune Cantonement Water Filteration Work-6.webp',
      '/images/Pune Cantonement  Water Filteration Work-7.webp',
    ],
  },
  {
    id: 'terrace-waterproofing-coating',
    title: 'Terrace Waterproofing Coating',
    category: 'Terrace Waterproofing',
    coverImage: '/images/Terrace Waterproofing Coating-1.webp',
    images: [
      '/images/Terrace Waterproofing Coating-1.webp',
      '/images/Terrace Waterproofing Coating-2.webp',
      '/images/Terrace Waterproofing Coating-3.webp',
      '/images/Terrace Waterproofing Coating-4.webp',
      '/images/Terrace Waterproofing Coating-5.webp',
      '/images/Terrace Waterproofing Coating-6.webp',
      '/images/Terrace Waterproofing Coating-7.webp',
      '/images/Terrace Waterproofing Coating-8.webp',
      '/images/Terrace Waterproofing Coating-9.webp',
      '/images/Terrace Waterproofing Coating-10.webp',
      '/images/Terrace Waterproofing Coating-11.webp',
      '/images/Terrace Waterproofing Coating-12.webp',
      '/images/Terrace Waterproofing Coating-13.webp',
      '/images/Terrace Waterproofing Coating-14.webp',
      '/images/Terrace Waterproofing Coating-15.webp',
    ],
  },
];

const VIDEO_POSTER_MAP = {
  '/videos/clear-coat-for-stone-walls-4.mp4': '/videos/clear-coat-for-stone-walls-4-poster.webp',
  '/videos/clear-coat-for-stone-walls-5.mp4': '/videos/clear-coat-for-stone-walls-5-poster.webp',
  '/videos/external-wall-waterproofing-coating-8.mp4': '/videos/external-wall-waterproofing-coating-8-poster.webp',
};

function isVideoMedia(src) {
  return src.toLowerCase().endsWith('.mp4');
}

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const thumbnailRefs = useRef([]);

  const openLightbox = (project, index = 0) => {
    setActiveProject(project);
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveProject(null);
    setActiveImageIndex(0);
  };

  const nextImage = useCallback(() => {
    if (!activeProject) return;
    setActiveImageIndex((prev) => (prev + 1) % activeProject.images.length);
  }, [activeProject]);

  const prevImage = useCallback(() => {
    if (!activeProject) return;
    setActiveImageIndex((prev) =>
      prev === 0 ? activeProject.images.length - 1 : prev - 1
    );
  }, [activeProject]);

  // Keyboard controls for lightbox
  useEffect(() => {
    function handleKeyDown(e) {
      if (!activeProject) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') nextImage();
      else if (e.key === 'ArrowLeft') prevImage();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, nextImage, prevImage]);

  // Prevent background scroll when lightbox is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  // Keep active thumbnail visible in long strips
  useEffect(() => {
    if (!activeProject) return;
    const thumb = thumbnailRefs.current[activeImageIndex];
    if (thumb && typeof thumb.scrollIntoView === 'function') {
      thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeProject, activeImageIndex]);

  const activeMedia = activeProject ? activeProject.images[activeImageIndex] : null;

  return (
    <div className="w-full">
      {/* CURATED EDITORIAL GALLERY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
        {projects.map((project, index) => (
          <article
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => openLightbox(project, 0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(project, 0);
              }
            }}
            className="group cursor-pointer bg-white rounded-xl border border-slate-200/85 overflow-hidden shadow-xs hover:shadow-md hover:border-royal-200 transition-all duration-300 flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 focus-visible:ring-offset-4 active:scale-[0.99]"
          >
            {/* Landscape 4:3 Photograph with Hover Overlay */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                src={project.coverImage}
                alt={project.title}
                loading={index < 3 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-100 lg:opacity-0 lg:bg-slate-950/45 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3 sm:p-4 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-white lg:translate-y-1 lg:group-hover:translate-y-0 lg:group-focus-visible:translate-y-0 transition-transform duration-300 bg-slate-950/55 lg:bg-transparent px-2.5 py-1 lg:p-0 rounded-full">
                  <span>VIEW PROJECT</span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>

            {/* Compact Category & Title */}
            <div className="p-4 sm:p-5">
              {project.category && (
                <div className="mb-1.5">
                  <span className="inline-block text-[11px] font-semibold tracking-wider uppercase text-royal-600">
                    {project.category}
                  </span>
                </div>
              )}

              <h3 className="text-base sm:text-[17px] font-bold text-royal-900 group-hover:text-royal-600 transition-colors tracking-tight leading-snug">
                {project.title}
              </h3>
            </div>
          </article>
        ))}
      </div>

      {/* MINIMAL FULL-SCREEN LIGHTBOX MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-slate-950/95 backdrop-blur-sm p-3 sm:p-6 lg:p-8 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar: Project Title & Close Button */}
          <div
            className="flex items-center justify-between text-white pb-3 sm:pb-4 border-b border-white/10 relative z-10 max-w-5xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1 pr-2">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-royal-400 block">
                Project Gallery
              </span>
              <h4 className="text-sm sm:text-lg font-bold text-white mt-0.5 truncate">
                {activeProject.title}
              </h4>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <span className="text-xs sm:text-sm text-slate-400 font-mono">
                {activeImageIndex + 1} / {activeProject.images.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                className="rounded-full bg-white/10 w-11 h-11 inline-flex items-center justify-center text-slate-300 hover:bg-white/20 hover:text-white transition-colors"
                aria-label="Close Gallery"
              >
                <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Main Media View with Sensible Maximum Dimensions */}
          <div
            className="relative flex flex-1 items-center justify-center my-2 sm:my-4 px-11 sm:px-16 overflow-hidden max-w-5xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Previous Button */}
            {activeProject.images.length > 1 && (
              <button
                type="button"
                onClick={prevImage}
                className="absolute left-0 sm:left-2 z-20 rounded-full bg-slate-900/85 w-10 h-10 sm:w-12 sm:h-12 inline-flex items-center justify-center text-white backdrop-blur-md border border-white/15 hover:bg-royal-600 hover:border-royal-600 transition-all shadow-lg"
                aria-label="Previous Photograph"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Crisp Native Sized Media Container */}
            <div className="relative max-h-[62vh] sm:max-h-[72vh] max-w-full md:max-w-2xl lg:max-w-3xl flex items-center justify-center">
              {isVideoMedia(activeMedia) ? (
                <video
                  key={activeMedia}
                  src={activeMedia}
                  poster={VIDEO_POSTER_MAP[activeMedia]}
                  preload="metadata"
                  width={720}
                  height={720}
                  controls
                  playsInline
                  aria-label={`${activeProject.title} project video ${activeImageIndex + 1}`}
                  className="aspect-square w-[min(62vh,calc(100vw-6.5rem))] sm:w-[min(72vh,calc(100vw-9rem))] max-h-[62vh] sm:max-h-[72vh] max-w-full rounded-xl shadow-2xl bg-black object-contain"
                />
              ) : (
                <img
                  key={activeMedia}
                  src={activeMedia}
                  alt={`${activeProject.title} - Photograph ${activeImageIndex + 1}`}
                  className="max-h-[62vh] sm:max-h-[72vh] max-w-full object-contain rounded-xl shadow-2xl animate-fade-in"
                />
              )}
            </div>

            {/* Next Button */}
            {activeProject.images.length > 1 && (
              <button
                type="button"
                onClick={nextImage}
                className="absolute right-0 sm:right-2 z-20 rounded-full bg-slate-900/85 w-10 h-10 sm:w-12 sm:h-12 inline-flex items-center justify-center text-white backdrop-blur-md border border-white/15 hover:bg-royal-600 hover:border-royal-600 transition-all shadow-lg"
                aria-label="Next Photograph"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="pt-2 sm:pt-3 border-t border-white/10 overflow-x-auto pb-1 relative z-10 max-w-5xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex w-max items-center gap-1.5 sm:gap-2 px-1">
              {activeProject.images.map((media, idx) => (
                <button
                  key={media}
                  ref={(el) => {
                    thumbnailRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View item ${idx + 1}`}
                  className={`relative h-11 w-16 sm:h-14 sm:w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all bg-slate-900 ${
                    activeImageIndex === idx
                      ? 'border-royal-400 scale-105 opacity-100 shadow'
                      : 'border-transparent opacity-50 hover:opacity-80'
                  }`}
                >
                  {isVideoMedia(media) ? (
                    <>
                      <img
                        src={VIDEO_POSTER_MAP[media]}
                        alt={`${activeProject.title} video thumbnail ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <svg className="h-4 w-4 sm:h-5 sm:w-5 text-white drop-shadow" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </>
                  ) : (
                    <img src={media} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
