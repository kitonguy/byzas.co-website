import { Link } from 'react-router-dom';
import { Check, Phone, MessageCircle, ArrowRight, BookOpen } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

export default function Fleet() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const vehicles = [
    {
      name: 'Mercedes-Benz S-Class',
      tagline: 'Flagship VIP Sedan',
      image: '/fleet-s-class.webp',
      alt: 'Ultra-luxury Mercedes-Benz S-Class VIP interior with executive amenities in Turkey',
      capacity: 'Up to 3 passengers',
      features: [
        'Massage seats with climate control',
        'Privacy blinds for rear passengers',
        'Premium multimedia system',
        'Wi-Fi connectivity and wireless charging',
      ],
      ideal: ['Executive airport transfers', 'Diplomatic meetings', 'VIP events', 'High-profile business travel'],
      cta: 'Book S-Class',
    },
    {
      name: 'Mercedes-Benz V-Class',
      tagline: 'The Mobile Office',
      image: '/fleet-v-class.webp',
      alt: 'Bespoke Mercedes-Benz V-Class mobile office with starry ceiling and conference seating Turkey',
      capacity: '6 passengers with working space',
      features: [
        'Conference-ready seating configuration',
        'Integrated work surfaces/tables',
        'High-speed Wi-Fi and power outlets',
        'Climate-controlled environment',
      ],
      ideal: ['Corporate roadshows', 'Business meetings en route', 'Team delegation transport', 'Multi-city business trips'],
      cta: 'Book V-Class',
    },
    {
      name: 'Mercedes-Benz E-Class',
      tagline: 'Executive Sedan',
      image: '/fleet-e-class.webp',
      alt: 'Elegant Mercedes-Benz E-Class interior for professional executive transfers Istanbul',
      capacity: 'Up to 3 passengers',
      features: [
        'Premium leather interior',
        'Advanced climate control',
        'Spacious trunk for luggage',
        'Professional chauffeur service',
      ],
      ideal: ['Business professionals', 'Airport transfers', 'Daily executive transport'],
      cta: 'Book E-Class',
    },
    {
      name: 'Mercedes-Benz Sprinter',
      tagline: 'VIP Group Transportation',
      image: '/fleet-sprinter-vip.webp',
      alt: 'VIP Mercedes-Benz Sprinter 16-seater with luxury leather seats Turkey',
      capacity: '14-16 passengers',
      features: [
        'Premium VIP leather reclining seats',
        'Individual climate controls',
        'Ample luggage capacity',
        'Entertainment system and Wi-Fi',
      ],
      ideal: ['Group delegations', 'Large corporate events', 'Conference transportation'],
      cta: 'Book Sprinter',
    },
  ];

  const faqs = [
    {
      question: 'Can I request a specific Mercedes-Benz model in Turkey?',
      answer: 'Yes. You can specify your preferred Mercedes model (S-Class, V-Class, E-Class, or Sprinter) during the quote request process. We recommend booking in advance for guaranteed availability of your preferred vehicle.',
    },
    {
      question: 'Are armored Mercedes vehicles available for rent in Turkey?',
      answer: 'Yes. We maintain armored Mercedes S-Class and Sprinter vehicles with B6/B7 ballistic protection levels for high-security requirements. These specialized vehicles are staffed exclusively by retired Turkish Special Forces personnel trained in executive protection and defensive driving.',
    },
    {
      question: 'How often are BYZAS fleet vehicles maintained?',
      answer: 'All vehicles are serviced exclusively at authorized Mercedes-Benz service centers with genuine parts. Every vehicle undergoes daily inspections, detailing, and sanitization before every trip. Our fleet is continuously refreshed to ensure all vehicles remain less than three years old.',
    },
    {
      question: 'Do you support large groups and corporate events with VIP Sprinters?',
      answer: 'Yes. Our Mercedes Sprinter vehicles accommodate 14-16 passengers with premium VIP seating, making them ideal for group delegations, large corporate events, and conference transportation in Istanbul and Ankara.',
    },
    {
      question: 'What amenities are standard in BYZAS luxury vehicles?',
      answer: 'All vehicles feature premium leather interiors, advanced climate control, Wi-Fi connectivity, and professional chauffeur service. Higher-tier vehicles include massage seats, privacy blinds, multimedia systems, and conference seating.',
    },
  ];

  const fleetSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/#fleet',
        'name': 'BYZAS Luxury Mercedes-Benz Fleet Turkey',
        'description': 'Exclusive Mercedes-Benz S-Class, V-Class, and VIP Sprinter fleet for professional chauffeur services in Turkey.',
        'url': 'https://byzas.co/fleet',
        'telephone': mainHotline,
        'priceRange': '$$$',
        'address': { '@type': 'PostalAddress', 'addressLocality': 'Istanbul', 'addressCountry': 'TR' },
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Izmir', 'Antalya']
      },
      {
        '@type': 'FAQPage',
        'mainEntity': faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': { '@type': 'Answer', 'text': faq.answer }
        }))
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Mercedes Fleet Turkey | VIP S-Class & V-Class Chauffeur Service</title>
        <meta name="description" content="Exclusively Mercedes-Benz fleet: S-Class VIP sedans, V-Class mobile offices, Sprinter vans. Armored B6/B7 options. Book: +90 543 480 8877" />
        <link rel="canonical" href="https://byzas.co/fleet" />
      </Helmet>

      <SchemaMarkup schema={fleetSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Fleet', url: 'https://byzas.co/fleet' }
      ]} />

      <div className="pt-20">
        {/* HERO SECTION */}
        <section className="relative py-32 bg-midnight-blue overflow-hidden">
          <picture>
            <source srcSet="/fleet-hero-sprinter.webp" type="image/webp" />
            <img
              src="/fleet-hero-sprinter.webp"
              alt="BYZAS Premium Mercedes-Benz Fleet Turkey"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
              Mercedes-Benz Fleet Turkey: <span className="block text-brushed-gold mt-2">Luxury VIP Transportation</span>
            </h1>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light">
              Exclusively Mercedes-Benz. Meticulously maintained. Always ready for executive missions across Turkey.
            </p>
          </div>
        </section>

        {/* INTRODUCTION - CONTENT RESTORED */}
        <section className="py-20 bg-darker-blue border-b border-white/5">
          <div className="max-w-5xl mx-auto px-4 text-center space-y-8">
            <p className="text-gray-300 text-lg leading-relaxed">
              At BYZAS, we operate an exclusively Mercedes-Benz fleet, featuring the latest models across multiple categories. All vehicles are equipped with premium amenities including leather interiors, climate control, Wi-Fi, and privacy features.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Every vehicle in our fleet is less than three years old and serviced exclusively at authorized Mercedes-Benz service centers. For clients requiring enhanced security, we provide specialized armored vehicles with B6/B7 protection levels upon request. Learn more about our <Link to="/services" className="text-brushed-gold hover:underline font-bold">executive protection services</Link> or explore our <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline font-bold">VIP airport transfer capabilities</Link>.
            </p>
          </div>
        </section>

        {/* VEHICLE GRID - CONTENT RESTORED */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {vehicles.map((vehicle, index) => (
                <article key={index} className="bg-darker-blue rounded-2xl overflow-hidden shadow-2xl border border-white/5 group hover:border-brushed-gold/30 transition-all duration-500">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-brushed-gold text-midnight-blue px-4 py-1 rounded-full font-bold text-sm">
                      {vehicle.tagline}
                    </div>
                  </div>
                  <div className="p-10 space-y-8">
                    <div>
                      <h2 className="text-3xl font-display font-bold text-white mb-2">{vehicle.name}</h2>
                      <p className="text-gray-400 font-medium italic">{vehicle.capacity}</p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-brushed-gold uppercase tracking-widest">Amenities & Features</h3>
                      <div className="grid grid-cols-1 gap-3">
                        {vehicle.features.map((feature, fIndex) => (
                          <div key={fIndex} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-brushed-gold flex-shrink-0 mt-0.5" />
                            <p className="text-gray-300 text-sm">{feature}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-white uppercase tracking-widest">Ideal For</h3>
                      <div className="flex flex-wrap gap-2">
                        {vehicle.ideal.map((use, uIndex) => (
                          <span key={uIndex} className="px-3 py-1 bg-midnight-blue border border-white/10 text-gray-400 text-xs rounded-lg">{use}</span>
                        ))}
                      </div>
                    </div>

                    {/* DYNAMIC SEO LINKS WITHIN VEHICLES */}
                    <div className="pt-4 border-t border-white/5 text-sm text-gray-500">
                      {vehicle.name === 'Mercedes-Benz S-Class' && <p>Perfect for <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline">Istanbul Airport VIP transfers</Link> and diplomatic missions.</p>}
                      {vehicle.name === 'Mercedes-Benz V-Class' && <p>Ideal for <Link to="/blog/corporate-roadshows-turkey-guide" className="text-brushed-gold hover:underline">multi-city corporate roadshows</Link> and mobile office requirements.</p>}
                      {vehicle.name === 'Mercedes-Benz Sprinter' && <p>Recommended for large delegations and <Link to="/blog/ankara-business-travel-guide" className="text-brushed-gold hover:underline">Ankara business travel groups</Link>.</p>}
                    </div>

                    <Link to="/contact" className="inline-flex items-center justify-center w-full px-8 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-xl hover:bg-white transition-all shadow-xl">
                      {vehicle.cta} <ArrowRight className="ml-2" size={18} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ARMORED SECTION - CONTENT RESTORED */}
        <section className="py-24 bg-darker-blue border-y border-white/5">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Specialized Armored Vehicles</h2>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              For high-profile clients requiring enhanced security, we maintain armored Mercedes S-Class and Sprinter vehicles with B6/B7 ballistic protection levels. These specialized operations include retired <Link to="/blog/executive-protection-turkey-guide" className="text-brushed-gold hover:underline font-bold">Turkish Special Forces personnel</Link> and comprehensive threat assessment protocols.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/armored-vehicle-rental-turkey" className="px-12 py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-2xl hover:scale-105 transition-all text-lg">Request Armored Quote</Link>
              <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="px-12 py-5 bg-transparent border-2 border-brushed-gold text-brushed-gold font-bold rounded-xl hover:bg-brushed-gold/10 transition-all text-lg flex items-center justify-center gap-2">
                <Phone size={20} /> Security Briefing
              </a>
            </div>
          </div>
        </section>

        {/* STANDARDS - CONTENT RESTORED */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">BYZAS Fleet Standards</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Authorized Service', desc: 'All vehicles serviced at authorized Mercedes-Benz Türkiye centers with genuine parts.' },
                { title: 'Pristine Age', desc: 'Our fleet is refreshed continuously to ensure all vehicles are less than 3 years old.' },
                { title: 'Full Coverage', desc: 'Comprehensive commercial insurance including high-limit passenger liability.' },
                { title: 'Daily Detailing', desc: 'Every vehicle undergoes professional sanitization and detailing before every mission.' }
              ].map((std, i) => (
                <div key={i} className="bg-darker-blue p-8 rounded-2xl border border-white/5 hover:border-brushed-gold/20 transition-all">
                  <h3 className="text-xl font-bold text-brushed-gold mb-4">{std.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{std.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY ALL-MERCEDES - FULL CONTENT RESTORED */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-6 uppercase tracking-widest">Why All-Mercedes?</h2>
            <div className="w-20 h-1 bg-brushed-gold mx-auto mb-10"></div>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed text-left">
              <p>Our commitment to an exclusively Mercedes-Benz fleet isn't about badge prestige—it's about operational consistency, safety standards, and client expectations. When you book BYZAS, you know exactly what to expect: Mercedes build quality, Mercedes safety systems, and Mercedes comfort.</p>
              <p>From the flagship <strong>S-Class</strong> for VIP airport transfers to the versatile <strong>V-Class</strong> mobile office for corporate roadshows, each vehicle is selected for specific client needs. Our <strong>E-Class</strong> sedans provide executive-level comfort for daily business transportation, while our <strong>Sprinter</strong> VIP vans accommodate large delegations without compromising on luxury.</p>
            </div>
          </div>
        </section>

        {/* EXPERTISE ACTION SECTION - CONTENT RESTORED */}
        <section className="py-24 bg-[#141414] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">Fleet Expertise in Action</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Bodrum Luxury', link: '/blog/bodrum-luxury-travel-private-driver', desc: 'Coastal villa and yacht club logistics.' },
                { title: 'UEFA Final 2026', link: '/blog/uefa-europa-league-final-2026-istanbul-vip-transport', desc: 'Match-day VIP fleet coordination.' },
                { title: 'Security Fleet', link: '/blog/armored-vehicle-rental-turkey-complete-security-guide', desc: 'B6/B7 ballistic fleet specifications.' },
                { title: 'Our Heritage', link: '/about-us', desc: 'The legacy behind our all-Mercedes commitment.' }
              ].map((item, i) => (
                <Link key={i} to={item.link} className="group p-8 bg-midnight-blue border border-white/5 rounded-2xl hover:border-brushed-gold/40 transition-all shadow-xl">
                  <BookOpen className="h-8 w-8 text-brushed-gold mb-4" />
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brushed-gold">{item.title}</h3>
                  <p className="text-gray-400 text-xs mb-6">{item.desc}</p>
                  <span className="text-brushed-gold text-xs font-bold flex items-center gap-2">Explore <ArrowRight size={14} /></span>
                </Link>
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
      </div>
    </>
  );
}
