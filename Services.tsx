import { Link } from 'react-router-dom';
import { Check, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import FAQAccordion from '../components/Shared/FAQAccordion';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

export default function Services() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const faqs = [
    {
      question: 'What is included in your executive protection service in Turkey?',
      answer: 'Our service includes retired Turkish Special Forces personnel with operational experience, comprehensive risk assessment, security-trained chauffeurs with defensive driving certification, advance route reconnaissance, real-time threat analysis, and optional armored Mercedes vehicles. We coordinate with existing security teams and provide discreet, protocol-aware operations.',
    },
    {
      question: 'Can I book a chauffeur for multiple days in different Turkish cities?',
      answer: 'Yes. Our hourly chauffeur and corporate roadshow services are available for multi-day assignments across Turkey. You can keep a dedicated chauffeur and Mercedes vehicle at your disposal for your entire itinerary, whether it\'s 2 days or 2 weeks. We handle all logistics, accommodation coordination, and route planning between cities like Istanbul, Ankara, and Bodrum.',
    },
    {
      question: 'Are your chauffeurs trained in international diplomatic protocol?',
      answer: 'Yes. Many of our chauffeurs have extensive experience serving embassies, consulates, and international organizations. They are trained in diplomatic etiquette, confidentiality protocols, official event procedures, and cross-cultural communication. We understand the importance of discretion and proper protocol in official settings.',
    },
    {
      question: 'Which airports do you serve in Turkey for VIP transfers?',
      answer: 'We provide VIP meet-and-greet and airport transfer services at all major Turkish airports including Istanbul Airport (IST), Sabiha Gökçen (SAW), Milas-Bodrum (BJV), Adnan Menderes Izmir (ADB), Antalya (AYT), and Ankara Esenboğa (ESB). All transfers include real-time flight tracking and complimentary wait time for delays.',
    },
    {
      question: 'Do you provide VIP chauffeur services outside Istanbul?',
      answer: 'Yes. BYZAS operates across Turkey with dedicated teams in Istanbul, Ankara, Bodrum, Izmir, and Antalya. We also coordinate long-distance transfers and multi-city roadshows between major business centers. Our 24/7 operations center ensures consistent service quality nationwide.',
    },
  ];

  const breadcrumbItems = [
    { name: 'Home', url: 'https://byzas.co' },
    { name: 'Services', url: 'https://byzas.co/services' }
  ];

  // AEO & SEO: Gelişmiş Şema Yapısı
  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        'name': 'Executive Chauffeur & VIP Transportation Turkey',
        'serviceType': 'Luxury Transportation',
        'description': 'Comprehensive chauffeur services: VIP airport transfers, executive protection with retired Special Forces, corporate roadshows, and armored vehicle rental.',
        'provider': {
          '@type': 'Organization',
          'name': 'BYZAS.CO',
          'url': 'https://byzas.co',
          'contactPoint': [
            { '@type': 'ContactPoint', 'telephone': mainHotline, 'contactType': 'customer service' },
            { '@type': 'ContactPoint', 'telephone': whatsappNum, 'contactType': 'reservations' }
          ]
        },
        'areaServed': { '@type': 'Country', 'name': 'Turkey' }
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
        <title>Chauffeur Services Turkey | VIP Airport Transfers & Executive Protection</title>
        <meta name="description" content="Premium luxury chauffeur services in Turkey. VIP airport transfers, executive protection with Turkish Special Forces, and corporate roadshows in Istanbul, Ankara, Bodrum. All-Mercedes fleet." />
        <link rel="canonical" href="https://byzas.co/services" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Executive Chauffeur Services Turkey | BYZAS" />
        <meta property="og:description" content="VIP transfers and executive protection with Special Forces across Turkey. Professional Mercedes fleet and 24/7 support." />
        <meta property="og:image" content="https://byzas.co/services-hero.webp" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <BreadcrumbSchema items={breadcrumbItems} />

      <div className="pt-20">
        {/* HERO SECTION - Optimized for Speed and SEO */}
        <section className="relative h-[60vh] flex items-center overflow-hidden bg-midnight-blue">
          <picture>
            <source srcSet="/services-hero.webp" type="image/webp" />
            <img
              src="/services-hero.webp"
              alt="Bespoke Luxury Chauffeur Services Turkey - Mercedes-Benz S-Class VIP Fleet"
              width="1920"
              height="1080"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-midnight-blue/90 via-darker-blue/70 to-midnight-blue/90"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Bespoke Transportation Solutions: <span className="block text-3xl md:text-5xl text-brushed-gold mt-2">Luxury Chauffeur Service Turkey</span>
            </h1>
            <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              From VIP airport transfers to executive protection and corporate roadshows—every journey tailored to your exact requirements.
            </p>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="py-20 bg-darker-blue border-b border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed text-center">
              <p>
                At BYZAS, we understand that different clients have different needs. A CEO rushing between board meetings requires different support than a diplomat attending an official ceremony or a family exploring Turkey's cultural landmarks. Our comprehensive range of chauffeur and secure transportation services is designed to adapt to every scenario with precision, discretion, and reliability.
              </p>
              <p>
                Discover <Link to="/about-us" className="text-brushed-gold hover:underline font-bold">our 50+ years of automotive heritage</Link> and why Fortune 500 companies trust BYZAS for their Turkey operations.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICE 1: AIRPORT TRANSFERS */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <article>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                    VIP Airport Transfers & Meet and Greet
                  </h2>
                  <div className="w-20 h-1 bg-brushed-gold mb-8"></div>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                    <p>
                      Start or end your journey with seamless precision. Our VIP airport transfer service is designed to eliminate the stress of arrivals and departures at Turkey's busiest airports, including Istanbul Airport (IST), Sabiha Gökçen (SAW), Milas-Bodrum (BJV), Adnan Menderes Izmir (ADB), and Antalya (AYT).
                    </p>
                    <p>
                      Your chauffeur monitors your flight status in real time, adjusting pickup timing automatically if delays occur. Upon arrival, you are greeted at the arrivals hall or directly at the aircraft with a personalized name board. Luggage is handled professionally, and you are escorted to your waiting Mercedes—no queues, no confusion, no delays.
                    </p>
                    <p>
                      Learn more in our comprehensive <Link to="/blog/vip-airport-transfers-istanbul-guide" className="text-brushed-gold hover:underline font-bold">VIP airport transfers guide</Link> or explore our <Link to="/fleet" className="text-brushed-gold hover:underline font-bold">all-Mercedes fleet</Link>.
                    </p>
                  </div>
                </article>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Real-time Istanbul Airport (IST) flight tracking",
                    "Professional aircraft-side meet and greet",
                    "Dedicated luggage assistance",
                    "Available at all major Turkish airports",
                    "Complimentary wait time for delays"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-brushed-gold mt-1 flex-shrink-0" />
                      <span className="text-gray-300 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-8 flex flex-wrap gap-4">
                  <Link to="/contact" className="px-10 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-xl hover:bg-white transition-all">Get a Quote</Link>
                  <a href={`https://wa.me/${whatsappLink}`} className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center gap-2">
                    <MessageCircle size={20} /> WhatsApp Quote
                  </a>
                </div>
              </div>
              <div>
                <img
                  src="/airport-transfer-vip.webp"
                  alt="Istanbul Airport VIP Meet and Greet Chauffeur Service - Mercedes S-Class"
                  width="1200" height="800"
                  className="rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE 2: EXECUTIVE PROTECTION */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 text-center">Executive Protection & Secure Transportation</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                When security is non-negotiable, BYZAS delivers specialized protection services backed by decades of experience and Turkey's most elite security professionals.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 space-y-8">
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                  <p>
                    Safety is the ultimate luxury. For high-profile executives, diplomats, government officials, and high-net-worth individuals, personal security during transit is not optional—it is essential. BYZAS offers comprehensive executive protection and secure transportation services that go far beyond standard chauffeur offerings.
                  </p>
                  <p>
                    Our executive protection team includes retired Turkish Special Forces personnel with operational experience in risk assessment, threat detection, close protection, and secure convoy operations. These professionals bring real-world expertise to every assignment, conducting advance route reconnaissance, threat analysis, and contingency planning tailored to your specific security profile.
                  </p>
                  <p>
                    Read our detailed <Link to="/blog/executive-protection-turkey-guide" className="text-brushed-gold hover:underline font-bold">executive protection guide</Link> to understand our security protocols and Special Forces capabilities.
                  </p>
                </div>

                <div className="bg-midnight-blue p-8 rounded-2xl border border-brushed-gold/10">
                  <h3 className="text-2xl font-bold text-brushed-gold mb-6">Security Capabilities:</h3>
                  <div className="space-y-4">
                    {[
                      "Retired Turkish Special Forces (CPOs)",
                      "Advanced route planning & threat analysis",
                      "Defensive driving certified chauffeurs",
                      "Armored Mercedes B6/B7 vehicles (Optional)",
                      "Full protocol coordination with embassy teams"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-brushed-gold flex-shrink-0" />
                        <span className="text-gray-200">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="relative group">
                   <div className="absolute -inset-1 bg-brushed-gold/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                   <img
                    src="/hourly-chauffeur.webp" 
                    alt="Executive Protection Turkey - Secure Transportation with Special Forces Personnel"
                    width="1200" height="800"
                    className="relative rounded-2xl shadow-2xl border border-white/5"
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-16 text-center">
               <Link to="/contact" className="inline-block px-12 py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-2xl hover:scale-105 transition-all">Request Security Assessment</Link>
            </div>
          </div>
        </section>

        {/* SERVICE 3: CORPORATE ROADSHOWS */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <img
                  src="/corporate-roadshow.webp"
                  alt="Corporate Roadshows Turkey - Mercedes V-Class Mobile Office Logistics"
                  width="1200" height="800"
                  className="rounded-2xl shadow-2xl border border-white/5"
                  loading="lazy"
                />
              </div>
              <div className="space-y-8">
                <article>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Corporate Roadshows & Multi-Day Logistics</h2>
                  <div className="w-20 h-1 bg-brushed-gold mb-8"></div>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                    <p>
                      Maximize productivity on the move. Corporate roadshows, investor presentations, factory visits, and multi-city business tours demand flawless logistics and total flexibility. BYZAS specializes in coordinating complex, multi-day itineraries where timing, confidentiality, and professionalism are critical.
                    </p>
                    <p>
                      Our Mercedes-Benz V-Class vehicles serve as mobile offices, featuring face-to-face conference seating, work tables, high-speed Wi-Fi, and privacy blinds. Your team can conduct meetings, review presentations, and prepare for the next engagement while we handle navigation, scheduling, and route optimization.
                    </p>
                    <p>
                      Planning a multi-city tour? Read our <Link to="/blog/corporate-roadshows-turkey-guide" className="text-brushed-gold hover:underline font-bold">corporate roadshow planning guide</Link> or learn about <Link to="/blog/ankara-business-travel-guide" className="text-brushed-gold hover:underline font-bold">business travel in Ankara</Link>.
                    </p>
                  </div>
                </article>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                   <div className="p-6 bg-darker-blue rounded-xl border border-white/5">
                      <h4 className="text-white font-bold mb-2">Mobile Productivity</h4>
                      <p className="text-gray-400 text-sm">Face-to-face seating, conference tables, and high-speed Wi-Fi for C-level teams.</p>
                   </div>
                   <div className="p-6 bg-darker-blue rounded-xl border border-white/5">
                      <h4 className="text-white font-bold mb-2">Logistics Planning</h4>
                      <p className="text-gray-400 text-sm">Advance route reconnaissance and timing optimization for back-to-back meetings.</p>
                   </div>
                </div>

                <div className="pt-8">
                  <Link to="/contact" className="inline-block px-10 py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-xl hover:bg-white transition-all">Plan Your Roadshow</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE 4: HOURLY DISPOSAL */}
        <section className="py-24 bg-darker-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <article>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Hourly Chauffeur & At Disposal Service</h2>
                  <div className="w-20 h-1 bg-brushed-gold mb-8"></div>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Total flexibility for your schedule. Our hourly chauffeur service allows you to keep a professional driver and Mercedes at your disposal for as long as you need—whether it's a few hours for back-to-back meetings or a full day exploring Istanbul, Ankara, or Bodrum.
                  </p>
                </article>

                <div className="space-y-4">
                  {[
                    "Available for half-day, full-day, or multi-day assignments",
                    "Perfect for meeting marathons, shopping, and high-profile events",
                    "Multilingual, protocol-trained professional chauffeurs",
                    "Absolute flexibility for route and schedule changes",
                    "Latest Mercedes-Benz S-Class and V-Class models"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-brushed-gold flex-shrink-0" />
                      <span className="text-gray-200 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-8">
                  <Link to="/contact" className="inline-block px-10 py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-xl hover:bg-white transition-all">Request Hourly Quote</Link>
                </div>
              </div>
              <div>
                <img
                  src="/hourly-chauffeur.webp"
                  alt="BYZAS Professional Chauffeur at Disposal - Mercedes S-Class Turkey VIP Chauffeur"
                  width="1200" height="800"
                  className="rounded-2xl shadow-2xl border border-white/5"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 bg-midnight-blue">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Frequently Asked Questions</h2>
              <div className="w-24 h-1 bg-brushed-gold mx-auto mb-8"></div>
              <p className="text-gray-400">Essential insights into our professional chauffeur and security protocols in Turkey.</p>
            </div>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="py-24 bg-gradient-to-t from-black to-darker-blue text-center border-t border-white/5">
           <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Ready to Experience Excellence?</h2>
              <p className="text-gray-400 text-xl mb-12">Connect with our 24/7 operations desk to coordinate your executive transportation needs in Turkey.</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                 <Link to="/contact" className="px-12 py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl shadow-2xl hover:bg-white transition-all text-lg">Request a Proposal</Link>
                 <div className="flex flex-col text-left">
                    <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white hover:text-brushed-gold font-bold flex items-center gap-2 transition-colors">
                       <Phone size={18} /> {mainHotline} (24/7 Hotline)
                    </a>
                    <a href={`https://wa.me/${whatsappLink}`} className="text-green-500 hover:text-white font-bold flex items-center gap-2 mt-2 transition-colors">
                       <MessageCircle size={18} /> WhatsApp Reservations
                    </a>
                 </div>
              </div>
           </div>
        </section>
      </div>
    </>
  );
}