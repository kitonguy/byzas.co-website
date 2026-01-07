import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, MessageCircle, Phone } from 'lucide-react'; // Yeni ikonlar
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import FAQSchema from '../components/FAQSchema';

export default function Home() {
  const highlights = [
    'Uncompromising Punctuality – We arrive 15 minutes early for every assignment.',
    'Absolute Confidentiality – NDA-backed private chauffeur services for VVIPs.',
    'Protocol-Trained Chauffeurs – Experts in diplomatic and corporate etiquette.',
    'All-Mercedes Fleet – Premium S-Class, V-Class, and VIP Sprinter vehicles.',
    '24/7 Operations – Real-time support for urgent chauffeur requests in Turkey.',
  ];

  const faqs = [
    {
      question: 'Do you provide executive protection together with chauffeur services in Turkey?',
      answer: 'Yes, BYZAS provides integrated executive protection and secure transportation services. Our security-trained chauffeurs specialize in protecting diplomats, C-level executives, and high-net-worth individuals across Istanbul and Ankara.',
    },
    {
      question: 'Which cities in Turkey do you provide luxury chauffeur services?',
      answer: 'BYZAS operates primarily in Istanbul, Ankara, Bodrum, Izmir, and Antalya. We offer seamless inter-city transfers and long-distance executive travel with dedicated local operations teams.',
    },
    {
      question: 'Can I book a private Mercedes chauffeur for a full day?',
      answer: 'Absolutely. Our "at-disposal" service allows you to book a professional chauffeur and a Mercedes-Benz vehicle for half-day, full-day, or multi-day corporate assignments and roadshows.',
    },
    {
        question: 'What types of Mercedes-Benz vehicles are available in your fleet?',
        answer: 'Our fleet exclusively features the latest Mercedes-Benz models: S-Class VIP sedans, V-Class mobile offices, and VIP Sprinter vans, all maintained to the highest manufacturer standards.',
    }
  ];

  // Gelişmiş SEO Verisi: LocalBusiness + Service birleşimi
  const comprehensiveSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/#organization',
        'name': 'BYZAS Luxury Chauffeur Services',
        'url': 'https://byzas.co',
        'telephone': '+90-543-480-8877',
        'priceRange': '$$$',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Istanbul',
          'addressCountry': 'TR',
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': '41.0082',
          'longitude': '28.9784',
        },
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Izmir', 'Antalya'],
        'openingHours': 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
      },
      {
        '@type': 'Service',
        'name': 'VIP Airport Transfer Istanbul',
        'provider': { '@id': 'https://byzas.co/#organization' },
        'description': 'Premium meet and greet chauffeur services at Istanbul Airport (IST) and Sabiha Gökçen (SAW).'
      },
      {
        '@type': 'Service',
        'name': 'Executive Protection Turkey',
        'provider': { '@id': 'https://byzas.co/#organization' },
        'description': 'Secure transportation and close protection services for high-profile individuals.'
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>BYZAS | Luxury Chauffeur Service Turkey & VIP Transfers Istanbul</title>
        <meta
          name="description"
          content="BYZAS offers premium chauffeur services in Turkey. Specializing in Mercedes S-Class transfers, executive protection, and VIP airport logistics in Istanbul, Ankara, and Bodrum."
        />
        <link rel="canonical" href="https://byzas.co" />
        {/* Open Graph Tags */}
        <meta property="og:title" content="BYZAS | Premium Chauffeur Services Turkey" />
        <meta property="og:description" content="50+ years of automotive heritage. Mercedes-Benz fleet. Executive protection. Experience excellence in motion." />
        <meta property="og:image" content="https://byzas.co/mercedes_s_class.webp" />
        <meta property="og:type" content="website" />
      </Helmet>

      <SchemaMarkup schema={comprehensiveSchema} />
      <FAQSchema />

      {/* LEAD GENERATION: Floating WhatsApp Button (Resimdeki butonun işlevsel hali) */}
      <a 
        href="https://wa.me/905434808877" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={32} />
        <span className="absolute -top-2 -right-1 bg-red-600 text-[10px] font-bold px-2 py-1 rounded-full animate-pulse">24/7</span>
      </a>

      <div className="pt-20">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <picture>
            <source srcSet="/mercedes_s_class_mobile.webp" media="(max-width: 768px)" />
            <img
              src="/mercedes_s_class.webp"
              alt="BYZAS Luxury Mercedes S-Class Chauffeur Service Turkey"
              width="1920"
              height="1080"
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="eager"
              fetchpriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* SEO Odaklı H1: Görünüş aynı, Google için daha güçlü */}
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Excellence in Motion: <span className="block text-3xl md:text-5xl opacity-90">Luxury Chauffeur Service in Turkey</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed">
              Serving global leaders and corporations with uncompromising discretion, security-trained chauffeurs, and a 5-star Mercedes-Benz fleet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-lg hover:bg-white transition-all text-lg shadow-xl">
                Get a Quote
              </Link>
              <Link to="/fleet" className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-lg backdrop-blur-sm">
                View Our Fleet
              </Link>
            </div>
          </div>
        </section>

        {/* TRUST & HERITAGE SECTION */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold text-white mb-6">
                  A Legacy of Trust and Executive Excellence
                </h2>
                <div className="w-20 h-1 bg-brushed-gold mb-8"></div>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    <strong>BYZAS is the premier provider of luxury chauffeur services in Turkey</strong>, built on over 50 years of automotive heritage and 20+ years of VIP transportation expertise.
                  </p>
                  <p>
                    From Istanbul and Ankara to the Turkish Riviera, we are the trusted logistics partner for Fortune 500 companies, diplomatic missions, and ultra-high-net-worth individuals who demand perfection.
                  </p>
                  <p>
                    Our chauffeurs are more than drivers; they are English-speaking professionals trained in international protocol and defensive driving, ensuring your safety and punctuality in every city.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-4 p-5 bg-midnight-blue/50 border border-brushed-gold/20 rounded-xl hover:border-brushed-gold/50 transition-colors">
                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0" />
                    <p className="text-gray-200 font-medium">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Our Core Specializations</h2>
              <p className="text-gray-400 text-lg">Tailored secure transport solutions across the Turkish Republic.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'VIP Airport Transfers',
                  desc: 'Seamless arrivals at IST, SAW, and BJV with real-time flight tracking and professional meet-and-greet services.',
                  link: '/services'
                },
                {
                  title: 'Executive Protection',
                  desc: 'Security-first transportation with close protection officers for diplomats and high-profile corporate visitors.',
                  link: '/services'
                },
                {
                  title: 'Corporate Roadshows',
                  desc: 'Complex multi-city itinerary coordination with a dedicated Mercedes S-Class or V-Class and professional chauffeur.',
                  link: '/services'
                }
              ].map((service, i) => (
                <div key={i} className="bg-darker-blue p-10 rounded-2xl border border-white/5 hover:border-brushed-gold/40 transition-all group">
                  <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                  <Link to={service.link} className="text-brushed-gold font-bold inline-flex items-center gap-2 hover:underline">
                    Explore Service <span className="text-xl">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION (AEO İçin Kritik) */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-display font-bold text-white mb-4 text-center">Frequently Asked Questions</h2>
              <p className="text-gray-400">Essential information about chauffeur services in Turkey.</p>
            </div>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 bg-brushed-gold">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-midnight-blue mb-6">Ready for a Seamless Journey?</h2>
            <p className="text-midnight-blue/80 text-xl mb-10 font-medium">
              Join the world's leading organizations and experience the gold standard of Turkish hospitality and transport.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-12 py-5 bg-midnight-blue text-white font-bold rounded-lg hover:bg-black transition-all shadow-2xl">
                Request a Proposal
              </Link>
              <a href="tel:+905434808877" className="px-12 py-5 bg-white text-midnight-blue font-bold rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                <Phone size={20} /> Call Operations
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}