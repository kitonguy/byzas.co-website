import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, Phone, ArrowRight, MessageCircle } from 'lucide-react';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import FAQSchema from '../components/FAQSchema';

export default function Home() {
  // Telefon Stratejisi
  const mainHotline = "+90 543 480 8877";
  const whatsappNumber = "905332262326"; 

  const highlights = [
    'Uncompromising Punctuality – We plan to arrive 15 minutes early, not on time.',
    'Absolute Confidentiality – NDAs for VVIP, diplomatic, and corporate missions.',
    'Protocol-Trained Chauffeurs – Experts in diplomatic etiquette and secure transport.',
    'All-Mercedes Fleet – Premium S-Class, V-Class, and VIP Sprinter models only.',
    '24/7 Executive Support – Round-the-clock operations across all Turkey hubs.',
  ];

  const faqs = [
    {
      question: 'Do you provide executive protection with chauffeur services in Turkey?',
      answer: 'Yes. BYZAS specializes in integrated executive protection and secure transportation for diplomats, C-level executives, and high-net-worth individuals in Istanbul, Ankara, and Bodrum.',
    },
    {
      question: 'How can I book a luxury Mercedes chauffeur in Istanbul?',
      answer: 'You can book via our 24/7 hotline at +90 543 480 8877 or send an instant message to our WhatsApp reservation desk at +90 533 226 2326 for a quick quote.',
    }
  ];

  // AEO & SEO: İki Telefonlu Gelişmiş Şema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/#service',
        'name': 'BYZAS Luxury Chauffeur Services Turkey',
        'url': 'https://byzas.co',
        'logo': 'https://byzas.co/logo.png',
        'contactPoint': [
          {
            '@type': 'ContactPoint',
            'telephone': mainHotline,
            'contactType': 'customer service',
            'availableLanguage': ['en', 'tr']
          },
          {
            '@type': 'ContactPoint',
            'telephone': `+${whatsappNumber}`,
            'contactType': 'reservations',
            'availableLanguage': ['en', 'tr']
          }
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
        <meta name="description" content="Experience premier luxury chauffeur services in Turkey. 50+ years heritage, Mercedes-Benz S-Class fleet, and executive protection in Istanbul, Ankara, Bodrum." />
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
              Luxury Chauffeur Service Turkey: <span className="block text-3xl md:text-5xl text-brushed-gold mt-2">Excellence in Motion</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto">
              Serving global leaders and diplomats with security-trained chauffeurs and a 5-star Mercedes-Benz fleet since 1975.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-lg hover:bg-white transition-all text-lg shadow-2xl">
                Get a Quote
              </Link>
              <a href={`https://wa.me/${whatsappNumber}`} className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-lg backdrop-blur-sm flex items-center justify-center gap-2">
                <MessageCircle size={20} /> WhatsApp Booking
              </a>
            </div>
          </div>
        </section>

        {/* TRUST & HERITAGE */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold text-white mb-6">A Legacy of Chauffeur Excellence in Turkey</h2>
                <div className="w-20 h-1 bg-brushed-gold mb-8"></div>
                <div className="space-y-6 text-gray-300 text-lg">
                  <p><strong>BYZAS is the premier provider of premium chauffeur services in Turkey</strong>, specializing in high-stakes travel and complex corporate logistics.</p>
                  <p>From <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline">Istanbul VIP transfers</Link> to secure roadshows in Ankara, we ensure absolute discretion.</p>
                </div>
              </div>
              <div className="space-y-4">
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-midnight-blue/50 border border-brushed-gold/20 rounded-xl">
                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0" />
                    <p className="text-gray-200 font-medium">{h}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="py-24 bg-midnight-blue text-center">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-16">Professional Specializations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                { title: 'Airport Transfers', desc: 'Seamless arrivals at IST, SAW, and BJV with real-time tracking.' },
                { title: 'Executive Protection', desc: 'Security-first transport with retired Special Forces personnel.' },
                { title: 'Hourly Chauffeur', desc: 'Professional driver and Mercedes S-Class at your disposal.' }
              ].map((s, i) => (
                <div key={i} className="bg-darker-blue p-10 rounded-2xl border border-white/5 hover:border-brushed-gold/40 transition-all">
                  <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">{s.title}</h3>
                  <p className="text-gray-400 mb-6">{s.desc}</p>
                  <Link to="/services" className="text-brushed-gold font-bold flex items-center gap-2">Explore <ArrowRight size={18} /></Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 bg-brushed-gold">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-midnight-blue mb-10">Experience the Gold Standard</h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-12 py-5 bg-midnight-blue text-white font-bold rounded-lg shadow-2xl text-lg">Request Proposal</Link>
              <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="px-12 py-5 bg-white text-midnight-blue font-bold rounded-lg shadow-xl text-lg flex items-center justify-center gap-2">
                <Phone size={20} /> 24/7 Hotline
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}