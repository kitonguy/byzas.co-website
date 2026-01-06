import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import FAQAccordion from '../components/Shared/FAQAccordion';

export default function AboutUs() {
  const timeline = [
    {
      year: '1975',
      title: 'Foundation in the Automotive Industry',
      description: 'We began as a car rental company serving Turkey\'s emerging business sector. This era taught us fleet management, operational discipline, and customer service fundamentals.',
    },
    {
      year: '2005',
      title: 'The Pivot to Luxury Chauffeur Services',
      description: 'Recognizing a gap in the market for truly professional chauffeur-driven services, we launched BYZAS as a dedicated executive transportation brand. This marked the beginning of our specialization.',
    },
    {
      year: '2005–2015',
      title: 'Building Expertise and Reputation',
      description: 'We established partnerships with embassies, multinational corporations, and high-profile individuals. During this decade, we refined our training programs, introduced security-conscious protocols, and built a reputation for absolute reliability.',
    },
    {
      year: '2015–Present',
      title: 'Expansion and Global Standards',
      description: 'BYZAS expanded coverage to Ankara, Bodrum, Izmir, and Antalya. We introduced executive protection services, upgraded to the latest Mercedes fleet exclusively, and implemented real-time flight tracking and 24/7 operations support. Today, we serve hundreds of clients monthly.',
    },
  ];

  const values = [
    {
      title: 'Unwavering Reliability',
      description: 'We don\'t just arrive on time—we arrive early. Every route is pre-planned, every contingency considered. Your schedule is sacred, and we protect it with military precision.',
    },
    {
      title: 'Absolute Confidentiality',
      description: 'What happens in our vehicles stays confidential. Our chauffeurs are trained to maintain professional silence, and we offer NDAs upon request. Discretion is guaranteed—not optional.',
    },
    {
      title: 'Excellence Without Compromise',
      description: 'From the latest Mercedes fleet to multilingual, protocol-trained chauffeurs, we refuse to cut corners. Our vehicles are maintained to manufacturer standards. Our drivers undergo continuous training.',
    },
  ];

  const stats = [
    {
      number: '50+',
      label: 'Years in the automotive industry',
    },
    {
      number: '20+',
      label: 'Years exclusively in luxury chauffeur services',
    },
    {
      number: '500+',
      label: 'Fortune 500 and diplomatic clients served',
    },
    {
      number: '100%',
      label: 'Mercedes-Benz fleet commitment',
    },
    {
      number: '99.9%',
      label: 'On-time performance record',
    },
  ];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BYZAS.CO',
    alternateName: 'BYZAS Chauffeur Services',
    url: 'https://byzas.co',
    logo: 'https://byzas.co/logo.png',
    foundingDate: '1975',
    description: 'Turkey\'s most trusted executive transportation service with 50+ years of automotive heritage and 20 years of luxury chauffeur excellence',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Istanbul',
      addressCountry: 'TR',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+90-543-480-8877',
      contactType: 'customer service',
      areaServed: 'TR',
      availableLanguage: ['en', 'tr'],
    },
    founder: {
      '@type': 'Person',
      name: 'Timurhan Camadan',
      jobTitle: 'Founder & CEO',
    },
    areaServed: ['Istanbul', 'Ankara', 'Bodrum', 'Izmir', 'Antalya'],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How long has BYZAS been operating?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'BYZAS has 50+ years of automotive industry heritage (since 1975) and 20 years dedicated exclusively to luxury chauffeur services (since 2005).',
        },
      },
      {
        '@type': 'Question',
        name: 'What makes BYZAS different from other chauffeur companies in Turkey?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our combination of 50+ years automotive heritage, protocol-trained chauffeurs, Fortune 500 client experience, all-Mercedes fleet, and proven diplomatic mission support sets us apart. We are not just drivers—we are strategic logistics partners.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you work with diplomatic missions and embassies?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. We have extensive experience serving embassies, consulates, and international organizations with protocol-compliant transportation, security coordination, and confidential handling.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is your fleet composition?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '100% Mercedes-Benz fleet including S-Class sedans for executives, V-Class vans for group transportation, and VIP Sprinters for larger groups. All vehicles maintained to manufacturer standards.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are your chauffeurs English-speaking?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. All BYZAS chauffeurs are English-speaking professionals trained in international protocol, defensive driving, and cross-cultural communication. Many have diplomatic or Fortune 500 experience.',
        },
      },
    ],
  };

  const faqs = [
    {
      question: 'How long has BYZAS been operating?',
      answer: 'BYZAS has 50+ years of automotive industry heritage (since 1975) and 20 years dedicated exclusively to luxury chauffeur services (since 2005). Our deep automotive roots give us unmatched expertise in fleet management, driver training, and operational excellence.',
    },
    {
      question: 'What makes BYZAS different from other chauffeur companies in Turkey?',
      answer: 'Our combination of 50+ years automotive heritage, protocol-trained chauffeurs, Fortune 500 client experience, all-Mercedes fleet, and proven diplomatic mission support sets us apart. We\'re not just drivers—we\'re strategic logistics partners who understand the stakes of every journey.',
    },
    {
      question: 'Do you work with diplomatic missions and embassies?',
      answer: 'Yes. We have extensive experience serving embassies, consulates, and international organizations with protocol-compliant transportation, security coordination, and confidential handling. Our chauffeurs understand diplomatic etiquette and security protocols.',
    },
    {
      question: 'What is your fleet composition?',
      answer: '100% Mercedes-Benz fleet including S-Class sedans for executives, V-Class vans for group transportation, and VIP Sprinters for larger groups. All vehicles are maintained to manufacturer standards with regular inspections and updates.',
    },
    {
      question: 'Are your chauffeurs English-speaking?',
      answer: 'Yes. All BYZAS chauffeurs are English-speaking professionals trained in international protocol, defensive driving, and cross-cultural communication. Many have prior experience with diplomatic missions or Fortune 500 companies.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>About BYZAS | 50 Years Automotive Excellence Turkey</title>
        <meta name="description" content="Discover BYZAS: 50+ years in Turkey's automotive industry, 20 years dedicated luxury chauffeur services for Fortune 500 companies, diplomats, and VIPs across Istanbul, Ankara, Bodrum." />
        <meta name="keywords" content="about BYZAS, luxury chauffeur Turkey history, automotive heritage Turkey, Fortune 500 transportation, diplomatic chauffeur service" />
        <link rel="canonical" href="https://byzas.co/about-us" />

        <meta property="og:title" content="About BYZAS | 50 Years of Automotive Excellence" />
        <meta property="og:description" content="From 1975 to today: Turkey's most trusted luxury chauffeur service with proven Fortune 500 and diplomatic experience." />
        <meta property="og:image" content="https://byzas.co/mercedes_benz_v_class_hero.webp" />
        <meta property="og:url" content="https://byzas.co/about-us" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About BYZAS | 50 Years Automotive Excellence" />
        <meta name="twitter:description" content="Turkey's most trusted luxury chauffeur service - 50+ years automotive heritage" />
        <meta name="twitter:image" content="https://byzas.co/mercedes_benz_v_class_hero.webp" />
      </Helmet>

      <SchemaMarkup schema={organizationSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'About Us', url: 'https://byzas.co/about-us' }
      ]} />
      <SchemaMarkup schema={faqSchema} />

      <div className="pt-20">
        <section className="relative py-32 bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue">
          <div className="absolute inset-0 bg-[url('/mercedes_benz_v_class_hero.webp')] bg-cover bg-center opacity-60" role="img" aria-label="BYZAS Corporate Fleet - Professional Mercedes-Benz V-Class VIP Transport in Turkey"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              A Heritage of Service. A Future of Excellence.
            </h1>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              From half a century in the automotive industry to two decades of redefining luxury chauffeur services in Turkey.
            </p>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                The BYZAS Story: Built on Experience, Driven by Excellence
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                BYZAS was not founded overnight. Our roots stretch back more than 50 years into Turkey's automotive rental industry. For decades, we managed fleets, served corporate clients, and refined our understanding of what professional transportation truly means. We learned the importance of vehicle maintenance, driver professionalism, and operational precision.
              </p>
              <p>
                Twenty years ago, we recognized a gap in Turkey's market: there was no truly premium, protocol-aware chauffeur service that met the standards expected by international executives, diplomats, and high-net-worth travelers. While many companies offered "VIP transfer," few understood the nuances of discretion, security coordination, and the level of service required for sensitive, high-stakes journeys.
              </p>
              <p>
                That insight led to the creation of BYZAS as a dedicated luxury chauffeur brand. We pivoted our decades of automotive expertise toward a singular focus: delivering world-class chauffeur-driven services. We invested in training our team in international protocol, defensive driving, and confidential client handling. We built partnerships with embassies, Fortune 500 companies, and private offices.
              </p>
              <p>
                Today, BYZAS stands as Turkey's most trusted name in executive transportation. We have successfully coordinated logistics for G20 summits, international conferences, corporate roadshows, and private leisure itineraries across Istanbul, Ankara, Bodrum, Izmir, and Antalya. Our clients return not because we offer cars, but because we deliver reliability, security, and peace of mind.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Our Journey: Five Decades of Automotive Excellence
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="space-y-8">
              {timeline.map((milestone, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row gap-6 p-8 bg-darker-blue border border-brushed-gold/30 rounded-lg"
                >
                  <div className="flex-shrink-0">
                    <div className="text-3xl font-display font-bold text-brushed-gold">
                      {milestone.year}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-white mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                What Defines BYZAS
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                The principles that guide every journey, every route, every client interaction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-8 bg-midnight-blue border border-brushed-gold/30 rounded-lg hover:border-brushed-gold/60 transition-default"
                >
                  <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-300 text-lg mb-6">
                Read about our <Link to="/blog/vip-airport-transfers-istanbul-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>VIP airport transfer expertise</Link> or discover <Link to="/blog/ankara-business-travel-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>why Ankara executives trust BYZAS</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-8 bg-darker-blue border border-brushed-gold/30 rounded-lg"
                >
                  <div className="text-5xl md:text-6xl font-display font-bold text-brushed-gold mb-3">
                    {stat.number}
                  </div>
                  <div className="text-gray-300 leading-relaxed">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-darker-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Our Team: The BYZAS Difference
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Behind every successful journey is a highly trained professional. Our chauffeurs are not simply drivers—they are logistics coordinators, protocol experts, and trusted partners. Each member of the BYZAS team undergoes rigorous vetting, background checks, and continuous training in defensive driving, international etiquette, and confidentiality protocols.
              </p>
              <p>
                All our vehicles meet Mercedes-Benz manufacturer standards with regular maintenance schedules and safety inspections to ensure peak performance and reliability.
              </p>
              <p>
                We employ English-speaking chauffeurs who understand cross-cultural communication and can seamlessly interact with international clients. Many have prior experience with diplomatic missions, executive protection firms, or luxury hospitality brands.
              </p>
              <p>
                Explore our <Link to="/fleet" style={{color: '#d4af37', textDecoration: 'underline'}}>all-Mercedes fleet</Link> or learn more about our <Link to="/services" style={{color: '#d4af37', textDecoration: 'underline'}}>comprehensive chauffeur services</Link> including <Link to="/blog/executive-protection-turkey-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>executive protection</Link> and <Link to="/blog/corporate-roadshows-turkey-guide" style={{color: '#d4af37', textDecoration: 'underline'}}>corporate roadshows</Link>.
              </p>
            </div>

            <div className="mt-12">
              <img
                src="/s-class-with-driver.webp"
                alt="BYZAS professional English-speaking chauffeurs in formal attire standing beside Mercedes-Benz S-Class luxury fleet Turkey VIP transportation"
                loading="lazy"
                width="1200"
                height="800"
                decoding="async"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Trusted by Leading Organizations
              </h3>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
                Over two decades, BYZAS has earned the trust of Fortune 500 companies, international embassies, global event organizers, and private family offices. Our reputation speaks through repeat business and referrals from clients who demand nothing less than perfection.
              </p>
            </div>
          </div>
        </section>

        {/* ✅ NEW SECTION: OUR EXPERTISE IN ACTION */}
        <section className="py-16 bg-[#1a1a1a] border-t border-brushed-gold/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Our Expertise in Action
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                Explore how BYZAS delivers excellence across Turkey's most demanding scenarios
              </p>
            </div>

            {/* Resource Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Card 1: Bodrum Luxury Travel */}
              <Link 
                to="/blog/bodrum-luxury-travel-private-driver"
                className="group bg-midnight-blue rounded-lg p-6 hover:bg-darker-blue transition-default border border-brushed-gold/20 hover:border-brushed-gold/40"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-14 h-14 bg-brushed-gold/10 rounded-full flex items-center justify-center group-hover:bg-brushed-gold/20 transition-default">
                    <svg className="w-7 h-7 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                    Coastal Luxury: Bodrum & Turkish Riviera
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    VIP yacht transfers, villa logistics, and luxury resort coordination across Turkey's Mediterranean coast
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    Read Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-default" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 2: UEFA Europa League Final 2026 */}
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
                    Major Events: UEFA Europa League Final 2026
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Large-scale event logistics, VIP stadium transport, and hospitality coordination for international spectacles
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
                    Security Expertise: Armored Transport Guide
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    B6/B7 ballistic protection, threat assessment protocols, and secure convoy operations for high-risk scenarios
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    Read Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-default" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 4: Armored Vehicle Services */}
              <Link 
                to="/armored-vehicle-rental-turkey"
                className="group bg-midnight-blue rounded-lg p-6 hover:bg-darker-blue transition-default border border-brushed-gold/20 hover:border-brushed-gold/40"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-14 h-14 bg-brushed-gold/10 rounded-full flex items-center justify-center group-hover:bg-brushed-gold/20 transition-default">
                    <svg className="w-7 h-7 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                    Premium Security Fleet Services
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Specialized armored Mercedes S-Class and Sprinter vehicles with retired Special Forces personnel
                  </p>
                  <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                    View Services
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

        <section className="py-20 bg-midnight-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-2xl text-white mb-8 leading-relaxed">
              Discover how BYZAS can support your travel and logistics needs in Turkey.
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
