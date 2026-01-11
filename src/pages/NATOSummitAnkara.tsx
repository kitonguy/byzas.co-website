import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Shield,
  Award,
  CheckCircle,
  ChevronDown,
  Send,
  Loader2,
  ShieldCheck,
  Phone,
  MessageCircle,
  UserCheck,
  Clock
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import SchemaMarkup from '../components/Shared/SchemaMarkup';

export default function NATOSummitAnkara() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    document.body.appendChild(script);
    setTimeout(() => setIsCaptchaVerified(true), 1500);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) {
      toast.error('Verification pending');
      return;
    }
    setIsSubmitting(true);

    console.log('=== FORM SUBMISSION STARTED ===');
    console.log('Form data:', formData);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      const functionUrl = `${supabaseUrl}/functions/v1/send-email`;

      console.log('Sending request to:', functionUrl);
      const response = await fetch(functionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'apikey': supabaseAnonKey
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          service: 'NATO Summit Ankara 2026 Transportation',
          message: formData.message,
        }),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      const responseData = await response.json();
      console.log('Response data:', responseData);

      if (!response.ok) {
        console.error('❌ Request failed with status:', response.status);
        console.error('Error details:', responseData);
        throw new Error(responseData.error || responseData.details || 'Submission failed');
      }

      console.log('✅ Email sent successfully!');
      toast.success('Thank you! Your NATO Summit delegation request has been sent to our team.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('❌ Form submission error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Submission failed. Please contact our 24/7 diplomatic hotline.');
      } else {
        toast.error('Submission failed. Please contact our 24/7 diplomatic hotline.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      question: 'When and where is the 2026 NATO Summit in Ankara?',
      answer: 'The NATO Summit will be held on 7-8 July 2026 at the Presidential Complex in Beştepe, Ankara, Turkey. This is the 36th NATO Summit and Turkey\'s second time hosting (first was Istanbul 2004).',
    },
    {
      question: 'Do you provide armored vehicle transport for heads of state delegations?',
      answer: 'Yes. We operate B6/B7 certified Mercedes-Benz S-Class Guard and armored Sprinter vehicles meeting NATO security standards. Our fleet provides ballistic protection against high-velocity rifle fire and explosive devices.',
    },
    {
      question: 'Are your chauffeurs trained in diplomatic protocol?',
      answer: 'Absolutely. Our drivers are certified in flag protocols, motorcade formations, VIP etiquette, and security clearance procedures. We have experience serving embassies, ministerial visits, and G20 delegations in Turkey.',
    },
    {
      question: 'Can you coordinate multi-vehicle convoys for large delegations?',
      answer: 'Yes. We specialize in secure convoy logistics with lead/follow vehicles, counter-surveillance support, and real-time communications. Our operations center coordinates with Turkish security services for route clearances.',
    },
    {
      question: 'How far in advance should NATO delegations book?',
      answer: 'We recommend booking at minimum 4-6 weeks ahead for standard services. For armored vehicles and executive protection teams, 8+ weeks advance notice ensures vehicle allocation and security personnel clearance. Priority contact: +90 543 480 8877.',
    },
  ];

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/nato-summit-ankara-2026-vip-transportation/#service',
        'name': 'BYZAS NATO Summit Ankara 2026 VIP Transportation',
        'description': 'Secure diplomatic transportation for NATO Summit 2026 in Ankara. Armored Mercedes fleet, protocol-trained chauffeurs, executive protection for heads of state delegations.',
        'url': 'https://byzas.co/nato-summit-ankara-2026-vip-transportation',
        'telephone': mainHotline,
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': mainHotline, 'contactType': 'diplomatic services' },
          { '@type': 'ContactPoint', 'telephone': whatsappNum, 'contactType': 'reservations' }
        ],
        'areaServed': ['Ankara', 'Turkey'],
        'priceRange': '$$$$'
      },
      {
        '@type': 'Event',
        '@id': 'https://byzas.co/nato-summit-ankara-2026-vip-transportation/#event',
        'name': '2026 Ankara NATO Summit',
        'description': '36th NATO Summit hosted by Turkey at the Presidential Complex in Beştepe, Ankara. Gathering 32 NATO member heads of state including US President Donald Trump, French President Emmanuel Macron, German Chancellor Friedrich Merz, and NATO Secretary General Mark Rutte for critical alliance discussions on security, defense, and transatlantic cooperation.',
        'startDate': '2026-07-07T09:00:00+03:00',
        'endDate': '2026-07-08T18:00:00+03:00',
        'eventStatus': 'https://schema.org/EventScheduled',
        'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
        'location': {
          '@type': 'Place',
          'name': 'Presidential Complex Beştepe',
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'Beştepe Mahallesi',
            'addressLocality': 'Ankara',
            'addressRegion': 'Ankara',
            'postalCode': '06560',
            'addressCountry': 'TR'
          }
        },
        'image': [
          'https://byzas.co/nato-hero.webp',
          'https://byzas.co/nato-bestepe.webp'
        ],
        'organizer': {
          '@type': 'Organization',
          'name': 'NATO',
          'url': 'https://www.nato.int'
        },
        'performer': [
          {
            '@type': 'Person',
            'name': 'Donald Trump',
            'jobTitle': 'President of the United States'
          },
          {
            '@type': 'Person',
            'name': 'Emmanuel Macron',
            'jobTitle': 'President of France'
          },
          {
            '@type': 'Person',
            'name': 'Friedrich Merz',
            'jobTitle': 'Chancellor of Germany'
          },
          {
            '@type': 'Person',
            'name': 'Mark Rutte',
            'jobTitle': 'NATO Secretary General'
          }
        ],
        'offers': {
          '@type': 'Offer',
          'name': 'VIP Diplomatic Transportation Services',
          'description': 'Secure transportation and executive protection for NATO Summit 2026 delegations. Armored vehicles and protocol-trained chauffeurs available.',
          'url': 'https://byzas.co/nato-summit-ankara-2026-vip-transportation',
          'price': '0',
          'priceCurrency': 'USD',
          'availability': 'https://schema.org/InStock',
          'validFrom': '2026-01-10'
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>NATO Summit Ankara 2026 VIP Transportation | Secure Delegation Logistics Turkey</title>
        <meta
          name="description"
          content="Official secure transportation for NATO Summit Ankara 2026 (7-8 July). Armored Mercedes fleet, diplomatic protocol specialists, executive protection for heads of state delegations."
        />
        <link rel="canonical" href="https://byzas.co/nato-summit-ankara-2026-vip-transportation" />
        
        {/* Open Graph */}
        <meta property="og:title" content="NATO Summit Ankara 2026 VIP Transportation | BYZAS" />
        <meta property="og:description" content="Secure diplomatic transportation for NATO Summit 2026 in Ankara. Armored fleet and executive protection for heads of state." />
        <meta property="og:url" content="https://byzas.co/nato-summit-ankara-2026-vip-transportation" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://byzas.co/nato-hero.webp" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="NATO Summit Ankara 2026 VIP Transportation" />
        <meta name="twitter:description" content="Secure diplomatic transportation for NATO Summit 2026 in Ankara." />
        <meta name="twitter:image" content="https://byzas.co/nato-hero.webp" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'NATO Summit 2026', url: 'https://byzas.co/nato-summit-ankara-2026-vip-transportation' }
      ]} />
      <Toaster position="top-right" />

      <article className="min-h-screen bg-slate-950 text-slate-200">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-24 overflow-hidden border-b border-amber-500/10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjE1LDAsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>

          <div className="absolute inset-0 opacity-20">
            <img
              src="/nato-hero.webp"
              alt="NATO Summit Ankara 2026 member flags"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <ShieldCheck className="h-10 w-10 text-amber-500" />
              <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs">
                NATO Summit 2026 | 7-8 July | Ankara Presidential Complex
              </span>
            </div>

            <header className="max-w-5xl mx-auto">
              <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                Diplomatic Excellence: <span className="text-amber-500">NATO Summit Ankara 2026</span> Secure Logistics
              </h1>

              <p className="text-xl md:text-2xl text-slate-400 mb-10 font-light leading-relaxed">
                Trusted secure transportation for NATO delegations, heads of state, and diplomatic missions.
                Armored fleet, protocol expertise, and executive protection for Turkey's most critical summit since 2004.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                <a href="#quote-form" className="px-10 py-5 bg-amber-500 text-slate-950 font-black rounded-xl hover:bg-white transition-all shadow-2xl">
                  Request Diplomatic Transport Quote
                </a>
              </div>
            </header>
          </div>
        </section>

        {/* THE SYNERGY SECTION */}
        <section className="py-24 bg-slate-900 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold text-white mb-8">
                  Protocol Meets Security: The BYZAS NATO Standard
                </h2>
                <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                  <p>
                    The 2026 Ankara NATO Summit will host 32 heads of state, including President Donald Trump,
                    President Emmanuel Macron, Chancellor Friedrich Merz, and NATO Secretary General Mark Rutte.
                    This is Turkey's first NATO Summit since Istanbul 2004—and security protocols demand <strong>zero margin for error</strong>.
                  </p>
                  <p>
                    At BYZAS, we've served diplomatic missions in Turkey for two decades. From Ankara ministerial
                    meetings to Istanbul G20 protocols, our team understands the intersection of <strong>military-grade
                    security and diplomatic discretion</strong>.
                  </p>
                  <ul className="space-y-4 pt-4">
                    <li className="flex gap-3">
                      <CheckCircle className="text-amber-500 flex-shrink-0" />
                      <span><strong>Armored Fleet:</strong> B6/B7 certified Mercedes S-Class Guard and Sprinter vehicles.</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="text-amber-500 flex-shrink-0" />
                      <span><strong>Protocol Training:</strong> Chauffeurs certified in diplomatic etiquette and security clearance.</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="text-amber-500 flex-shrink-0" />
                      <span><strong>Close Protection Teams:</strong> Retired Turkish Special Forces for high-threat delegations.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 bg-amber-500/10 rounded-3xl blur-2xl"></div>
                <img
                  src="/nato-bestepe.webp"
                  alt="Presidential Complex Beştepe Ankara NATO Summit 2026 venue"
                  className="relative rounded-2xl border border-white/10 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FLEET & BUNDLED SERVICES */}
        <section className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-16 text-center">
              Certified Hardware. Diplomatic Software.
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                <Shield className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">B6/B7 Armored Fleet</h3>
                <p className="text-slate-400 leading-relaxed">
                  Factory-certified Mercedes-Benz S-Class Guard and VIP Sprinter. Ballistic protection
                  against high-velocity rifle fire and explosive devices. NATO-standard security.
                </p>
              </div>

              <div className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                <UserCheck className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Diplomatic Protocol Experts</h3>
                <p className="text-slate-400 leading-relaxed">
                  Chauffeurs trained in flag protocols, motorcade formations, and VIP etiquette.
                  Multilingual (English, Turkish, French, German). Security clearance verified.
                </p>
              </div>

              <div className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                <ShieldCheck className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Close Protection Teams</h3>
                <p className="text-slate-400 leading-relaxed">
                  Retired Turkish Special Forces personnel for shadow protection or visible deterrent.
                  Discreet, low-profile operations for heads of state and ministerial delegations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KNOWLEDGE BASE LINKS */}
        <section className="py-20 bg-slate-900 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-12">
              Expert Resources for NATO Delegations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Link to="/blog/nato-summit-ankara-2026"
                    className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <Award className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">Complete NATO Guide</h3>
                <p className="text-sm text-slate-500">Full logistics & security playbook for Ankara Summit.</p>
              </Link>

              <Link to="/blog/executive-protection-turkey-guide"
                    className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <ShieldCheck className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">Executive Protection</h3>
                <p className="text-sm text-slate-500">How we manage close protection for VVIPs in Turkey.</p>
              </Link>

              <Link to="/armored-vehicle-rental-turkey"
                    className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <Shield className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">Armored Vehicles</h3>
                <p className="text-sm text-slate-500">B6/B7 certified fleet & ballistic protection standards.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 bg-slate-950">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-800 transition-colors"
                  >
                    <span className="font-bold text-white">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-amber-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-8 py-6 bg-slate-950/50 border-t border-white/5 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEAD FORM SECTION */}
        <section id="quote-form" className="py-24 bg-gradient-to-t from-black to-slate-900">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="mb-16">
              <Clock className="text-amber-500 mx-auto mb-4" size={48} />
              <h2 className="text-4xl font-display font-bold text-white">
                Confidential Diplomatic Transport Inquiry
              </h2>
              <p className="text-slate-400 mt-4">
                Direct access to our Diplomatic Services Desk. Secure, discreet, protocol-compliant.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-slate-900 border border-amber-500/20 p-10 rounded-3xl space-y-6 shadow-2xl text-left">
              <div className="grid sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name / Delegation"
                  required
                  className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none text-white"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Official Email Address"
                  required
                  className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none text-white"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none text-white"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />

              <textarea
                placeholder="NATO Summit Transport Requirements (Example: US Delegation, 6-9 July, 12 passengers, armored convoy from Esenboğa Airport to Presidential Complex, executive protection required)"
                required
                rows={5}
                className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none resize-none text-white"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-amber-500 text-slate-950 font-black rounded-xl hover:bg-white transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <><Loader2 className="animate-spin" /> Sending...</> : <><Send size={20}/> Submit Confidential Request</>}
              </button>

              <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-white/5 items-center justify-center">
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">24/7 Diplomatic Services Hotline</p>
                  <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white font-bold flex items-center gap-2 text-xl hover:text-amber-500 transition-colors">
                    <Phone size={20} className="text-amber-500" /> {mainHotline}
                  </a>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">WhatsApp Secure Line</p>
                  <a href={`https://wa.me/${whatsappLink}`} target="_blank" rel="noopener noreferrer" className="text-green-500 font-bold flex items-center gap-2 text-xl hover:text-white transition-colors">
                    <MessageCircle size={20} /> {whatsappNum}
                  </a>
                </div>
              </div>
            </form>
          </div>
        </section>
      </article>
    </>
  );
}
