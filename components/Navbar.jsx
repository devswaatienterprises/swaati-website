'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/partners', label: 'Partners' },
  { href: '/projects', label: 'Projects' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  const isPartnersMobileCompact = pathname === '/partners' || pathname === '/partners/';

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      wasOpenRef.current = true;
      // Move focus to drawer close button for keyboard accessibility
      const raf = requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      return () => {
        cancelAnimationFrame(raf);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleBtnRef.current?.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.06)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className={`flex justify-between items-center ${
              isPartnersMobileCompact ? 'h-[54px] sm:h-16 lg:h-[74px]' : 'h-16 lg:h-[74px]'
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 max-w-[78%] sm:max-w-none py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 rounded-md"
            >
              <img
                src="/images/se-logo.webp"
                alt="Swaati Enterprises Logo"
                className={
                  isPartnersMobileCompact
                    ? 'h-7 sm:h-10 lg:h-11 w-auto flex-shrink-0'
                    : 'h-8 min-[375px]:h-9 sm:h-10 lg:h-11 w-auto flex-shrink-0'
                }
              />
              <div className="min-w-0 flex-shrink">
                <img
                  src="/images/se-eng-logo.webp"
                  alt="Swaati Enterprises"
                  className={
                    isPartnersMobileCompact
                      ? 'h-[14px] sm:h-5 lg:h-[22px] w-auto max-w-full'
                      : 'h-4 min-[375px]:h-[17px] sm:h-5 lg:h-[22px] w-auto max-w-full'
                  }
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center lg:gap-7 xl:gap-8">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 rounded-sm ${
                      active
                        ? 'text-royal-600 [&[aria-current="page"]]:after:w-full'
                        : 'text-slate-700 hover:text-royal-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA & Mobile Toggle */}
            <div className="flex items-center">
              <div className="hidden lg:flex items-center">
                <Link
                  href="/quote"
                  aria-current={isActive('/quote') ? 'page' : undefined}
                  className="btn-primary text-white px-5 py-2.5 rounded-lg font-semibold text-sm inline-flex items-center whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 focus-visible:ring-offset-2"
                >
                  Get Quote
                </Link>
              </div>

              {/* Mobile & Tablet Hamburger Button (44x44px minimum touch target) */}
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-11 h-11 -mr-2 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 active:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 transition-colors"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <svg width="22" height="22" className="w-[22px] h-[22px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Slide-Over Navigation Drawer (Fixed overlay — zero header layout shift) */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden fixed inset-0 z-50 transition-[visibility] duration-200 ${
          mobileMenuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Dimmed Backdrop */}
        <div
          data-testid="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
          className={`absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity duration-200 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Right-Anchored Drawer Panel */}
        <div
          className={`absolute inset-y-0 right-0 w-[84vw] max-w-[320px] sm:w-[340px] bg-white border-l border-slate-200/90 shadow-2xl flex flex-col transform transition-transform duration-200 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <img src="/images/se-logo.webp" alt="Swaati Enterprises" className="h-7 w-auto flex-shrink-0" />
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-400">
                Menu
              </span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 -mr-2 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 transition-colors"
              aria-label="Close Navigation Menu"
            >
              <svg width="20" height="20" className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Primary Navigation Links */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center min-h-[46px] px-3.5 rounded-md text-[15px] tracking-[-0.01em] border-l-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 ${
                        active
                          ? 'bg-royal-50/85 text-royal-700 font-semibold border-royal-600'
                          : 'text-slate-700 font-medium border-transparent hover:bg-slate-50 hover:text-royal-600'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Drawer Footer CTA */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex-shrink-0">
            <Link
              href="/quote"
              aria-current={isActive('/quote') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary flex items-center justify-center w-full min-h-[46px] text-white px-5 py-3 rounded-lg font-semibold text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600 focus-visible:ring-offset-2"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
