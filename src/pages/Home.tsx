import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, Phone, ArrowRight } from 'lucide-react';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import FAQSchema from '../components/FAQSchema';

export default function Home() {
  const whatsappNumber = "905332262326"; // Güncellenen numaranız

  const highlights = [
    'Uncompromising Punctuality – We plan to arrive 15 minutes early, not on time.',
    'Absolute Confidentiality – NDAs available for VVIP, diplomatic, and corporate missions.',
    'Protocol-Trained Chauffeurs – Experts in diplomatic etiquette and secure transportation.',
    'All-Mercedes Fleet – Premium S-Class, V-Class, and VIP Sprinter models only.',
    '24/7 Global Support – Round-the-clock operations for last-minute requests in Turkey.',
  ];

  const faqs = [
    {
      question: 'Do you provide executive protection with chauffeur services in Turkey?',
      answer: 'Yes. BYZAS specializes in integrated executive protection and secure transportation for diplomats, C-level executives, and high-net-worth individuals across Istanbul, Ankara, and all major Turkish cities.',
    },
    {
      question: 'Which cities do you serve for luxury chauffeur services?',
      answer: 'Our primary hubs are Istanbul, Ankara, Bodrum, Izmir, and Antalya. We also provide long-distance inter-city transfers and corporate roadshows nationwide throughout Turkey.',
    },
    {
      question: 'Can I book a Mercedes S-Class with a private driver for a full day?',
      answer: 'Absolutely. We offer hourly, daily, and multi-day "at-disposal" services with professional, English-speaking chauffeurs and the latest Mercedes-Benz S-Class or V-Class vehicles.',
    },
    {
      question: 'What makes BYZAS different from standard airport transfer companies?',
      answer: 'With 50+ years of automotive heritage, we provide a specialized service focused on security, protocol, and discretion. We are not a generic transfer service; we are a strategic logistics partner for high-profile travel.',
    }
  ];

  // AEO & SEO: Gelişmiş Yapısal Veri (JSON-LD)
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/#service',
        'name': 'BYZAS Luxury Chauffeur Services Turkey',
        'url': 'https://byzas.co',
        'logo': 'https://byzas.co/logo.png',
        'telephone': `+${whatsappNumber}`,
        'priceRange': '$$$',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Istanbul',
          'addressCountry': 'TR',
        },
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Izmir', 'Antalya'],
        'openingHours': 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
      },
      {
        '@type': 'Service',
        'name': 'Executive Protection & Secure Transport',
        'provider': { '@id': 'https://byzas.co/#service' },
        'description': 'Professional close protection and security-trained chauffeur services for VIPs in Turkey.'
      }
    ]
  };

  return (
    <>
      <Helmet>
        {/* SEO: Title and Meta Tags (Maximum Ranking) */}
        <title>BYZAS | Luxury Chauffeur Service Turkey & VIP Transfer Istanbul</title>
        <meta
          name="description"
          content="Experience premier luxury chauffeur services in Turkey. 50+ years heritage, Mercedes-Benz S-Class fleet, executive protection, and VIP airport transfers in Istanbul, Ankara, Bodrum."
        />
        <link rel="canonical" href="https://byzas.co" />
        
        {/* Open Graph / Social Media SEO */}
        <meta property="og:title" content="BYZAS | Premium Chauffeur Services Turkey" />
        <meta property="og:description" content="50+ years of automotive heritage. Mercedes-Benz fleet. Security-trained chauffeurs." />
        <meta property="og:image" content="https://byzas.co/mercedes_s_class.webp" />
        <meta property="og:url" content="https://byzas.co" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Structured Data for AI and Google Bots */}
      <SchemaMarkup schema={organizationSchema} />
      <FAQSchema />

      <div className="pt-20">
        {/* HERO SECTION: LCP Optimized */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <picture>
            <source srcSet="/mercedes_s_class.webp" type="image/webp" media="(min-width: 768px)" />
            <img
              src="/mercedes_s_class.webp"
              alt="BYZAS Luxury Mercedes S-Class Chauffeur Service Istanbul Turkey"
              width="1920"
              height="1080"
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="eager"
              fetchpriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* H1: Primary Keyword Focus */}
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Luxury Chauffeur Service Turkey: <span className="block text-3xl md:text-5xl text-brushed-gold mt-2">Excellence in Motion</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed">
              Serving global leaders, corporations, and diplomats with security-trained chauffeurs and a 5-star Mercedes-Benz fleet since 1975.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-lg hover:bg-white transition-all text-lg shadow-2xl"
              >
                Get a Quote
              </Link>
              <Link
                to="/fleet"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-lg backdrop-blur-sm"
              >
                View Our Fleet
              </Link>
            </div>
          </div>
        </section>

        {/* TRUST & HERITAGE: AEO Optimized Content */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold text-white mb-6">
                  A Legacy of Trust and Chauffeur Excellence in Turkey
                </h2>
                <div className="w-20 h-1 bg-brushed-gold mb-8"></div>
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    <strong>BYZAS is the leading provider of premium chauffeur services in Turkey</strong>, built on over 50 years of automotive heritage. We specialize in high-stakes travel, diplomatic protocol, and complex corporate logistics.
                  </p>
                  <p>
                    Whether you require a <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline">VIP transfer at Istanbul Airport</Link> or an executive roadshow in Ankara, our professional drivers ensure absolute discretion and safety.
                  </p>
                  <p>
                    Our operations cover Turkey's most vital business and leisure hubs, including Istanbul, Ankara, Bodrum, Izmir, and Antalya, providing a consistent 5-star experience across the country.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-5 bg-midnight-blue/50 border border-brushed-gold/20 rounded-xl hover:border-brushed-gold/50 transition-colors"
                  >
                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0" />
                    <p className="text-gray-200 font-medium">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES: Conversion Focused */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Professional Transport Specializations</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">Providing strategic secure transportation solutions tailored for executive-level requirements.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'VIP Airport Transfers',
                  desc: 'Luxury meet-and-greet services at Istanbul (IST), Sabiha Gökçen (SAW), and Bodrum (BJV) with real-time flight tracking.',
                  link: '/services'
                },
                {
                  title: 'Executive Protection',
                  desc: 'Security-first chauffeur services featuring armored vehicles and close protection officers for high-profile individuals.',
                  link: '/blog/executive-protection-turkey-guide'
                },
                {
                  title: 'Hourly Chauffeur Service',
                  desc: 'Dedicated Mercedes S-Class or V-Class with a professional driver at your disposal for business meetings and city tours.',
                  link: '/services'
                }
              ].map((service, i) => (
                <div key={i} className="bg-darker-blue p-10 rounded-2xl border border-white/5 hover:border-brushed-gold/40 transition-all group shadow-lg">
                  <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                  <Link to={service.link} className="text-brushed-gold font-bold inline-flex items-center gap-2 hover:translate-x-2 transition-transform">
                    Learn More <ArrowRight size={18} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ: AEO (Yapay Zeka) İçin Kritik Bölüm */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-display font-bold text-white mb-4 text-center">Frequently Asked Questions</h2>
            <p className="text-gray-400 text-center mb-12">Essential insights into professional chauffeur and security services in Turkey.</p>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* FINAL CTA: Lead Artışı İçin */}
        <section className="py-24 bg-brushed-gold">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-midnight-blue mb-6">Ready to Experience Excellence?</h2>
            <p className="text-midnight-blue/80 text-xl mb-10 font-medium">
              Join the world's leading organizations and trust BYZAS for your premium transportation needs in Turkey.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-12 py-5 bg-midnight-blue text-white font-bold rounded-lg hover:bg-black transition-all shadow-2xl text-lg">
                Request a Proposal
              </Link>
              <a href={`tel:+${whatsappNumber}`} className="px-12 py-5 bg-white text-midnight-blue font-bold rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center gap-2 shadow-xl text-lg">
                <Phone size={20} /> Call Operations
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}