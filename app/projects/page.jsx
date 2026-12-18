import ProjectShowcase from '@/components/ProjectShowcase';

export const metadata = {
  title: 'Selected Projects - Swaati Enterprises',
  description:
    'Explore completed construction chemical and engineering projects supplied and supported by Swaati Enterprises across Pune and Western Maharashtra.',
  alternates: {
    canonical: '/projects/',
  },
  openGraph: {
    title: 'Selected Projects - Swaati Enterprises',
    description:
      'Explore completed construction chemical and engineering projects supplied and supported by Swaati Enterprises across Pune and Western Maharashtra.',
    url: '/projects/',
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Main Project Showcase Section */}
      <section className="pt-7 pb-10 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Compact Editorial Introduction */}
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-12">
            <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-bold text-royal-900 tracking-tight leading-[1.18]">
              Real Applications.{' '}
              <span className="text-royal-600">Proven Performance.</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl mx-auto leading-relaxed">
              A showcase of construction projects where reliable products and technical expertise come together.
            </p>
          </div>

          <h2 className="sr-only">Featured Project Galleries</h2>
          <ProjectShowcase />
        </div>
      </section>

      {/* Technical Consultation CTA */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-royal-700 to-royal-900 rounded-2xl p-6 sm:p-10 lg:p-12 text-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
              Planning a Similar Construction or Repair Project?
            </h2>
            <p className="text-royal-200 text-sm sm:text-base mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              Our technical team provides material specification recommendations, site evaluation, and authorized supply support.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <a
                href="https://wa.me/919371755337?text=Hello%20Swaati%20Enterprises%2C%20I%20would%20like%20to%20consult%20about%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-royal-700 px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-semibold hover:bg-royal-50 transition-all inline-block shadow-lg text-center w-full sm:w-auto"
              >
                Consult on WhatsApp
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
