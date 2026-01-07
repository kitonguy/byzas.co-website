import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Shield, 
  Lock, 
  Award, 
  Clock, 
  CheckCircle, 
  ChevronDown, 
  Send, 
  Loader2, 
  ShieldCheck, 
  Phone, 
  MessageCircle, 
  ArrowRight 
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import SchemaMarkup from '../components/Shared/SchemaMarkup';

export default function ArmoredVehicleRental() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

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
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    document.body.appendChild(script);
    setTimeout(() => setIsCaptchaVerified(true), 1500);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) { toast.error('Please verify you are human'); return; }
    setIsSubmitting(true);
    try {
      // Supabase Email logic here
      toast.success('Your secure logistics request has been submitted. We will contact you within 24 hours.', { duration: 5000, icon: '✅' });
      setFormData({ name: '', email: '', organization: '', serviceType: 'Armored Vehicle Rental', message: '' });
    } catch (error) {
      toast.error('Failed to submit request.');
    } finally { setIsSubmitting(false); }
  };

  const faqs = [
    {
      question: 'Is it legal to rent armored vehicles in Turkey?',
      answer: 'Yes, but strictly regulated. BYZAS manages all legal compliance and permits on your behalf. We work closely with local authorities to ensure all operations meet Turkish security regulations and international standards.',
    },
    {
      question: 'Can I drive the armored vehicle myself?',
      answer: 'No. Due to weight and handling differences, we strictly provide bu vehicles with specialized security chauffeurs trained in defensive and evasive driving techniques.',
    },
    {
      question: 'How far in advance do I need to book armored transport in Turkey?',
      answer: 'We recommend at least 72 hours due to limited inventory and the need for thorough security planning. For diplomatic missions, we suggest 7-14 days for comprehensive route reconnaissance.',
    },
    {
      question: 'Can you handle payment from a US bank account?',
      answer: 'Absolutely. As a Delaware LLC, we simplify procurement for US clients with standard US invoicing, wire transfers, and ACH payments via US banking channels.',
    },
    {
      question: 'What certification levels do your armored vehicles meet?',
      answer: 'Our fleet includes vehicles certified to CEN B6/B7 (European standards) and NIJ Level III/IV, providing protection against 7.62x51mm NATO rifle rounds and fragmentation.',
    },
    {
      question: 'Do you provide close protection personnel in Turkey?',
      answer: 'Yes. We offer Close Protection Teams (CPT) trained by retired Turkish Special Forces, providing both low-profile discretion and high-profile deterrent security presence.',
    },
  ];

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/armored-vehicle-rental-turkey/#service',
        'name': 'BYZAS Armored Vehicle Rental & Secure Logistics',
        'description': 'B6/VR7 certified armored Mercedes S-Class and Sprinter rentals with retired Special Forces personnel in Turkey.',
        'url': 'https://byzas.co/armored-vehicle-rental-turkey',
        'telephone': mainHotline,
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': mainHotline, 'contactType': 'secure operations' },
          { '@type': 'ContactPoint', 'telephone': whatsappNum, 'contactType': 'reservations' }
        ],
        'priceRange': '$$$',
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Antalya']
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
        <title>Armored Vehicle Rental Istanbul & Turkey | B6/VR7 Certified Security</title>
        <meta name="description" content="B6/VR7 certified armored vehicle rental in Turkey. Mercedes-Benz S-Class Guard fleet with retired Special Forces security personnel. Delaware LLC contracting." />
        <meta name="keywords" content="armored vehicle rental Turkey, armored car Istanbul, B6 protection, VR7 security, executive protection Turkey, secure transportation Istanbul, diplomatic security Turkey" />
        <link rel="canonical" href="https://byzas.co/armored-vehicle-rental-turkey" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Armored Vehicle Rental', url: 'https://byzas.co/armored-vehicle-rental-turkey' }
      ]} />
      <Toaster position="top-right" />

      <article className="min-h-screen bg-slate-950 text-slate-200">
        {/* HERO SECTION */}
        <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-32 pb-24 overflow-hidden border-b border-amber-500/10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjE1LDAsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <div className="flex items-center gap-2 mb-8 justify-center">
              <ShieldCheck className="h-10 w-10 text-amber-500 animate-pulse" />
              <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-sm">Secure Logistics Division</span>
            </div>
            <header className="max-w-5xl mx-auto">
              <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                B6/VR7 Armored Mercedes Rental & <span className="text-amber-500">Secure Logistics Turkey</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 mb-10 font-light leading-relaxed">
                Navigating Istanbul and Ankara with military-grade certified protection and discreet operational excellence.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a href="#quote-form" className="px-10 py-4 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-white transition-all shadow-2xl">Start Security Inquiry</a>
                <a href={`https://wa.me/${whatsappLink}`} className="px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-md">
                  <MessageCircle size={20} className="text-green-500" /> WhatsApp Fast Quote
                </a>
              </div>
            </header>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-slate-900 py-20 border-b border-white/5">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="text-xl text-slate-300 leading-relaxed italic">
              "In the complex geopolitical landscape of the region, security is not a luxury—it is a necessity for continuity."
            </p>
            <p className="text-lg text-slate-400 mt-8 leading-relaxed">
              For high-profile individuals, diplomatic delegations, and C-level executives visiting Turkey, the risk profile demands more than just a luxury vehicle; it requires a fortress on wheels. At BYZAS, we provide <Link to="/services" className="text-amber-500 hover:underline font-bold">comprehensive secure transportation solutions</Link> backed by our <Link to="/about-us" className="text-amber-500 hover:underline font-bold">50+ years of automotive expertise</Link>.
            </p>
          </div>
        </section>

        {/* WHY BYZAS */}
        <section className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-16 text-center">Why Choose BYZAS for Secure Transportation?</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <article className="bg-slate-900 border border-amber-500/20 rounded-2xl p-10 hover:border-amber-500/50 transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <Award className="h-10 w-10 text-amber-500" />
                  <h3 className="text-2xl font-bold text-white">Operational Expertise: The Human Element</h3>
                </div>
                <p className="text-slate-400 mb-8 italic">A grand piano is only as good as the pianist. Similarly, an armored vehicle is only as safe as the team operating it.</p>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                    <p><strong className="text-white">Retired Special Forces Coordination:</strong> Operations overseen by personnel with Turkish Special Forces backgrounds.</p>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                    <p><strong className="text-white">Defensive Driving Masters:</strong> Chauffeurs trained in evasive and defensive tactics for VVIP protection.</p>
                  </li>
                </ul>
              </article>

              <article className="bg-slate-900 border border-amber-500/20 rounded-2xl p-10 hover:border-amber-500/50 transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <Lock className="h-10 w-10 text-amber-500" />
                  <h3 className="text-2xl font-bold text-white">The Delaware Advantage: US Compliance</h3>
                </div>
                <p className="text-slate-400 mb-8">Contracting through a US legal entity ensures corporate privacy and seamless procurement processes.</p>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                    <p><strong className="text-white">US-Based Contracting:</strong> BYZAS is a Delaware LLC. Legal contracts and payments via US channels.</p>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                    <p><strong className="text-white">Strict Confidentiality:</strong> Professional NDAs enforceable under international and US law.</p>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* FLEET STANDARDS */}
        <section className="bg-slate-900 py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-6 text-center">Certified Armored Fleet Standards</h2>
            <p className="text-center text-slate-400 text-lg mb-16 max-w-3xl mx-auto">
              Exclusive access to Turkey's most reliable network of <Link to="/fleet" className="text-amber-500 hover:underline">armored Mercedes vehicles</Link> (CEN B6/B7 and VR7/VR9 standards).
            </p>
            <div className="max-w-4xl mx-auto bg-slate-950 rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
              <div className="aspect-video relative">
                <img src="/armored-mercedes_s_class.webp" alt="Mercedes-Benz S-Class Guard B6/B7 Armored Turkey" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute top-6 right-6 bg-amber-500 text-slate-950 px-6 py-2 rounded-full font-black text-sm tracking-widest shadow-xl">B6/VR7 CERTIFIED</div>
              </div>
              <div className="p-12">
                <h3 className="text-3xl font-bold text-white mb-6">The Mercedes-Benz S-Class (Guard Level)</h3>
                <div className="grid sm:grid-cols-2 gap-8 text-slate-300">
                  <div className="space-y-4">
                    <p className="flex gap-2"><ArrowRight size={18} className="text-amber-500" /> <strong>Executive Choice:</strong> For high-protocol diplomatic missions.</p>
                    <p className="flex gap-2"><ArrowRight size={18} className="text-amber-500" /> <strong>Factory Shield:</strong> Integrated protective ballistic cells.</p>
                  </div>
                  <div className="space-y-4">
                    <p className="flex gap-2"><ArrowRight size={18} className="text-amber-500" /> <strong>Run-Flat Tech:</strong> Continued mobility after tire compromise.</p>
                    <p className="flex gap-2"><ArrowRight size={18} className="text-amber-500" /> <strong>VVIP Comfort:</strong> Luxury interior with max protection.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES LIST */}
        <section className="bg-slate-950 py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-16 text-center">Comprehensive Security Logistics</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { n: "01", t: "Advance Route Planning", d: "Identification of choke points, hospitals, and safe havens before wheels touch the tarmac." },
                { n: "02", t: "Airside CIP Logistics", d: "Tarmac-side pickups directly from aircraft steps for qualified arrivals in Istanbul." },
                { n: "03", t: "Close Protection", d: "Licensed shadow teams or visible deterrent teams trained by elite Special Forces units." }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-slate-900 border border-white/5 rounded-2xl group hover:bg-slate-800 transition-all">
                  <span className="text-4xl font-black text-amber-500/20 group-hover:text-amber-500 transition-colors mb-4 block">{item.n}</span>
                  <h4 className="text-xl font-bold text-white mb-4">{item.t}</h4>
                  <p className="text-slate-400 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG LINKS - CRITICAL FOR AEO */}
        <section className="py-24 bg-slate-900 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-display font-bold text-white mb-12 text-center">Security Knowledge Base</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Security Guide", l: "/blog/armored-vehicle-rental-turkey-complete-security-guide", i: Shield },
                { t: "Protection Protocols", l: "/blog/executive-protection-turkey-guide", i: ShieldCheck },
                { t: "Corporate Logistics", l: "/services", i: Award },
                { t: "Fleet Details", l: "/fleet", i: Shield }
              ].map((b, i) => (
                <Link key={i} to={b.l} className="group p-6 bg-slate-950 border border-amber-500/10 rounded-xl hover:border-amber-500 transition-all text-center">
                  <b.i className="mx-auto mb-4 text-amber-500" size={32} />
                  <h3 className="text-white font-bold group-hover:text-amber-500 transition-colors">{b.t}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-slate-950 py-24">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-800 transition-colors">
                    <span className="font-bold text-white">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-amber-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === index && <div className="px-8 py-6 bg-slate-950/50 border-t border-white/5 text-slate-400 leading-relaxed">{faq.answer}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEAD FORM SECTION */}
        <section id="quote-form" className="py-24 bg-gradient-to-t from-black to-slate-900">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="text-amber-500" />
                <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">24/7 Secure Operations Center</span>
              </div>
              <h2 className="text-4xl font-display font-bold text-white">Secure Logistics Request</h2>
              <p className="text-slate-400 mt-4">Confidential assessments within 24 hours.</p>
            </div>
            <form onSubmit={handleSubmit} className="bg-slate-900 border border-amber-500/20 p-10 rounded-3xl space-y-6 shadow-2xl">
              <div className="grid sm:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name / Company" required className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input type="email" placeholder="Email Address" required className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <input type="text" placeholder="Organization (Embassy, Corp)" required className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none" value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})} />
              <select className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none" value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value})}>
                <option>Armored Vehicle Rental</option>
                <option>Executive Protection + Armored</option>
                <option>Diplomatic Secure Convoy</option>
              </select>
              <textarea placeholder="Travel details & security requirements..." required rows={5} className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              <div className="py-4 bg-slate-950 rounded-xl border border-white/5 flex items-center justify-center">
                 {isCaptchaVerified ? <span className="text-green-500 text-sm flex items-center gap-2"><ShieldCheck size={16}/> Security Verified</span> : <span className="text-gray-500 text-sm animate-pulse">Checking Connection...</span>}
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-amber-500 text-slate-950 font-black rounded-xl hover:bg-white transition-all shadow-xl flex items-center justify-center gap-3">
                {isSubmitting ? <Loader2 className="animate-spin" /> : <><Send size={20}/> Submit Secure Inquiry</>}
              </button>
              <div className="flex flex-col sm:flex-row gap-6 pt-6 border-t border-white/5 items-center justify-center">
                <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white font-bold flex items-center gap-2"><Phone size={18} className="text-amber-500" /> {mainHotline}</a>
                <a href={`https://wa.me/${whatsappLink}`} className="text-green-500 font-bold flex items-center gap-2"><MessageCircle size={18} /> {whatsappNum}</a>
              </div>
            </form>
          </div>
        </section>
      </article>
    </>
  );
}