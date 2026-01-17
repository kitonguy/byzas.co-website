import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Award,
  Clock,
  CheckCircle,
  ChevronDown,
  Send,
  Loader2,
  ShieldCheck,
  Phone,
  MessageCircle,
  UserCheck,
  Plane
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import SchemaMarkup from '../components/Shared/SchemaMarkup';

export default function UEFAFinalTransfer() {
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
          service: 'UEFA Europa League Final 2026 Transfer',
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
      toast.success('Thank you! Your UEFA Final transfer inquiry has been sent to our team.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('❌ Form submission error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Submission failed. Please contact our 24/7 hotline.');
      } else {
        toast.error('Submission failed. Please contact our 24/7 hotline.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      question: 'When and where is the 2026 UEFA Europa League Final?',
      answer: 'The UEFA Europa League Final will be held on 20 May 2026 at Beşiktaş Stadium in Istanbul, Turkey. UEFA officially confirmed the venue on 22 May 2024. The stadium capacity is 42,590.',
    },
    {
      question: 'Can I book a return trip after the UEFA Final?',
      answer: 'Yes. Round-trip bookings include post-match standby. Your chauffeur monitors match timing via UEFA app and positions the vehicle at VIP exits 10 minutes before final whistle. No rush, no stress.',
    },
    {
      question: 'Do you provide airport transfers for UEFA Final visitors?',
      answer: 'Absolutely. We offer seamless IST (Istanbul Airport) and SAW (Sabiha Gökçen) pickup with flight monitoring. Land, clear customs, and your chauffeur is waiting with name board. Direct stadium transfer included.',
    },
    {
      question: 'What happens if the match goes to extra time or penalties?',
      answer: 'No extra charges. Our operations center tracks live match status and adjusts pickup timing automatically. Your chauffeur waits as long as needed—it\'s included in the service.',
    },
    {
      question: 'How far in advance should I book for the UEFA Final?',
      answer: 'We recommend booking at minimum 2-3 weeks ahead. VIP transfers for major UEFA events typically sell out 30+ days before match day. Priority reservations: +90 543 480 8877 or WhatsApp +90 533 226 2326.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'When and where is the 2026 UEFA Europa League Final?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'The UEFA Europa League Final will be held on 20 May 2026 at Beşiktaş Stadium in Istanbul, Turkey. UEFA officially confirmed the venue on 22 May 2024. The stadium capacity is 42,590.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Can I book a return trip after the UEFA Final?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes. Round-trip bookings include post-match standby. Your chauffeur monitors match timing via UEFA app and positions the vehicle at VIP exits 10 minutes before final whistle. No rush, no stress.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Do you provide airport transfers for UEFA Final visitors?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Absolutely. We offer seamless IST (Istanbul Airport) and SAW (Sabiha Gökçen) pickup with flight monitoring. Land, clear customs, and your chauffeur is waiting with name board. Direct stadium transfer included.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What happens if the match goes to extra time or penalties?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'No extra charges. Our operations center tracks live match status and adjusts pickup timing automatically. Your chauffeur waits as long as needed—it\'s included in the service.'
        }
      },
      {
        '@type': 'Question',
        'name': 'How far in advance should I book for the UEFA Final?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'We recommend booking at minimum 2-3 weeks ahead. VIP transfers for major UEFA events typically sell out 30+ days before match day. Priority reservations: +90 543 480 8877 or WhatsApp +90 533 226 2326.'
        }
      }
    ]
  };

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/uefa-europa-league-final-2026-istanbul-vip-transfer/#service',
        'name': 'BYZAS UEFA Europa League Final 2026 VIP Transfer',
        'description': 'Premium chauffeur-driven VIP transfer service specifically for attendees of the UEFA Europa League Final 2026 at Beşiktaş Stadium, Istanbul. Mercedes V-Class luxury transport with UEFA-accredited drivers.',
        'url': 'https://byzas.co/uefa-europa-league-final-2026-istanbul-vip-transfer',
        'image': 'https://byzas.co/besiktas-park-stadium.webp',
        'telephone': '+90 543 480 8877',
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'TR',
          'addressLocality': 'Istanbul'
        },
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': '+90 543 480 8877', 'contactType': 'reservations' },
          { '@type': 'ContactPoint', 'telephone': '+90 533 226 2326', 'contactType': 'customer service' }
        ],
        'areaServed': ['Istanbul', 'Beşiktaş'],
        'priceRange': '$$$'
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>UEFA Final 2026 VIP Transfer Istanbul | BYZAS Beşiktaş</title>
        <meta
          name="description"
          content="UEFA Europa League Final 2026 VIP transfers to Beşiktaş Stadium (20 May). Mercedes V-Class luxury transport with UEFA-accredited chauffeurs."
        />
        <link rel="canonical" href="https://byzas.co/uefa-europa-league-final-2026-istanbul-vip-transfer" />
        
        <meta property="og:title" content="UEFA Europa League Final 2026 VIP Transfer Istanbul | BYZAS" />
        <meta property="og:description" content="Premium Mercedes V-Class VIP transfers to UEFA Europa League Final 2026 at Beşiktaş Stadium. Book your luxury matchday transport." />
        <meta property="og:url" content="https://byzas.co/uefa-europa-league-final-2026-istanbul-vip-transfer" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://byzas.co/besiktas-park-stadium.webp" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="UEFA Europa League Final 2026 VIP Transfer Istanbul" />
        <meta name="twitter:description" content="Premium VIP transfers to UEFA Europa League Final 2026 at Beşiktaş Stadium." />
        <meta name="twitter:image" content="https://byzas.co/besiktas-park-stadium.webp" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <SchemaMarkup schema={faqSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'UEFA Final Transfer', url: 'https://byzas.co/uefa-europa-league-final-2026-istanbul-vip-transfer' }
      ]} />
      <Toaster position="top-right" />

      <article className="min-h-screen bg-slate-950 text-slate-200">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-24 overflow-hidden border-b border-amber-500/10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjE1LDAsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>

          <div className="absolute inset-0 opacity-30">
            <img
              src="/besiktas-park-stadium.webp"
              alt="Beşiktaş Stadium UEFA Europa League Final 2026"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <Award className="h-10 w-10 text-amber-500" />
              <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs">
                UEFA Europa League Final 2026 | 20 May | Beşiktaş Stadium
              </span>
            </div>

            <header className="max-w-5xl mx-auto">
              <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                European Glory Awaits: <span className="text-amber-500">UEFA Final VIP Transfer</span> Istanbul
              </h1>

              <p className="text-xl md:text-2xl text-slate-400 mb-10 font-light leading-relaxed">
                Seamless luxury transport to the UEFA Europa League Final at Beşiktaş Stadium, 20 May 2026.
                Mercedes V-Class excellence for European football's biggest night.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                <a href="#quote-form" className="px-10 py-5 bg-amber-500 text-slate-950 font-black rounded-xl hover:bg-white transition-all shadow-2xl">
                  Request Transfer Quote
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
                  Precision Meets Passion: The BYZAS UEFA Standard
                </h2>
                <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                  <p>
                    The 2026 UEFA Europa League Final at Beşiktaş Stadium will draw 42,000+ fans from across Europe.
                    This isn't just another match—it's a logistical challenge requiring <strong>military precision and local expertise</strong>.
                  </p>
                  <p>
                    At BYZAS, we don't just drive you to the stadium. We orchestrate your entire matchday experience.
                    From flight monitoring at IST/SAW to UEFA-accredited VIP exit coordination, our chauffeurs are trained
                    for high-stakes European events.
                  </p>
                  <ul className="space-y-4 pt-4">
                    <li className="flex gap-3">
                      <CheckCircle className="text-amber-500 flex-shrink-0" />
                      <span><strong>Route Intelligence:</strong> Real-time traffic monitoring during UEFA protocols.</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="text-amber-500 flex-shrink-0" />
                      <span><strong>VIP Access:</strong> Accredited drop-off at Beşiktaş Stadium corporate entrances.</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="text-amber-500 flex-shrink-0" />
                      <span><strong>Post-Match Extraction:</strong> Private corridors while 42,000 fans queue for taxis.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 bg-amber-500/10 rounded-3xl blur-2xl"></div>
                <img
                  src="/uefa-transportation-logistics.webp"
                  alt="Mercedes V-Class VIP transfer for UEFA Europa League Final Istanbul"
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
              Certified Hardware. Professional Software.
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                <Award className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Mercedes V-Class VIP</h3>
                <p className="text-slate-400 leading-relaxed">
                  Premium 7-seat luxury van with leather interiors, Wi-Fi, and champagne service.
                  The official chariot for UEFA corporate hospitality guests.
                </p>
              </div>

              <div className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                <UserCheck className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">UEFA-Accredited Chauffeurs</h3>
                <p className="text-slate-400 leading-relaxed">
                  Multilingual professionals (English, Turkish, Arabic) trained for high-profile
                  European events. Stadium access credentials included.
                </p>
              </div>

              <div className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                <Clock className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">24/7 Match Operations</h3>
                <p className="text-slate-400 leading-relaxed">
                  Dedicated ops center tracking flight delays, match timing, and Istanbul traffic.
                  Your chauffeur adapts in real-time—no surprises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KNOWLEDGE BASE LINKS */}
        <section className="py-20 bg-slate-900 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-12">
              Expert Resources for UEFA Final Visitors
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Link to="/blog/uefa-europa-league-final-2026-istanbul-vip-transport"
                    className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <Award className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">Complete UEFA Guide</h3>
                <p className="text-sm text-slate-500">Full logistics playbook for the 2026 Final.</p>
              </Link>

              <Link to="/blog/vip-airport-transfers-istanbul-guide"
                    className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <Plane className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">IST Airport Guide</h3>
                <p className="text-sm text-slate-500">Seamless airport-to-stadium transfers.</p>
              </Link>

              <Link to="/services"
                    className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <ShieldCheck className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">All VIP Services</h3>
                <p className="text-sm text-slate-500">Executive protection, armored vehicles, more.</p>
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
                Request Your Transfer Quote
              </h2>
              <p className="text-slate-400 mt-4">
                Direct access to our VIP Operations Center. Transportation service only - match tickets not included.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-slate-900 border border-amber-500/20 p-10 rounded-3xl space-y-6 shadow-2xl text-left">
              <div className="grid sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none text-white"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email Address"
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
                placeholder="UEFA Final Transfer Details (Example: Arriving IST 19 May, 4 passengers, need round-trip to Beşiktaş Stadium on 20 May, departing 21 May)"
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
                {isSubmitting ? <><Loader2 className="animate-spin" /> Sending...</> : <><Send size={20}/> Request Transfer Quote</>}
              </button>

              <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-white/5 items-center justify-center">
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">24/7 UEFA Operations Hotline</p>
                  <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white font-bold flex items-center gap-2 text-xl hover:text-amber-500 transition-colors">
                    <Phone size={20} className="text-amber-500" /> {mainHotline}
                  </a>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">WhatsApp Reservations</p>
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
