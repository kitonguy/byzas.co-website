import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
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
        name: 'About Us',
        item: 'https://byzas.co/about',
      },
    ],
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
        <link rel="canonical" href="https://byzas.co/about" />

        <meta property="og:title" content="About BYZAS | 50 Years of Automotive Excellence" />
        <meta property="og:description" content="From 1975 to today: Turkey's most trusted luxury chauffeur service with proven Fortune 500 and diplomatic experience." />
        <meta property="og:image" content="https://byzas.co/mercedes_benz_v_class_hero.webp" />
        <meta property="og:url" content="https://byzas.co/about" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About BYZAS | 50 Years Automotive Excellence" />
        <meta name="twitter:description" content="Turkey's most trusted luxury chauffeur service - 50+ years automotive heritage" />
        <meta name="twitter:image" content="https://byzas.co/mercedes_benz_v_class_hero.webp" />
      </Helmet>

      <SchemaMarkup schema={organizationSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />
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
                All our vehicles meet <a href="https://www.mercedes-benz.com/en/vehicles/passenger-cars/" target="_blank" rel="noopener" style={{color: '#d4af37', textDecoration: 'underline'}}>Mercedes-Benz manufacturer standards</a> with regular maintenance schedules and safety inspections to ensure peak performance and reliability.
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
