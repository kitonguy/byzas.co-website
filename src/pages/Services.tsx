import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';



export default function Services() {

  const faqs = [
    {
      question: 'What is included in your executive protection service?',
      answer: 'Our service includes retired Turkish Special Forces personnel with operational experience, comprehensive risk assessment, security-trained chauffeurs with defensive driving certification, advance route reconnaissance, real-time threat analysis, and optional armored Mercedes vehicles. We coordinate with existing security teams and provide discreet, protocol-aware operations.',
    },
    {
      question: 'Can I book a chauffeur for multiple days?',
      answer: 'Yes. Our hourly chauffeur and corporate roadshow services are available for multi-day assignments across Turkey. You can keep a dedicated chauffeur and Mercedes vehicle at your disposal for your entire itinerary, whether it\'s 2 days or 2 weeks. We handle all logistics, accommodation coordination, and route planning.',
    },
    {
      question: 'Are your chauffeurs trained in diplomatic protocol?',
      answer: 'Yes. Many of our chauffeurs have extensive experience serving embassies, consulates, and international organizations. They are trained in diplomatic etiquette, confidentiality protocols, official event procedures, and cross-cultural communication. We understand the importance of discretion and proper protocol in official settings.',
    },
    {
      question: 'Which airports do you serve in Turkey?',
      answer: 'We provide VIP meet-and-greet and airport transfer services at all major Turkish airports including Istanbul Airport (IST), Sabiha Gökçen (SAW), Milas-Bodrum (BJV), Adnan Menderes Izmir (ADB), Antalya (AYT), and Ankara Esenboğa (ESB). All transfers include real-time flight tracking and complimentary wait time for delays.',
    },
    {
      question: 'Do you provide services outside Istanbul?',
      answer: 'Yes. BYZAS operates across Turkey with dedicated teams in Istanbul, Ankara, Bodrum, Izmir, and Antalya. We also coordinate long-distance transfers and multi-city roadshows between major business centers. Our 24/7 operations center ensures consistent service quality nationwide.',
    },
  ];



  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Executive Chauffeur & Secure Transportation Services in Turkey',
    description: 'Comprehensive chauffeur services across Turkey: VIP airport transfers, executive protection with retired Turkish Special Forces personnel, corporate roadshows, and hourly chauffeur services.',
    provider: {
      '@type': 'Organization',
      name: 'BYZAS.CO',
      url: 'https://byzas.co',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Turkey',
    },
    serviceType: 'Executive Transportation',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'BYZAS Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'VIP Airport Transfers',
            description: 'Professional meet-and-greet and airport transfer services at all major Turkish airports',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Executive Protection',
            description: 'Secure transportation with retired Turkish Special Forces personnel and armored vehicles',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Corporate Roadshows',
            description: 'Multi-day corporate logistics and mobile office solutions across Turkey',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Hourly Chauffeur',
            description: 'Flexible chauffeur-at-disposal services for meetings, events, and leisure',
          },
        },
      ],
    },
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
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: 'https://byzas.co/services',
      },
    ],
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
        <title>Chauffeur Services Turkey | VIP Airport Transfers & Executive Protection | BYZAS</title>
        <meta name="description" content="Comprehensive luxury chauffeur services across Turkey: VIP airport transfers, executive protection with Turkish Special Forces, corporate roadshows, hourly chauffeur. Mercedes-Benz fleet. Istanbul, Ankara, Bodrum." />
        <meta name="keywords" content="chauffeur services Turkey, VIP airport transfer Istanbul, executive protection Turkey, corporate roadshow services, hourly chauffeur Turkey, Mercedes chauffeur service" />
        <link rel="canonical" href="https://byzas.co/services" />

        <meta property="og:title" content="Executive Chauffeur Services Turkey | BYZAS" />
        <meta property="og:description" content="VIP airport transfers, executive protection with Special Forces, corporate roadshows, and hourly chauffeur services across Turkey with all-Mercedes fleet." />
        <meta property="og:image" content="https://byzas.co/services-hero.webp" />
        <meta property="og:url" content="https://byzas.co/services" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Executive Chauffeur Services Turkey | BYZAS" />
        <meta name="twitter:description" content="VIP transfers, executive protection, corporate roadshows across Turkey with proven Mercedes fleet" />
        <meta name="twitter:image" content="https://byzas.co/services-hero.webp" />
      </Helmet>

      <SchemaMarkup schema={serviceSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />
      <SchemaMarkup schema={faqSchema} />



      <div className="pt-20">

        <section className="relative h-[50vh] flex items-center overflow-hidden">

          <img
            src="/services-hero.webp"
            alt="Luxury Mercedes-Benz S-Class sedan for BYZAS bespoke VIP chauffeur services in Turkey executive transportation"
            loading="eager"
            fetchpriority="high"
            width="1920"
            height="1080"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-midnight-blue/80 via-darker-blue/80 to-midnight-blue/80"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">

            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">

              Bespoke Transportation Solutions Across Turkey

            </h1>

            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>

            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">

              From VIP airport transfers to executive protection and corporate roadshows—every journey tailored to your exact requirements.

            </p>

          </div>

        </section>



        <section className="py-16 bg-darker-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gray-300 text-lg leading-relaxed text-center">
              At BYZAS, we understand that different clients have different needs. A CEO rushing between board meetings requires different support than a diplomat attending an official ceremony or a family exploring Turkey's cultural landmarks. Our comprehensive range of chauffeur and secure transportation services is designed to adapt to every scenario with precision, discretion, and reliability.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed text-center mt-6">
              Discover <Link to="/about" style={{color: '#d4af37', textDecoration: 'underline'}}>our 50+ years of automotive heritage</Link> and why Fortune 500 companies trust BYZAS for their Turkey operations.
            </p>
          </div>
        </section>



        <section className="py-20 bg-midnight-blue">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              <div className="space-y-6">

                <h2 className="text-4xl md:text-5xl font-display font-bold text-white">

                  VIP Airport Transfers & Meet and Greet

                </h2>

                <div className="w-24 h-1 bg-brushed-gold"></div>



                <p className="text-gray-300 text-lg leading-relaxed">

                  Start or end your journey with seamless precision. Our VIP airport transfer service is designed to eliminate the stress of arrivals and departures at Turkey's busiest airports, including Istanbul Airport (IST), Sabiha Gökçen (SAW), Milas-Bodrum (BJV), Adnan Menderes Izmir (ADB), and Antalya (AYT).

                </p>



                <p className="text-gray-300 text-lg leading-relaxed">
                  Your chauffeur monitors your flight status in real time, adjusting pickup timing automatically if delays occur. Upon arrival, you are greeted at the arrivals hall or directly at the aircraft with a personalized name board. Luggage is handled professionally, and you are escorted to your waiting Mercedes—no queues, no confusion, no delays.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  Learn more in our comprehensive <Link to="/blog/vip-airport-transfers-istanbul-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>VIP airport transfers guide</Link> or explore our <Link to="/fleet" style={{color: '#d4af37', textDecoration: 'underline'}}>Mercedes fleet</Link>.
                </p>

                <div className="space-y-3 pt-4">

                  <h3 className="text-xl font-semibold text-brushed-gold mb-4">Key Features:</h3>

                  <div className="flex items-start space-x-3">
                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                    <p className="text-gray-300">Real-time <a href="https://www.istairport.com/en" target="_blank" rel="noopener" style={{color: '#d4af37', textDecoration: 'underline'}}>Istanbul Airport</a> flight tracking and automatic schedule adjustments</p>
                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Professional meet-and-greet at arrivals or aircraft-side</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Full luggage assistance from carousel to vehicle</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Available at all major Turkish airports</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Complimentary wait time for flight delays</p>

                  </div>

                </div>



                <div className="pt-6">

                  <Link

                    to="/contact"

                    className="inline-block px-10 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"

                  >

                    Get a Quote

                  </Link>

                </div>

              </div>



              <div>

                <img
                  src="/airport-transfer-vip.webp"
                  alt="Istanbul Airport IST terminal arrivals hall BYZAS VIP meet and greet chauffeur service Mercedes luxury transportation"
                  loading="lazy"
                  width="1200"
                  height="800"
                  decoding="async"
                  className="w-full rounded-lg shadow-2xl"
                />

              </div>

            </div>

          </div>

        </section>



        <section className="py-20 bg-[#2a2a2a]">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center mb-12">

              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">

                Executive Protection & Secure Transportation

              </h2>

              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>

              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">

                When security is non-negotiable, BYZAS delivers specialized protection services backed by decades of experience and Turkey's most elite security professionals.

              </p>

            </div>



            <div className="max-w-5xl mx-auto space-y-6 text-gray-300 text-lg leading-relaxed mb-12">

              <p>

                Safety is the ultimate luxury. For high-profile executives, diplomats, government officials, and high-net-worth individuals, personal security during transit is not optional—it is essential. BYZAS offers comprehensive executive protection and secure transportation services that go far beyond standard chauffeur offerings.

              </p>



              <p>
                Our executive protection team includes retired Turkish Special Forces personnel with operational experience in risk assessment, threat detection, close protection, and secure convoy operations. These professionals bring real-world expertise to every assignment, conducting advance route reconnaissance, threat analysis, and contingency planning tailored to your specific security profile.
              </p>

              <p>
                Read our detailed <Link to="/blog/executive-protection-turkey-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>executive protection guide</Link> to understand our security protocols and Special Forces capabilities.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <h3 className="text-2xl font-semibold text-brushed-gold mb-6">What we provide:</h3>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Our security personnel undergo rigorous training comparable to international standards, ensuring your safety during all phases of transit in Turkey's dynamic urban environments.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="flex items-start space-x-3">

                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                  <p className="text-gray-300">Retired Turkish Special Forces personnel for close protection and risk assessment</p>

                </div>

                <div className="flex items-start space-x-3">

                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                  <p className="text-gray-300">Comprehensive threat analysis and route planning based on real-time intelligence</p>

                </div>

                <div className="flex items-start space-x-3">

                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                  <p className="text-gray-300">Security-trained chauffeurs with defensive driving certification</p>

                </div>

                <div className="flex items-start space-x-3">

                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                  <p className="text-gray-300">Armored Mercedes vehicles available on request</p>

                </div>

                <div className="flex items-start space-x-3">

                  <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                  <p className="text-gray-300">Discreet, protocol-aware operations for diplomats and VIPs</p>

                </div>

              </div>



              <div className="mt-12 text-center">

                <Link

                  to="/contact"

                  className="inline-block px-10 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"

                >

                  Request Executive Protection Quote

                </Link>

              </div>

            </div>

          </div>

        </section>



        <section className="py-20 bg-darker-blue">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              <div className="order-2 lg:order-1">

                <img
                  src="/corporate-roadshow.jpg"
                  alt="Mercedes-Benz V-Class luxury van BYZAS corporate roadshow multi-day logistics mobile office Turkey business travel"
                  loading="lazy"
                  width="1200"
                  height="800"
                  decoding="async"
                  className="w-full rounded-lg shadow-2xl"
                />

              </div>



              <div className="space-y-6 order-1 lg:order-2">

                <h2 className="text-4xl md:text-5xl font-display font-bold text-white">

                  Corporate Roadshows & Multi-Day Logistics

                </h2>

                <div className="w-24 h-1 bg-brushed-gold"></div>



                <p className="text-gray-300 text-lg leading-relaxed">
                  Maximize productivity on the move. Corporate roadshows, investor presentations, factory visits, and multi-city business tours demand flawless logistics and total flexibility. BYZAS specializes in coordinating complex, multi-day itineraries where timing, confidentiality, and professionalism are critical.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  Our <a href="https://www.mercedes-benz.com/en/vehicles/passenger-cars/v-class/" target="_blank" rel="noopener" style={{color: '#d4af37', textDecoration: 'underline'}}>Mercedes-Benz V-Class</a> vehicles combine luxury with practicality, offering the perfect mobile workspace for demanding executives.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  Our Mercedes V-Class vehicles serve as mobile offices, featuring face-to-face conference seating, work tables, high-speed Wi-Fi, and privacy blinds. Your team can conduct meetings, review presentations, and prepare for the next engagement while we handle navigation, scheduling, and route optimization.
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  Planning a multi-city tour? Read our <Link to="/blog/corporate-roadshows-turkey-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>corporate roadshow planning guide</Link> or learn about <Link to="/blog/ankara-business-travel-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>business travel in Ankara</Link>.
                </p>



                <div className="space-y-3 pt-4">

                  <h3 className="text-xl font-semibold text-brushed-gold mb-4">Key Features:</h3>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Dedicated chauffeur and vehicle for your entire itinerary</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Mercedes V-Class mobile office with Wi-Fi and conference seating</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Multi-day and multi-city coordination across Turkey</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Advance route planning to minimize travel time</p>

                  </div>

                </div>



                <div className="pt-6">

                  <Link

                    to="/contact"

                    className="inline-block px-10 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"

                  >

                    Plan Your Roadshow

                  </Link>

                </div>

              </div>

            </div>

          </div>

        </section>



        <section className="py-20 bg-midnight-blue">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              <div className="space-y-6">

                <h2 className="text-4xl md:text-5xl font-display font-bold text-white">

                  Hourly Chauffeur & Chauffeur at Disposal

                </h2>

                <div className="w-24 h-1 bg-brushed-gold"></div>



                <p className="text-gray-300 text-lg leading-relaxed">

                  Total flexibility for your schedule. Our hourly chauffeur service allows you to keep a professional driver and Mercedes at your disposal for as long as you need—whether it's a few hours for back-to-back meetings or a full day exploring Istanbul, Ankara, or Bodrum.

                </p>



                <div className="space-y-3 pt-4">

                  <h3 className="text-xl font-semibold text-brushed-gold mb-4">Key Features:</h3>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Available full-day, or multi-day assignments</p>

                  </div>

                  <div className="flex items-start space-x-3">

                    <Check className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />

                    <p className="text-gray-300">Perfect for meeting marathons, shopping, sightseeing, or event logistics</p>

                  </div>

                </div>



                <div className="pt-6">

                  <Link

                    to="/contact"

                    className="inline-block px-10 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default text-lg"

                  >

                    Get a Quote

                  </Link>

                </div>

              </div>



              <div>

                <img
                  src="/hourly-chauffeur.webp"
                  alt="Professional BYZAS chauffeur in suit opening Mercedes S-Class door luxury executive transportation Turkey VIP service"
                  loading="lazy"
                  width="1200"
                  height="800"
                  decoding="async"
                  className="w-full rounded-lg shadow-2xl"
                />

              </div>

            </div>

          </div>

        </section>



        <section className="py-20 bg-darker-blue">

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center mb-12">

              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">

                Frequently Asked Questions About Our Services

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