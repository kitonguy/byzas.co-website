import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, Phone, ArrowRight, MessageCircle } from 'lucide-react';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import FAQSchema from '../components/FAQSchema';

export default function Home() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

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
      answer: 'Our fleet includes exclusively Mercedes-Benz vehicles: S-Class VIP sedans for executive travel, V-Class mobile offices for team transport, E-Class executive sedans, and Sprinter VIP vans for larger groups. All vehicles are less than 3 years old.',
    },
    {
      question: 'How far in advance should I book chauffeur services?',
      answer: 'We recommend booking at least 24 hours in advance for airport transfers and 48-72 hours for corporate roadshows or executive protection. However, our 24/7 team can accommodate last-minute requests subject to availability.',
    },
    {
      question: 'Do you work with international corporations and diplomatic missions?',
      answer: 'Yes. BYZAS serves Fortune 500 companies, diplomatic missions, international organizations, and UHNWIs. We understand protocol requirements, maintain strict confidentiality, and coordinate complex multi-city logistics.',
    },
  ];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        'name': 'BYZAS Luxury Chauffeur Services Turkey',
        'url': 'https://byzas.co',
        'telephone': mainHotline,
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': mainHotline, 'contactType': 'customer service' },
          { '@type': 'ContactPoint', 'telephone': whatsappNum, 'contactType': 'reservations' }
        ],
        'address': { '@type': 'PostalAddress', 'addressLocality': 'Istanbul', 'addressCountry': 'TR' },
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Izmir', 'Antalya'],
        'openingHours': 'Mo-Su 00:00-23:59',
        'priceRange': '$$$'
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>BYZAS | Luxury Chauffeur Service Turkey & VIP Transfer Istanbul</title>
        <meta name="description" content="50+ years heritage in luxury chauffeur services across Turkey. Mercedes-Benz fleet, executive protection, and VIP airport transfers in Istanbul, Ankara, Bodrum." />
        <link rel="canonical" href="https://byzas.co" />
      </Helmet>

      <SchemaMarkup schema={organizationSchema} />
      <FAQSchema />

      <div className="pt-20">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <picture>
            <source srcSet="/mercedes_s_class.webp" type="image/webp" media="(min-width: 768px)" />
            <img
              src="/mercedes_s_class.webp"
              alt="BYZAS Luxury Mercedes S-Class Chauffeur Service Turkey"
              width="1920" height="1080"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager" fetchpriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Luxury Chauffeur Service Turkey: <span className="block text-3xl md:text-5xl text-brushed-gold mt-2 font-light italic">Excellence in Motion</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed">
              Serving global leaders, corporations, and diplomats with uncompromising discretion, security, and reliability since 1975.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-lg hover:bg-white transition-all text-lg shadow-2xl">
                Get a Quote
              </Link>
              <a href={`https://wa.me/${whatsappLink}`} className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-lg backdrop-blur-sm flex items-center justify-center gap-2">
                <MessageCircle size={20} /> WhatsApp Booking
              </a>
            </div>
          </div>
        </section>

        {/* WHY BYZAS - FULL CONTENT RESTORED */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Why BYZAS? A Legacy of Trust and Excellence</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="max-w-5xl mx-auto space-y-6 text-gray-300 text-lg leading-relaxed mb-12">
              <p>
                BYZAS is built on more than 50 years of automotive heritage and two decades dedicated exclusively to luxury chauffeur services in Turkey. We are not a generic transfer company. We are your strategic logistics partner for high-profile travel, official visits, and executive roadshows.
              </p>
              <p>
                From Istanbul and Ankara to Bodrum and the Turkish Riviera, we support CEOs, diplomats, and ultra-high-net-worth individuals who expect absolute discretion, security, and punctuality. Every journey is planned in detail, from route selection to on-site coordination.
              </p>
              <p>
                Our chauffeurs are carefully selected, English-speaking professionals trained in international protocol, defensive driving, and VIP etiquette. They understand the stakes of every assignment, whether it is a confidential board meeting or an embassy visit.
              </p>
              <p>
                Learn more about <Link to="/about-us" className="text-brushed-gold hover:underline">our automotive heritage</Link> or explore our <Link to="/services" className="text-brushed-gold hover:underline">service portfolio</Link> designed for executive travel.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-4 p-6 bg-midnight-blue border border-brushed-gold/30 rounded-lg">
                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-200 text-lg leading-relaxed">{h}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CORE SERVICES - FULL CONTENT RESTORED */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Our Core Specializations</h2>
              <p className="text-gray-400 text-lg max-w-4xl mx-auto">Tailored chauffeur and secure transportation solutions for every journey across Turkey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="bg-darker-blue border border-brushed-gold/20 rounded-2xl p-8 hover:border-brushed-gold/60 transition-all">
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">VIP Airport Transfers</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Enjoy a seamless experience at Istanbul Airport (IST), Sabiha Gökçen (SAW), and Bodrum (BJV). Your chauffeur tracks your flight in real time, greets you with a personalized name board, and assists with luggage directly to your Mercedes.
                </p>
                <Link to="/services" className="text-brushed-gold font-bold flex items-center gap-2">Explore <ArrowRight size={18} /></Link>
              </div>

              <div className="bg-darker-blue border border-brushed-gold/20 rounded-2xl p-8 hover:border-brushed-gold/60 transition-all">
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">Executive Protection</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  When security is non-negotiable, our service combines security-trained chauffeurs and discreet coordination with your protection team. Ideal for diplomats and C-level executives requiring enhanced risk management.
                </p>
                <Link to="/services" className="text-brushed-gold font-bold flex items-center gap-2">Explore <ArrowRight size={18} /></Link>
              </div>

              <div className="bg-darker-blue border border-brushed-gold/20 rounded-2xl p-8 hover:border-brushed-gold/60 transition-all">
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">Corporate Roadshows</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Keep a dedicated chauffeur and Mercedes at your disposal by the hour or for multi-day itineraries. Perfect for investor roadshows, site visits, and complex event logistics in Istanbul and Ankara.
                </p>
                <Link to="/services" className="text-brushed-gold font-bold flex items-center gap-2">Explore <ArrowRight size={18} /></Link>
              </div>
            </div>
          </div>
        </section>

        {/* CITY HUBS - FULL CONTENT RESTORED */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-center">Serving Turkey's Business & Leisure Hubs</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
              <p className="text-gray-400 text-lg max-w-4xl mx-auto">BYZAS supports your agenda across Turkey's most important business centers and leisure destinations.</p>
            </div>

            <div className="space-y-12 max-w-5xl mx-auto">
              <div>
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">Istanbul</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Istanbul connects continents and markets. Our chauffeurs know every major district—from Levent and Maslak to Ataşehir—as well as key hotels and event venues. Whether it is high-level meetings or an international conference, we keep your movements smooth. <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline">Read our Istanbul VIP transfer guide</Link>.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">Ankara</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  In Ankara, protocol matters. We serve embassies and official delegations with chauffeurs who understand diplomatic etiquette and security requirements around government districts and ministries. <Link to="/blog/ankara-business-travel-guide" className="text-brushed-gold hover:underline">Discover our Ankara executive services</Link>.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">Bodrum & The Turkish Riviera</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  For leisure and lifestyle, our Bodrum service delivers professionalism in a relaxed setting. From private villa and yacht transfers to beach clubs, we handle the logistics so you can enjoy the coastline. <Link to="/blog/bodrum-luxury-travel-private-driver" className="text-brushed-gold hover:underline">Explore our Bodrum luxury travel guide</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ - FULL LIST RESTORED */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* BLOG RESOURCES - FULL CONTENT RESTORED */}
        <section className="py-24 bg-darker-blue border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Latest Insights & Essential Resources</h2>
              <p className="text-gray-400 text-lg">Expert guides for executive travel, security protocols, and events in Turkey.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'UEFA Final 2026 VIP Transport', link: '/blog/uefa-europa-league-final-2026-istanbul-vip-transport' },
                { title: 'Executive Protection Guide', link: '/blog/executive-protection-turkey-guide' },
                { title: 'Armored Vehicle Security', link: '/blog/armored-vehicle-rental-turkey-complete-security-guide' },
                { title: 'Corporate Roadshow Planning', link: '/blog/corporate-roadshows-turkey-guide' }
              ].map((b, i) => (
                <Link key={i} to={b.link} className="bg-midnight-blue p-6 rounded-xl border border-brushed-gold/10 hover:border-brushed-gold transition-all text-center">
                  <h3 className="text-white font-bold mb-4">{b.title}</h3>
                  <span className="text-brushed-gold text-sm font-medium">Read Guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 bg-brushed-gold text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-midnight-blue mb-10">Ready to Experience Excellence?</h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-12 py-5 bg-midnight-blue text-white font-bold rounded-lg shadow-2xl text-lg">Request Proposal</Link>
              <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="px-12 py-5 bg-white text-midnight-blue font-bold rounded-lg shadow-xl text-lg flex items-center justify-center gap-2">
                <Phone size={20} /> 24/7 Operations
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}