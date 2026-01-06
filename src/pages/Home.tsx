import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check } from 'lucide-react';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import FAQSchema from '../components/FAQSchema';

export default function Home() {
  const highlights = [
    'Uncompromising Punctuality – We plan to arrive 15 minutes early, not on time.',
    'Absolute Confidentiality – NDAs available on request; conversations remain strictly private.',
    'Protocol-Trained Chauffeurs – Experienced with diplomatic, corporate, and event protocols.',
    'All-Mercedes Fleet – S-Class, V-Class, and VIP Sprinter, maintained to manufacturer standards.',
    '24/7 Operations – Round-the-clock support for last-minute changes and urgent requests.',
  ];

  const faqs = [
    {
      question: 'Do you provide executive protection together with chauffeur services?',
      answer: 'Yes. BYZAS offers executive protection and secure transportation for diplomats, C-level executives, public figures, and high-net-worth individuals. Our security-trained chauffeurs coordinate with your existing protection team and follow strict protocols.',
    },
    {
      question: 'Which cities do you serve in Turkey?',
      answer: 'Our primary hubs are Istanbul, Ankara, Bodrum, Izmir, and Antalya. We also coordinate long-distance and inter-city transfers on request, with dedicated operations teams in each major city ensuring consistent service quality nationwide.',
    },
    {
      question: 'Can I keep a chauffeur and vehicle for a full day or multiple days?',
      answer: 'Absolutely. You can book a chauffeur and Mercedes at your disposal for a half-day, full day, or multi-day assignment. This is ideal for corporate roadshows, investor meetings, site visits, and extended business trips across Turkey.',
    },
    {
      question: 'What types of Mercedes-Benz vehicles are in your fleet?',
      answer: 'Our fleet includes exclusively Mercedes-Benz vehicles: S-Class VIP sedans for executive travel, V-Class mobile offices for team transport, E-Class executive sedans, and Sprinter VIP vans for larger groups. All vehicles are less than 3 years old and maintained to manufacturer standards.',
    },
    {
      question: 'How far in advance should I book chauffeur services?',
      answer: 'We recommend booking at least 24 hours in advance for airport transfers and 48-72 hours for corporate roadshows, multi-day assignments, or executive protection services. However, our 24/7 operations team can accommodate last-minute requests subject to availability.',
    },
    {
      question: 'Do you work with international corporations and diplomatic missions?',
      answer: 'Yes. BYZAS serves Fortune 500 companies, diplomatic missions, international organizations, and ultra-high-net-worth individuals. We understand protocol requirements, maintain strict confidentiality, and coordinate complex multi-city logistics for official visits and corporate events.',
    },
  ];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BYZAS.CO',
    description: 'Luxury chauffeur services in Turkey with 50+ years of automotive heritage',
    url: 'https://byzas.co',
    logo: 'https://byzas.co/logo.png',
    foundingDate: '1975',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+90-543-480-8877',
      contactType: 'customer service',
      areaServed: 'TR',
      availableLanguage: ['en', 'tr'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Istanbul',
      addressCountry: 'TR',
    },
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LimousineService',
    name: 'BYZAS.CO',
    description: 'Premium chauffeur service in Turkey with 50+ years of automotive heritage and 20+ years of luxury chauffeur excellence',
    url: 'https://byzas.co',
    telephone: '+90-543-480-8877',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Istanbul',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '41.0082',
      longitude: '28.9784',
    },
    areaServed: [
      'Istanbul',
      'Ankara',
      'Bodrum',
      'Izmir',
      'Antalya',
    ],
    openingHours: 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://byzas.co',
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>BYZAS | Premium Chauffeur Services & VIP Transportation Turkey</title>
        <meta
          name="description"
          content="Experience excellence in luxury chauffeur services across Turkey. 50+ years automotive heritage, Mercedes-Benz fleet, executive protection, and VIP airport transfers in Istanbul, Ankara, Bodrum."
        />
        <meta
          name="keywords"
          content="luxury chauffeur Turkey, VIP transportation Istanbul, executive protection, Mercedes S-Class chauffeur, airport transfer Turkey, corporate transportation"
        />
        <link rel="canonical" href="https://byzas.co" />

        {/* Open Graph Tags */}
        <meta property="og:title" content="BYZAS | Premium Chauffeur Services Turkey" />
        <meta
          property="og:description"
          content="Experience excellence in luxury chauffeur services across Turkey. 50+ years automotive heritage, Mercedes-Benz fleet, and executive protection."
        />
        <meta property="og:image" content="https://byzas.co/mercedes_s_class.webp" />
        <meta property="og:url" content="https://byzas.co" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="BYZAS | Premium Chauffeur Services Turkey" />
        <meta name="twitter:description" content="50+ years automotive heritage. Mercedes-Benz fleet. Executive protection. VIP airport transfers across Turkey." />
        <meta name="twitter:image" content="https://byzas.co/mercedes_s_class.webp" />
      </Helmet>

      <SchemaMarkup schema={organizationSchema} />
      <SchemaMarkup schema={localBusinessSchema} />
      <FAQSchema />
      <SchemaMarkup schema={breadcrumbSchema} />

      <div className="pt-20">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <picture>
            <source
              srcSet="/mercedes_s_class.webp"
              type="image/webp"
              media="(min-width: 768px)"
            />
            <img
              src="/mercedes_s_class.webp"
              alt="BYZAS Executive Chauffeur Service Istanbul - Premium Mercedes-Benz S-Class for VIP Transfers"
              width="1920"
              height="1080"
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="eager"
              fetchpriority="high"
              decoding="sync"
              style={{
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden',
              }}
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" style={{ transform: 'translateZ(0)' }}></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Excellence in Motion: Premium Chauffeur Services in Turkey
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
              Serving global leaders, corporations, and diplomats with uncompromising discretion, security, and reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"
                style={{ transform: 'translateZ(0)' }}
              >
                Get a Quote
              </Link>
              <Link
                to="/fleet"
                className="px-8 py-4 bg-transparent border-2 border-brushed-gold text-brushed-gold font-semibold rounded-lg hover:bg-brushed-gold/10 transition-default text-lg"
                style={{ transform: 'translateZ(0)' }}
              >
                View Our Fleet
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Why BYZAS? A Legacy of Trust and Excellence
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            </div>

            <div className="max-w-5xl mx-auto space-y-6 text-gray-300 text-lg leading-relaxed mb-12">
              <p>
                BYZAS is built on more than 50 years of automotive heritage and two decades dedicated exclusively to luxury chauffeur services in Turkey. We are not a generic transfer company. We are your strategic logistics partner for high-profile travel, official visits, and executive roadshows.
              </p>
              <p>
                From Istanbul and Ankara to Bodrum and the Turkish Riviera, we support CEOs, diplomats, and ultra-high-net-worth individuals who expect absolute discretion, security, and punctuality. Every journey is planned in detail, from route selection to on-site coordination.
              </p>
              <p>
                Our chauffeurs are carefully selected, English-speaking professionals trained in international protocol, defensive driving, and VIP etiquette. They understand the stakes of every assignment, whether it is a confidential board meeting, an embassy visit, or a private leisure itinerary.
              </p>
              <p>
                Learn more about <Link to="/about-us" className="text-brushed-gold hover:underline">our automotive heritage and company story</Link>, or explore our <Link to="/services" className="text-brushed-gold hover:underline">comprehensive service portfolio</Link> designed for executive travel.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-midnight-blue border border-brushed-gold/30 rounded-lg"
                >
                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Our Core Services
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
              <p className="text-gray-300 text-lg max-w-4xl mx-auto">
                Tailored chauffeur and secure transportation solutions for every kind of journey across Turkey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-darker-blue border border-brushed-gold/30 rounded-lg p-8 hover:border-brushed-gold/60 transition-default">
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                  VIP Airport Transfers
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Enjoy a seamless arrival or departure experience at Istanbul Airport (IST), Sabiha Gökçen (SAW), Bodrum (BJV), Izmir (ADB), and Antalya (AYT). Your chauffeur tracks your flight in real time, greets you at the arrivals hall with a personalized name board, assists with luggage, and escorts you directly to your Mercedes.
                </p>
                <Link to="/services" className="text-brushed-gold hover:text-white transition-default inline-flex items-center">
                  Learn More →
                </Link>
              </div>

              <div className="bg-darker-blue border border-brushed-gold/30 rounded-lg p-8 hover:border-brushed-gold/60 transition-default">
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                  Executive Protection & Secure Transportation
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  When security is non-negotiable, our executive protection service combines security-trained chauffeurs, secure routing, and discreet coordination with your existing protection team. Ideal for diplomats, C-level executives, and high-profile visitors who require enhanced situational awareness and risk management.
                </p>
                <Link to="/services" className="text-brushed-gold hover:text-white transition-default inline-flex items-center">
                  Learn More →
                </Link>
              </div>

              <div className="bg-darker-blue border border-brushed-gold/30 rounded-lg p-8 hover:border-brushed-gold/60 transition-default">
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                  Hourly Chauffeur & Corporate Roadshows
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Keep a dedicated chauffeur and Mercedes at your disposal by the hour, for a full day, or for multi-day itineraries. Perfect for back-to-back meetings, investor roadshows, site visits, and event logistics in Istanbul, Ankara, and beyond.
                </p>
                <Link to="/services" className="text-brushed-gold hover:text-white transition-default inline-flex items-center">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Serving Turkey's Key Business and Leisure Hubs
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
              <p className="text-gray-300 text-lg max-w-4xl mx-auto mb-12">
                BYZAS supports your agenda across Turkey's most important business centers and leisure destinations. With a 24/7 operations team and a fully coordinated fleet, we ensure consistency of service wherever your itinerary takes you.
              </p>
            </div>

            <div className="space-y-12 max-w-5xl mx-auto">
              <div>
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                  Istanbul
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Istanbul connects continents, markets, and cultures. Our chauffeurs know every major business district—from Levent and Maslak to Ataşehir—as well as key hotels, embassies, and event venues. Whether you are attending high-level meetings or hosting an international conference, we keep your movements smooth and predictable. <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline">Read our complete Istanbul VIP transfer guide</Link>.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                  Ankara
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  In Ankara, protocol matters. We serve embassies, international organizations, and official delegations with chauffeurs who understand diplomatic etiquette, security requirements, and the importance of discretion around government districts and ministries. <Link to="/blog/ankara-business-travel-guide" className="text-brushed-gold hover:underline">Discover our Ankara executive services</Link>.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                  Bodrum & The Turkish Riviera
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  For leisure and lifestyle travel, our Bodrum and Turkish Riviera service delivers the same level of professionalism in a more relaxed setting. From private villa and yacht transfers to boutique hotels and beach clubs, we handle the logistics so you can focus on enjoying the coastline. <Link to="/blog/bodrum-luxury-travel-private-driver" className="text-brushed-gold hover:underline">Explore our Bodrum luxury travel guide</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>
            </div>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* ✅ NEW SECTION: LATEST INSIGHTS & ESSENTIAL RESOURCES */}
        <section className="py-16 bg-[#1a1a1a] border-t border-brushed-gold/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Latest Insights & Essential Resources
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                Expert guides for executive travel, security protocols, and major events in Turkey
              </p>
            </div>

            {/* Resource Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Card 1: UEFA Europa League Final 2026 */}
              <Link 
                to="/blog/uefa-europa-league-final-2026-istanbul-vip-transport"
                className="group bg-midnight-blue rounded-lg p-6 hover:bg-darker-blue transition-default border border-brushed-gold/20 hover:border-brushed-gold/40"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-14 h-14 bg-brushed-gold/10 rounded-full flex items-center justify-center group-hover:bg-brushed-gold/20 transition-default">
                    <svg className="w-7 h-7 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                    UEFA Europa League Final 2026 VIP Transport
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Exclusive match-day logistics, VIP transfers to Atatürk Olympic Stadium, and luxury hospitality coordination
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    Read Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-default" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 2: Executive Protection Guide */}
              <Link 
                to="/blog/executive-protection-turkey-guide"
                className="group bg-midnight-blue rounded-lg p-6 hover:bg-darker-blue transition-default border border-brushed-gold/20 hover:border-brushed-gold/40"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-14 h-14 bg-brushed-gold/10 rounded-full flex items-center justify-center group-hover:bg-brushed-gold/20 transition-default">
                    <svg className="w-7 h-7 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                    Executive Protection & Security Guide
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Comprehensive security protocols, threat assessment, and close protection services for VIPs traveling in Turkey
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    Read Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-default" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 3: Armored Vehicle Security Guide */}
              <Link 
                to="/blog/armored-vehicle-rental-turkey-complete-security-guide"
                className="group bg-midnight-blue rounded-lg p-6 hover:bg-darker-blue transition-default border border-brushed-gold/20 hover:border-brushed-gold/40"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-14 h-14 bg-brushed-gold/10 rounded-full flex items-center justify-center group-hover:bg-brushed-gold/20 transition-default">
                    <svg className="w-7 h-7 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                    Armored Vehicle Rental & Complete Security Guide
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    B6/B7 ballistic protection, secure convoy operations, and high-security transport solutions
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    Read Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-default" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 4: Corporate Roadshow Planning */}
              <Link 
                to="/blog/corporate-roadshows-turkey-guide"
                className="group bg-midnight-blue rounded-lg p-6 hover:bg-darker-blue transition-default border border-brushed-gold/20 hover:border-brushed-gold/40"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-14 h-14 bg-brushed-gold/10 rounded-full flex items-center justify-center group-hover:bg-brushed-gold/20 transition-default">
                    <svg className="w-7 h-7 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                    Corporate Roadshow Planning in Turkey
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Multi-city logistics, investor presentations, factory visits, and executive itinerary coordination
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    Read Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-default" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

            </div>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Ready to Experience Excellence?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Request your personalized quote today and discover why Fortune 500 companies
              and diplomatic missions trust BYZAS for their transportation needs. View our <Link to="/fleet" className="text-brushed-gold hover:underline">Mercedes-Benz fleet</Link> or <Link to="/services" className="text-brushed-gold hover:underline">explore all services</Link>.
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"
            >
              Get a Quote
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
