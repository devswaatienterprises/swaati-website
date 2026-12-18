import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Get Quote - Swaati Enterprises',
  description:
    'Request commercial quotations, material specifications, and technical assistance for construction chemicals and engineering solutions from Swaati Enterprises.',
  alternates: {
    canonical: '/quote/',
  },
  openGraph: {
    title: 'Get Quote - Swaati Enterprises',
    description:
      'Request commercial quotations, material specifications, and technical assistance for construction chemicals and engineering solutions from Swaati Enterprises.',
    url: '/quote/',
  },
};

export default function QuotePage() {
  return (
    <>
      {/* Header */}
      <section className="relative w-full overflow-hidden bg-[#e5f2fc] text-royal-900">
        {/* Full-Bleed Construction Background */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img
            src="/images/SwaatiEnterprises_ContactPage_HeroBanner.webp"
            alt="Construction site with concrete structure and tower crane"
            className="w-full h-full object-cover object-[92%_center] min-[375px]:object-[88%_center] md:object-right lg:object-center 2xl:object-[center_62%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#e5f2fc]/95 via-[#e5f2fc]/85 to-[#e5f2fc]/25 md:from-[#e5f2fc]/95 md:via-[#e5f2fc]/70 lg:via-[#e5f2fc]/25 md:to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 min-h-[214px] min-[375px]:min-h-[222px] sm:min-h-[234px] md:min-h-[292px] lg:min-h-[338px] xl:min-h-[370px] 2xl:min-h-[428px] flex items-center py-5 md:py-10">
          <div className="w-full max-w-[78%] min-[375px]:max-w-[72%] sm:max-w-[62%] md:max-w-[50%] lg:max-w-[46%] text-left">
            <h1 className="text-[23px] min-[375px]:text-[26px] sm:text-[32px] md:text-4xl lg:text-[44px] xl:text-5xl font-bold text-royal-900 leading-[1.15] tracking-tight mb-2 sm:mb-3 md:mb-4">
              Request a Quotation
            </h1>

            <p className="text-[13px] min-[375px]:text-sm sm:text-[15px] md:text-base lg:text-lg text-slate-800 md:text-slate-700 leading-snug sm:leading-relaxed max-w-lg font-normal">
              Have a project requirement or need technical assistance? Our team is ready to help you with the right construction chemical solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pt-6 pb-10 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-7 sm:gap-8 lg:gap-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 sm:mb-6">
                Direct Contact
              </h2>

              <div className="space-y-4 sm:space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <a
                    href="https://www.google.com/maps/place/Swaati+Enterprises/@18.6353026,73.7878763,792m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bc2b9cacb259dab:0xe8a624d8e92b2292!8m2!3d18.6352975!4d73.7904512!16s%2Fg%2F11j5fxb7qb?entry=ttu"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Swaati Enterprises Office Address in Google Maps"
                    className="w-12 h-12 bg-royal-100 hover:bg-royal-200 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  >
                    <svg width="24" height="24" className="w-6 h-6 text-royal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </a>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Office Address</h3>
                    <a
                      href="https://www.google.com/maps/place/Swaati+Enterprises/@18.6353026,73.7878763,792m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bc2b9cacb259dab:0xe8a624d8e92b2292!8m2!3d18.6352975!4d73.7904512!16s%2Fg%2F11j5fxb7qb?entry=ttu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-slate-600 hover:text-royal-600 text-sm leading-relaxed transition-colors"
                    >
                      Office No. 2, Building No. D<br />
                      Shraddha Garden, Gawade Park<br />
                      Opp Tata Motors, Chinchwad<br />
                      Pune – 411033
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" className="w-6 h-6 text-royal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Phone</h3>
                    <p className="text-slate-600 text-sm">
                      <a href="tel:+919370011133" className="hover:text-royal-600 inline-block py-0.5">+91 93700 11133</a>
                    </p>
                    <p className="text-slate-600 text-sm">
                      <a href="tel:+919371755337" className="hover:text-royal-600 inline-block py-0.5">+91 93717 55337</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" className="w-6 h-6 text-royal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Email</h3>
                    <p className="text-slate-600 text-sm">
                      <a href="mailto:info@swaatienterprises.com" className="hover:text-royal-600 inline-block py-0.5">
                        info@swaatienterprises.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" className="w-6 h-6 text-royal-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-1">Business Hours</h3>
                    <p className="text-slate-600 text-sm">Monday – Saturday</p>
                    <p className="text-slate-500 text-xs">9:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quotation Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-8 lg:p-10 border border-slate-200 shadow-sm">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">
                  Send Project Requirement
                </h2>
                <p className="text-slate-500 text-sm mb-6">
                  Fill in your details below and our team will contact you with product specifications and price quotations.
                </p>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
