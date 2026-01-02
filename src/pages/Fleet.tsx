import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { Helmet } from 'react-helmet-async';

export default function Fleet() {
  const vehicles = [
    {
      name: 'Mercedes-Benz S-Class',
      tagline: 'Flagship VIP Sedan',
      image: '/fleet-s-class.webp',
      alt: 'Ultra-luxury Mercedes-Benz S-Class VIP interior with executive amenities',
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
      alt: 'Bespoke Mercedes-Benz V-Class mobile office with starry ceiling and conference seating',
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
      alt: 'Elegant Mercedes-Benz E-Class interior for professional executive transfers',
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
      alt: 'VIP Mercedes-Benz Sprinter 16-seater with luxury leather seats',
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
      question: 'Can I request a specific model?',
      answer: 'Yes. You can specify your preferred Mercedes model (S-Class, V-Class, E-Class, or Sprinter) during the quote request process. We recommend booking in advance for guaranteed availability of your preferred vehicle.',
    },
    {
      question: 'Are armored vehicles available?',
      answer: 'Yes. We maintain armored Mercedes S-Class and Sprinter vehicles with B6/B7 ballistic protection levels for high-security requirements. These specialized vehicles are available upon request with advance coordination and are staffed exclusively by retired Turkish Special Forces personnel trained in executive protection, threat assessment, and defensive driving.',
    },
    {
      question: 'How often are vehicles serviced and maintained?',
      answer: 'All vehicles are serviced exclusively at authorized Mercedes-Benz service centers with genuine parts. Every vehicle undergoes daily inspections, detailing, and sanitization before every trip. Our fleet is continuously refreshed to ensure all vehicles remain less than three years old.',
    },
    {
      question: 'Do you support large groups and events?',
      answer: 'Yes. Our Mercedes Sprinter vehicles accommodate 14-16 passengers with premium VIP seating, making them ideal for group delegations, large corporate events, and conference transportation. Multiple vehicles can be coordinated for larger groups.',
    },
    {
      question: 'What amenities are standard in all vehicles?',
      answer: 'All vehicles feature premium leather interiors, advanced climate control, Wi-Fi connectivity, and professional chauffeur service. Higher-tier vehicles include additional amenities such as massage seats, privacy blinds, multimedia systems, conference seating, and wireless charging.',
    },
  ];

  // ✅ FIXED: Service-based schema instead of ItemList + Car
  const fleetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Chauffeur Driven Car Rental',
    name: 'BYZAS Premium Chauffeur Services',
    description: 'Luxury chauffeur-driven Mercedes-Benz vehicles for executive transportation across Turkey',
    provider: {
      '@type': 'Organization',
      name: 'BYZAS',
      url: 'https://byzas.co',
      telephone: '+905434808877',
      email: 'info@chauffeurdrive.info',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Istanbul',
        inCountry: 'Turkey',
      },
      {
        '@type': 'City',
        name: 'Ankara',
        inCountry: 'Turkey',
      },
      {
        '@type': 'City',
        name: 'Izmir',
        inCountry: 'Turkey',
      },
      {
        '@type': 'City',
        name: 'Bodrum',
        inCountry: 'Turkey',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'BYZAS Fleet Services Catalog',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Mercedes-Benz S-Class Chauffeur Service',
          description: 'Luxury VIP sedan with professional chauffeur for executive airport transfers, diplomatic meetings, and high-profile business travel',
          url: 'https://byzas.co/fleet#s-class',
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'EUR',
            price: '0',
            valueAddedTaxIncluded: true,
          },
          priceValidUntil: '2026-12-31',
          itemOffered: {
            '@type': 'Service',
            name: 'Mercedes-Benz S-Class Chauffeur Driven Transportation',
          },
          seller: {
            '@type': 'Organization',
            name: 'BYZAS',
            url: 'https://byzas.co',
            telephone: '+905434808877',
          },
        },
        {
          '@type': 'Offer',
          name: 'Mercedes-Benz V-Class Chauffeur Service',
          description: 'Premium mobile office van with chauffeur for corporate roadshows, business meetings, and team delegation transport',
          url: 'https://byzas.co/fleet#v-class',
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'EUR',
            price: '0',
            valueAddedTaxIncluded: true,
          },
          priceValidUntil: '2026-12-31',
          itemOffered: {
            '@type': 'Service',
            name: 'Mercedes-Benz V-Class Mobile Office Transportation',
          },
          seller: {
            '@type': 'Organization',
            name: 'BYZAS',
            url: 'https://byzas.co',
            telephone: '+905434808877',
          },
        },
        {
          '@type': 'Offer',
          name: 'Mercedes-Benz E-Class Chauffeur Service',
          description: 'Executive sedan with professional chauffeur for business professionals, airport transfers, and daily corporate transport',
          url: 'https://byzas.co/fleet#e-class',
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'EUR',
            price: '0',
            valueAddedTaxIncluded: true,
          },
          priceValidUntil: '2026-12-31',
          itemOffered: {
            '@type': 'Service',
            name: 'Mercedes-Benz E-Class Executive Transportation',
          },
          seller: {
            '@type': 'Organization',
            name: 'BYZAS',
            url: 'https://byzas.co',
            telephone: '+905434808877',
          },
        },
        {
          '@type': 'Offer',
          name: 'Mercedes-Benz Sprinter VIP Chauffeur Service',
          description: 'Luxury group transportation van accommodating 14-16 passengers for large delegations, corporate events, and conference transportation',
          url: 'https://byzas.co/fleet#sprinter',
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'EUR',
            price: '0',
            valueAddedTaxIncluded: true,
          },
          priceValidUntil: '2026-12-31',
          itemOffered: {
            '@type': 'Service',
            name: 'Mercedes-Benz Sprinter Group VIP Transportation',
          },
          seller: {
            '@type': 'Organization',
            name: 'BYZAS',
            url: 'https://byzas.co',
            telephone: '+905434808877',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Mercedes Fleet Turkey | S-Class, V-Class, E-Class & Sprinter VIP Transport | BYZAS</title>
        <meta name="description" content="Luxury Mercedes-Benz fleet in Turkey: S-Class VIP sedans, V-Class mobile office, E-Class executive transport, Sprinter group vehicles. Armored options available. All-Mercedes commitment." />
        <meta name="keywords" content="Mercedes chauffeur Turkey, luxury fleet Istanbul, S-Class rental driver, V-Class mobile office Turkey, executive transport fleet, armored Mercedes Turkey, VIP car service fleet" />
        <link rel="canonical" href="https://byzas.co/fleet" />

        <meta property="og:title" content="Premium Mercedes Fleet Turkey | BYZAS" />
        <meta property="og:description" content="Exclusively Mercedes-Benz: S-Class, V-Class, E-Class, Sprinter. Latest models, armored options, 24/7 availability across Turkey." />
        <meta property="og:image" content="https://byzas.co/fleet-s-class.webp" />
        <meta property="og:url" content="https://byzas.co/fleet" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Premium Mercedes Fleet Turkey | BYZAS" />
        <meta name="twitter:description" content="S-Class, V-Class, E-Class, Sprinter - exclusively Mercedes-Benz luxury fleet" />
        <meta name="twitter:image" content="https://byzas.co/fleet-s-class.webp" />
      </Helmet>

      <SchemaMarkup schema={fleetSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Fleet', url: 'https://byzas.co/fleet' }
      ]} />
      <SchemaMarkup schema={faqSchema} />

      <div className="pt-20">
        <section className="relative py-32 bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/fleet-hero-sprinter.webp"
              alt="Premium Mercedes-Benz Sprinter VIP fleet for group transportation in Turkey luxury chauffeur service"
              loading="eager"
              fetchpriority="high"
              width="1920"
              height="1080"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-50"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
              Our Luxury Fleet
            </h1>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Exclusively Mercedes-Benz. Meticulously maintained. Always ready.
            </p>
          </div>
        </section>

        <section className="py-16 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              At BYZAS, we operate an exclusively Mercedes-Benz fleet, featuring the latest models across multiple categories. All vehicles are equipped with premium amenities including leather interiors, climate control, Wi-Fi, and privacy features.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Every vehicle in our fleet is less than three years old and serviced exclusively at authorized Mercedes-Benz service centers. For clients requiring enhanced security, we provide specialized armored vehicles with B6/B7 protection levels upon request. Learn more about our <Link to="/services" style={{color: '#d4af37', textDecoration: 'underline'}}>executive protection services</Link> or explore our <Link to="/blog/vip-airport-transfers-istanbul-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>VIP airport transfer capabilities</Link>.
            </p>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {vehicles.map((vehicle, index) => (
                <div key={index} className="bg-midnight-blue rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={vehicle.image}
                    alt={vehicle.alt}
                    loading="lazy"
                    width="800"
                    height="533"
                    decoding="async"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-8 space-y-6">
                    <div>
                      <h2 className="text-3xl font-display font-bold text-white mb-2">
                        {vehicle.name}
                      </h2>
                      <p className="text-lg text-brushed-gold mb-4">{vehicle.tagline}</p>
                      <p className="text-gray-300">
                        <span className="font-semibold">Capacity:</span> {vehicle.capacity}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-white">Amenities & Features</h3>
                      <div className="space-y-2">
                        {vehicle.features.map((feature, fIndex) => (
                          <div key={fIndex} className="flex items-start space-x-3">
                            <Check className="h-5 w-5 text-brushed-gold flex-shrink-0 mt-0.5" />
                            <p className="text-gray-300">{feature}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-white">Ideal For</h3>
                      <div className="flex flex-wrap gap-2">
                        {vehicle.ideal.map((use, uIndex) => (
                          <span
                            key={uIndex}
                            className="px-3 py-1 bg-darker-blue border border-brushed-gold/30 text-gray-300 text-sm rounded"
                          >
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>

                    {vehicle.name === 'Mercedes-Benz S-Class' && (
                      <p className="text-gray-300 text-sm">
                        Perfect for <Link to="/blog/vip-airport-transfers-istanbul-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>Istanbul Airport VIP transfers</Link> and diplomatic missions.
                      </p>
                    )}

                    {vehicle.name === 'Mercedes-Benz V-Class' && (
                      <p className="text-gray-300 text-sm">
                        Ideal for <Link to="/blog/corporate-roadshows-turkey-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>multi-city corporate roadshows</Link> and mobile office requirements.
                      </p>
                    )}

                    {vehicle.name === 'Mercedes-Benz Sprinter' && (
                      <p className="text-gray-300 text-sm">
                        Recommended for large delegations and <Link to="/blog/ankara-business-travel-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>Ankara business travel groups</Link>.
                      </p>
                    )}

                    <Link
                      to="/contact"
                      className="inline-block px-8 py-3 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default"
                    >
                      {vehicle.cta}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#2a2a2a]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Specialized Armored Vehicles
            </h2>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-lg text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
              For high-profile clients requiring enhanced security, we maintain armored Mercedes S-Class and Sprinter vehicles with B6/B7 ballistic protection levels. These specialized operations include retired <Link to="/blog/executive-protection-turkey-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>Turkish Special Forces personnel</Link> and comprehensive threat assessment protocols.
            </p>
            <div className="space-y-4 max-w-md mx-auto">
              <Link
                to="/contact"
                className="block w-full px-8 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"
              >
                Request Armored Quote
              </Link>
              <a
                href="tel:+905434808877"
                className="block w-full px-8 py-4 bg-transparent border-2 border-brushed-gold text-brushed-gold font-semibold rounded-lg hover:bg-brushed-gold/10 transition-default text-lg"
              >
                Call for Security Briefing
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                BYZAS Fleet Standards
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-midnight-blue p-8 rounded-lg">
                <h3 className="text-2xl font-semibold text-brushed-gold mb-4">Authorized Mercedes Service</h3>
                <p className="text-gray-300 leading-relaxed">
                  All vehicles serviced exclusively at <a href="https://www.mercedes-benz.com.tr/" target="_blank" rel="noopener" style={{color: '#d4af37', textDecoration: 'underline'}}>authorized Mercedes-Benz Türkiye</a> centers with genuine parts and manufacturer-certified technicians.
                </p>
              </div>

              <div className="bg-midnight-blue p-8 rounded-lg">
                <h3 className="text-2xl font-semibold text-brushed-gold mb-4">Less Than 3 Years Old</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our fleet is continuously refreshed to ensure the latest safety and technology.
                </p>
              </div>

              <div className="bg-midnight-blue p-8 rounded-lg">
                <h3 className="text-2xl font-semibold text-brushed-gold mb-4">Comprehensive Insurance</h3>
                <p className="text-gray-300 leading-relaxed">
                  Full commercial insurance including passenger liability.
                </p>
              </div>

              <div className="bg-midnight-blue p-8 rounded-lg">
                <h3 className="text-2xl font-semibold text-brushed-gold mb-4">Daily Inspections</h3>
                <p className="text-gray-300 leading-relaxed">
                  Every vehicle undergoes detailing and sanitization before every trip.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-darker-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Why All-Mercedes?
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>
            </div>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Our commitment to an exclusively Mercedes-Benz fleet isn't about badge prestige—it's about operational consistency, safety standards, and client expectations. When you book BYZAS, you know exactly what to expect: Mercedes build quality, Mercedes safety systems, and Mercedes comfort.
              </p>
              <p>
                From the flagship <strong>S-Class</strong> for VIP airport transfers to the versatile <strong>V-Class</strong> mobile office for corporate roadshows, each vehicle is selected for specific client needs. Our <strong>E-Class</strong> sedans provide executive-level comfort for daily business transportation, while our <strong>Sprinter</strong> VIP vans accommodate large delegations without compromising on luxury.
              </p>
              <p>
                Explore our <Link to="/services" style={{color: '#d4af37', textDecoration: 'underline'}}>comprehensive chauffeur services</Link> or <Link to="/contact" style={{color: '#d4af37', textDecoration: 'underline'}}>request a custom quote</Link> for your specific requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Frequently Asked Questions
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>
      </div>
    </>
  );
}
