import { Link } from 'react-router-dom';
import { Check, Phone, MessageCircle, ExternalLink, BookOpen } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import FAQAccordion from '../components/Shared/FAQAccordion';

export default function AboutUs() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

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
    { number: '50+', label: 'Years in the automotive industry' },
    { number: '20+', label: 'Years exclusively in luxury chauffeur services' },
    { number: '500+', label: 'Fortune 500 and diplomatic clients served' },
    { number: '100%', label: 'Mercedes-Benz fleet commitment' },
    { number: '99.9%', label: 'On-time performance record' },
  ];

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

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://byzas.co/#organization',
        'name': 'BYZAS.CO Luxury Chauffeur Services',
        'url': 'https://byzas.co',
        'logo': 'https://byzas.co/logo.png',
        'foundingDate': '1975',
        'description': 'Turkey\'s premier executive transportation service with 50+ years of automotive heritage.',
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': mainHotline, 'contactType': 'customer service', 'areaServed': 'TR', 'availableLanguage': ['en', 'tr'] },
          { '@type': 'ContactPoint', 'telephone': whatsappNum, 'contactType': 'reservations', 'areaServed': 'TR', 'availableLanguage': ['en', 'tr'] }
        ]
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
        <title>About BYZAS | 50 Years Automotive Heritage & Luxury Chauffeur Turkey</title>
        <meta name="description" content="Discover BYZAS: 50+ years of automotive excellence in Turkey. Specialized luxury chauffeur services for Fortune 500, diplomats, and UHNWIs since 2005." />
        <link rel="canonical" href="https://byzas.co/about-us" />
        <meta property="og:title" content="About BYZAS | 50 Years of Automotive Excellence in Turkey" />
        <meta property="og:description" content="Turkey's most trusted executive transportation service with proven Fortune 500 and diplomatic experience." />
        <meta property="og:image" content="https://byzas.co/mercedes_benz_v_class_hero.webp" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'About Us', url: 'https://byzas.co/about-us' }
      ]} />

      <div className="pt-20">
        {/* HERO SECTION - Optimized for SEO & Speed */}
        <section className="relative py-32 bg-midnight-blue overflow-hidden">
          <picture>
            <source srcSet="/mercedes_benz_v_class_hero.webp" type="image/webp" />
            <img 
              src="/mercedes_benz_v_class_hero.webp" 
              alt="BYZAS Corporate Fleet - Professional Mercedes-Benz V-Class VIP Transport in Turkey"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
              loading="eager"
              fetchpriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-midnight-blue via-transparent to-midnight-blue"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              A Heritage of Service. <span className="block text-brushed-gold">Luxury Chauffeur Service Turkey.</span>
            </h1>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light">
              From half a century in the automotive industry to İki decades of redefining luxury chauffeur services in Turkey.
            </p>
          </div>
        </section>

        {/* STORY SECTION */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                The BYZAS Story: Built on Experience, Driven by Excellence
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="space-y-8 text-gray-300 text-lg leading-relaxed">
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

        {/* TIMELINE SECTION */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Our Journey: Five Decades of Automotive Excellence
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="space-y-8">
              {timeline.map((milestone, index) => (
                <article
                  key={index}
                  className="flex flex-col md:flex-row gap-6 p-10 bg-darker-blue border border-brushed-gold/10 rounded-2xl hover:border-brushed-gold/40 transition-all duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="text-4xl font-display font-bold text-brushed-gold">
                      {milestone.year}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold text-white mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES SECTION */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              What Defines BYZAS
            </h2>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-12"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="p-10 bg-midnight-blue border border-white/5 rounded-2xl shadow-xl">
                  <h3 className="text-2xl font-display font-semibold text-brushed-gold mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-lg">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-lg text-gray-300">
              Read about our <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline font-medium">VIP airport transfer expertise</Link> or discover <Link to="/blog/ankara-business-travel-guide" className="text-brushed-gold hover:underline font-medium">why Ankara executives trust BYZAS</Link>.
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-20 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-10 bg-darker-blue border border-brushed-gold/20 rounded-2xl shadow-inner">
                  <div className="text-5xl font-display font-bold text-brushed-gold mb-3">{stat.number}</div>
                  <div className="text-gray-400 text-sm font-medium uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Our Team: The BYZAS Difference
              </h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="space-y-8 text-gray-300 text-lg leading-relaxed">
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
                Explore our <Link to="/fleet" className="text-brushed-gold hover:underline font-bold">all-Mercedes fleet</Link> or learn more about our <Link to="/services" className="text-brushed-gold hover:underline font-bold">comprehensive chauffeur services</Link> including <Link to="/blog/executive-protection-turkey-guide" className="text-brushed-gold hover:underline font-bold">executive protection</Link> and <Link to="/blog/corporate-roadshows-turkey-guide" className="text-brushed-gold hover:underline font-bold">corporate roadshows</Link>.
              </p>
            </div>

            <div className="mt-16">
              <img
                src="/s-class-with-driver.webp"
                alt="BYZAS professional English-speaking chauffeurs in formal attire standing beside Mercedes-Benz S-Class luxury fleet Turkey VIP transportation"
                loading="lazy" width="1200" height="800"
                className="w-full rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5"
              />
            </div>
          </div>
        </section>

        {/* EXPERTISE CARDS */}
        <section className="py-24 bg-[#141414]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">Our Expertise in Action</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Bodrum & Riviera', link: '/blog/bodrum-luxury-travel-private-driver', desc: 'VIP yacht transfers and villa logistics coordination.' },
                { title: 'UEFA Final 2026', link: '/blog/uefa-europa-league-final-2026-istanbul-vip-transport', desc: 'Large-scale event logistics and match-day hospitality.' },
                { title: 'Security Protocols', link: '/blog/armored-vehicle-rental-turkey-complete-security-guide', desc: 'B6/B7 ballistic protection and secure convoy operations.' },
                { title: 'Executive Fleet', link: '/armored-vehicle-rental-turkey', desc: 'Armored Mercedes S-Class with retired Special Forces personnel.' }
              ].map((item, i) => (
                <Link key={i} to={item.link} className="group p-8 bg-midnight-blue border border-white/5 rounded-2xl hover:border-brushed-gold/50 transition-all shadow-xl">
                  <BookOpen className="h-8 w-8 text-brushed-gold mb-4" />
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brushed-gold transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-6">{item.desc}</p>
                  <span className="text-brushed-gold text-sm font-bold flex items-center gap-2">Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 bg-darker-blue border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-gradient-to-t from-black to-midnight-blue text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-10 leading-tight">
              Trust Your Journey to Fifty Years of Automotive Excellence.
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/contact" className="px-12 py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-2xl hover:bg-white transition-all text-lg">
                Get a Quote
              </Link>
              <div className="flex flex-col text-left">
                <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white hover:text-brushed-gold font-bold flex items-center gap-2">
                  <Phone size={18} /> {mainHotline} (24/7 Hotline)
                </a>
                <a href={`https://wa.me/${whatsappLink}`} className="text-green-500 hover:text-white font-bold flex items-center gap-2 mt-2">
                  <MessageCircle size={18} /> {whatsappNum} (WhatsApp)
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

// ArrowRight ikonu Lucide-React'tan eklenmelidir (yukarıdaki import kısmına eklendi).