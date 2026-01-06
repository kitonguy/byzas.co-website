import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Shield, Lock, Award, Clock, CheckCircle, ChevronDown, Send, Loader2, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

export default function ArmoredVehicleRental() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    serviceType: 'Armored Vehicle Rental',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Load Cloudflare Turnstile script
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Simulate captcha verification for development
    setTimeout(() => {
      setIsCaptchaVerified(true);
    }, 1000);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isCaptchaVerified) {
      toast.error('Please verify you are human');
      return;
    }

    setIsSubmitting(true);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Email service not configured');
      }

      const response = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: '',
          organization: formData.organization,
          service: formData.serviceType,
          traveldate: '',
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      toast.success('Your secure logistics request has been submitted. We will contact you within 24 hours.', {
        duration: 5000,
        icon: '✅',
      });
      setFormData({
        name: '',
        email: '',
        organization: '',
        serviceType: 'Armored Vehicle Rental',
        message: '',
      });
    } catch (error) {
      toast.error('Failed to submit request. Please try again or contact us directly.');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      question: 'Is it legal to rent armored vehicles in Turkey?',
      answer: 'Yes, but strictly regulated. BYZAS manages all legal compliance and permits on your behalf. We work closely with local authorities to ensure all operations meet Turkish security regulations and international standards.',
    },
    {
      question: 'Can I drive the armored vehicle myself?',
      answer: 'No. Due to weight and handling differences, we strictly provide these vehicles with specialized security chauffeurs. Armored vehicles require specific training in defensive driving techniques and understanding of the vehicle\'s unique characteristics.',
    },
    {
      question: 'How far in advance do I need to book?',
      answer: 'We recommend at least 72 hours due to limited inventory and the need for thorough security planning. For diplomatic missions or high-profile events, we suggest booking 7-14 days in advance to allow for comprehensive route planning and risk assessment.',
    },
    {
      question: 'Can you handle payment from a US bank account?',
      answer: 'Absolutely. As a Delaware LLC, we simplify procurement for US clients with standard US invoicing. We accept wire transfers, ACH, and major credit cards through US banking channels. We also provide W-9 forms and can accommodate US government procurement processes.',
    },
    {
      question: 'What certification levels do your armored vehicles meet?',
      answer: 'Our fleet includes vehicles certified to CEN B6/B7 (European standards) and NIJ Level III/IV equivalents. These certifications mean protection against high-velocity rifle rounds (7.62x51mm NATO), fragmentation grenades, and explosive devices.',
    },
    {
      question: 'Do you provide security personnel in addition to the vehicle?',
      answer: 'Yes. We offer Close Protection Teams (CPT) with personnel trained by Turkish Special Forces. We can provide low-profile (shadow) teams for discretion or high-profile (deterrent) teams for visible security presence, depending on your threat assessment.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const vehicleRentalSchema = {
    '@context': 'https://schema.org',
    '@type': 'VehicleRental',
    name: 'Armored Vehicle Rental Services Turkey',
    provider: {
      '@type': 'Organization',
      name: 'BYZAS.CO',
      url: 'https://byzas.co',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Istanbul',
        addressCountry: 'TR',
      },
    },
    areaServed: {
      '@type': 'Country',
      name: 'Turkey',
    },
    description: 'B6/VR7 certified armored vehicle rental with professional security personnel in Turkey',
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Armored Vehicle Rental & Secure Logistics',
    description: 'Premier armored vehicle rental services with B6/VR7 certified protection, defensive driving specialists, and comprehensive security logistics in Istanbul and Turkey.',
    provider: {
      '@type': 'Organization',
      name: 'BYZAS.CO',
      url: 'https://byzas.co',
    },
    areaServed: [
      { '@type': 'City', name: 'Istanbul' },
      { '@type': 'City', name: 'Ankara' },
      { '@type': 'City', name: 'Bodrum' },
      { '@type': 'Country', name: 'Turkey' },
    ],
    serviceType: 'Secure Transportation & Executive Protection',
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
        <title>Armored Vehicle Rental Istanbul & Turkey | BYZAS Security</title>
        <meta
          name="description"
          content="B6/VR7 certified armored vehicle rental with retired Special Forces security personnel in Turkey. Mercedes-Benz S-Class Guard armored fleet. US-based contracting (Delaware LLC)."
        />
        <meta
          name="keywords"
          content="armored vehicle rental Turkey, armored car Istanbul, B6 protection, VR7 security, executive protection Turkey, secure transportation Istanbul, diplomatic security Turkey"
        />
        <link rel="canonical" href="https://byzas.co/armored-vehicle-rental-turkey" />
        <script type="application/ld+json">{JSON.stringify(vehicleRentalSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Armored Vehicle Rental', url: 'https://byzas.co/armored-vehicle-rental-turkey' }
      ]} />

      <article className="min-h-screen bg-slate-950">
        <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjE1LDAsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex items-center gap-2 mb-6 justify-center">
              <Shield className="h-8 w-8 text-amber-500" />
              <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Secure Logistics Division</span>
            </div>

            <header className="text-center max-w-5xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Premier Armored Vehicle Rental & Secure Logistics Services in Turkey
              </h1>
              <p className="text-xl md:text-2xl text-amber-400 mb-8 font-light">
                Navigating Istanbul and beyond with B6/VR7 certified protection and discreet operational excellence.
              </p>
            </header>
          </div>
        </section>

        <section className="bg-slate-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-slate-300 leading-relaxed">
                In the complex geopolitical landscape of the region, security is not a luxury—it is a necessity for continuity. For high-profile individuals, diplomatic delegations, and C-level executives visiting Turkey, the risk profile demands more than just a luxury vehicle; it requires a fortress on wheels. At BYZAS, we do not simply "rent cars." We provide <Link to="/services" className="text-amber-400 hover:text-amber-300 underline transition-colors">comprehensive secure transportation solutions</Link>. We bridge the gap between high-end hospitality and military-grade security logistics, backed by our <Link to="/about-us" className="text-amber-400 hover:text-amber-300 underline transition-colors">50+ years of automotive expertise</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Why Choose BYZAS for Secure Transportation?
            </h2>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div className="bg-slate-900 border border-amber-500/20 rounded-lg p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-8 w-8 text-amber-500" />
                  <h3 className="text-2xl font-bold text-white">Operational Expertise: The Human Element</h3>
                </div>
                <p className="text-slate-400 mb-6 italic">
                  A grand piano is only as good as the pianist. Similarly, an armored vehicle is only as safe as the team operating it.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Retired Special Forces Coordination:</strong>
                      <span className="text-slate-300"> Our operations are planned and overseen by personnel with backgrounds in Turkish Special Forces and elite protection units.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Defensive Driving Masters:</strong>
                      <span className="text-slate-300"> Our chauffeurs are security professionals trained in defensive and evasive driving techniques.</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900 border border-amber-500/20 rounded-lg p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="h-8 w-8 text-amber-500" />
                  <h3 className="text-2xl font-bold text-white">The Delaware Advantage: Corporate Privacy & Compliance</h3>
                </div>
                <ul className="space-y-4 mt-6">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">US-Based Contracting:</strong>
                      <span className="text-slate-300"> BYZAS is a Delaware LLC. You can sign contracts and issue payments through a US legal entity.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Strict Confidentiality:</strong>
                      <span className="text-slate-300"> We offer standard NDAs enforceable under US law.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="text-white">Seamless Billing:</strong>
                      <span className="text-slate-300"> We accept payments via major US banking channels.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">
              Our Armored Fleet Standards: Certified Protection
            </h2>
            <p className="text-center text-slate-300 text-lg mb-12 max-w-3xl mx-auto">
              We provide exclusive access to Turkey's most reliable network of <Link to="/fleet" className="text-amber-400 hover:text-amber-300 underline transition-colors">armored vehicles</Link> (CEN B6/B7 and VR7/VR9 standards).
            </p>

            <div className="flex justify-center">
              <div className="w-full max-w-3xl bg-gradient-to-br from-slate-950 to-slate-900 border-2 border-amber-500/30 rounded-lg overflow-hidden">
                <div className="aspect-video bg-slate-800 relative">
                  <img
                    src="/armored-mercedes_s_class.webp"
                    alt="Mercedes-Benz S-Class Guard armored vehicle B6 B7 certified Turkey"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    width="1200"
                    height="675"
                  />
                  <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 px-3 py-1 rounded-full text-sm font-bold">
                    B6/B7 Certified
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">The Mercedes-Benz S-Class (Guard Level)</h3>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-1" />
                      <span className="text-slate-300"><strong className="text-white">The Executive Choice:</strong> For moments when protocol and prestige are as important as safety.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-1" />
                      <span className="text-slate-300"><strong className="text-white">Protection:</strong> Factory-integrated protective cells.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-1" />
                      <span className="text-slate-300"><strong className="text-white">Best For:</strong> C-Suite airport transfers and official government visits.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Comprehensive Security Services Beyond Rental
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-slate-900 border border-amber-500/20 rounded-lg p-6">
                <div className="bg-amber-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-amber-500">1</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Advance Route Planning & Risk Assessment</h3>
                <p className="text-slate-300">
                  We identify "choke points," nearest hospitals, and safe havens before your wheels touch the tarmac.
                </p>
              </div>

              <div className="bg-slate-900 border border-amber-500/20 rounded-lg p-6">
                <div className="bg-amber-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-amber-500">2</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Airport "Tarmac" & CIP Meet & Greet</h3>
                <p className="text-slate-300">
                  For qualified arrivals, we arrange airside access to pick you up directly from the aircraft steps.
                </p>
              </div>

              <div className="bg-slate-900 border border-amber-500/20 rounded-lg p-6">
                <div className="bg-amber-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-amber-500">3</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Close Protection Teams (Bodyguards)</h3>
                <p className="text-slate-300">
                  Low Profile (shadow) or High Profile (deterrent) teams available. All officers are licensed and trained.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ✅ NEW SECTION: SECURITY EXPERTISE & ESSENTIAL RESOURCES */}
        <section className="bg-slate-900 py-16 border-t border-amber-500/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Security Expertise & Essential Resources
              </h2>
              <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
              <p className="text-slate-300 text-lg max-w-3xl mx-auto">
                Comprehensive guides and services to ensure your security operations in Turkey
              </p>
            </div>

            {/* Resource Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              
              {/* Card 1: Armored Vehicle Security Guide - CRITICAL! */}
              <Link 
                to="/blog/armored-vehicle-rental-turkey-complete-security-guide"
                className="group bg-slate-950 border border-amber-500/20 hover:border-amber-500/40 rounded-lg p-6 transition-all"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <Shield className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    Complete Armored Vehicle Security Guide
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    In-depth guide to B6/B7 protection levels, threat assessment protocols, legal compliance, and operational planning for armored transport in Turkey
                  </p>
                  <span className="text-amber-500 text-sm font-medium inline-flex items-center">
                    Read Full Guide
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 2: Executive Protection Guide */}
              <Link 
                to="/blog/executive-protection-turkey-guide"
                className="group bg-slate-950 border border-amber-500/20 hover:border-amber-500/40 rounded-lg p-6 transition-all"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <ShieldCheck className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    Executive Protection Services Guide
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Turkish Special Forces personnel, close protection teams, threat analysis, and secure convoy operations for VIP travel
                  </p>
                  <span className="text-amber-500 text-sm font-medium inline-flex items-center">
                    Learn More
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 3: All Services Overview */}
              <Link 
                to="/services"
                className="group bg-slate-950 border border-amber-500/20 hover:border-amber-500/40 rounded-lg p-6 transition-all"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <Award className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    Complete Services Portfolio
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    VIP airport transfers, corporate roadshows, hourly chauffeur services, and comprehensive transportation solutions
                  </p>
                  <span className="text-amber-500 text-sm font-medium inline-flex items-center">
                    View All Services
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 4: Fleet Overview */}
              <Link 
                to="/fleet"
                className="group bg-slate-950 border border-amber-500/20 hover:border-amber-500/40 rounded-lg p-6 transition-all"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    Mercedes-Benz Armored Fleet
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Explore our all-Mercedes lineup including S-Class Guard armored sedans and Sprinter security vehicles with B6/B7 certification
                  </p>
                  <span className="text-amber-500 text-sm font-medium inline-flex items-center">
                    View Fleet
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

              {/* Card 5: About BYZAS */}
              <Link 
                to="/about-us"
                className="group bg-slate-950 border border-amber-500/20 hover:border-amber-500/40 rounded-lg p-6 transition-all"
              >
                <div className="flex flex-col space-y-4">
                  <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    Our Security Heritage & Credentials
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    50+ years automotive expertise, 20 years luxury chauffeur services, trusted by Fortune 500 and diplomatic missions
                  </p>
                  <span className="text-amber-500 text-sm font-medium inline-flex items-center">
                    About BYZAS
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>

            </div>
          </div>
        </section>

        <section className="bg-slate-900 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-slate-950 border border-amber-500/20 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-900/50 transition-colors"
                  >
                    <span className="font-semibold text-white pr-8">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-amber-500 flex-shrink-0 transition-transform ${
                        openFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 py-4 bg-slate-900/50 border-t border-amber-500/10">
                      <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="h-6 w-6 text-amber-500" />
                <span className="text-amber-500 font-semibold uppercase text-sm tracking-wider">24/7 Operations Center</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Secure Logistics Request
              </h2>
              <p className="text-slate-300 text-lg">
                Contact BYZAS Secure Operations Center. Our team will respond within 24 hours with a comprehensive security plan and quote.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-slate-900 border border-amber-500/20 rounded-lg p-8">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="john.smith@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-slate-200 mb-2">
                    Organization *
                  </label>
                  <input
                    type="text"
                    id="organization"
                    required
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="Company Name or Embassy"
                  />
                </div>

                <div>
                  <label htmlFor="serviceType" className="block text-sm font-medium text-slate-200 mb-2">
                    Service Type *
                  </label>
                  <select
                    id="serviceType"
                    required
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                  >
                    <option value="Armored Vehicle Rental">Armored Vehicle Rental</option>
                    <option value="Executive Protection">Executive Protection + Armored Vehicle</option>
                    <option value="Diplomatic Transport">Diplomatic Transport</option>
                    <option value="Corporate Security">Corporate Security Package</option>
                    <option value="Route Planning Only">Route Planning & Risk Assessment</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-2">
                    Security Requirements & Travel Details *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    placeholder="Please provide: Travel dates, number of passengers, pickup/destination locations, and any specific security concerns or requirements."
                  />
                </div>

                {/* Cloudflare Turnstile Placeholder */}
                <div className="flex items-center justify-center py-4 bg-slate-950 rounded-lg border border-slate-700">
                  {isCaptchaVerified ? (
                    <div className="flex items-center space-x-2 text-green-500">
                      <ShieldCheck className="h-5 w-5" />
                      <span className="text-sm">Verified</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span className="text-sm">Verifying...</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!isCaptchaVerified || isSubmitting}
                  className={`w-full font-bold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                    !isCaptchaVerified || isSubmitting
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Submit Secure Request</span>
                    </>
                  )}
                </button>

                <p className="text-sm text-slate-400 text-center">
                  All communications are encrypted and handled with strict confidentiality. NDA available upon request.
                </p>
              </div>
            </form>
          </div>
        </section>
      </article>
    </>
  );
}
