import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-royal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-4">
            <img src="/images/se-full-white-logo.webp" alt="Swaati Enterprises Logo" className="h-7 sm:h-8 mb-4 w-auto max-w-full" />
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Trusted construction chemical solutions for modern building projects.
            </p>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-1 lg:col-span-3">
            <div className="grid grid-cols-2 gap-x-6 text-xs sm:text-sm">
              <ul className="space-y-1 sm:space-y-1.5">
                <li>
                  <Link href="/" className="text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                    Products
                  </Link>
                </li>
              </ul>
              <ul className="space-y-1 sm:space-y-1.5">
                <li>
                  <Link href="/partners" className="text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                    Partners
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-1 lg:col-span-5">
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5 leading-relaxed">
                <svg width="16" height="16" className="w-4 h-4 text-royal-300 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>
                  Office No. 2, Building No. D, Shraddha Garden, Gawade Park,
                  <br className="hidden xl:inline" /> Opp Tata Motors, Chinchwad, Pune - 411033
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" className="w-4 h-4 text-royal-300 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div className="space-y-0.5">
                  <div>
                    <a href="tel:+919370011133" className="hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                      +91 93700 11133
                    </a>
                  </div>
                  <div>
                    <a href="tel:+919371755337" className="hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                      +91 93717 55337
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5 break-words max-w-full">
                <svg width="16" height="16" className="w-4 h-4 text-royal-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@swaatienterprises.com" className="hover:text-white transition-colors break-all sm:break-normal inline-flex items-center min-h-[36px] py-1">
                  info@swaatienterprises.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center">
          <p className="text-slate-400 text-xs sm:text-sm">
            © 2026 Swaati Enterprises. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

