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
  ArrowRight,
  UserCheck // Yeni ikon: Koruma vurgusu için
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

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('message', formData.message);
      formDataToSend.append('source', `Armored Vehicle Rental - ${window.location.pathname}`);

      const response = await fetch('https://script.google.com/a/macros/chauffeurdrive.info/s/AKfycby-OerwNQTxDhNk161F82E0LBTkSwpJoHETiOknTPbewsXjtkbXKcgRDbF9oNvO02z_/exec', {
        method: 'POST',
        body: formDataToSend,
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      toast.success('Secure inquiry submitted successfully.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Submission failed. Please contact our 24/7 secure hotline.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      question: 'Do your armored vehicle rentals include executive protection personnel?',
      answer: 'BYZAS specializes in bundled secure logistics. While we provide armored vehicles with specialized security drivers, we highly recommend our Close Protection Teams (CPT) consisting of retired Turkish Special Forces for a complete security circle.',
    },
    {
      question: 'What is the certification level of your armored fleet?',
      answer: 'Our Mercedes-Benz S-Class Guard and VIP Sprinter fleet meets CEN B6/B7 and VR7/VR9 international standards, providing protection against high-velocity rifle fire and explosive devices.',
    },
    {
      question: 'Can you provide armed or unarmed close protection in Turkey?',
      answer: 'Yes. Depending on the threat assessment and legal requirements of the mission, we provide licensed Close Protection Officers who are experts in discreet, low-profile or high-deterrent security operations.',
    }
  ];

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/armored-vehicle-rental-turkey/#service',
        'name': 'BYZAS Secure Logistics & Executive Protection',
        'description': 'Integrated armored vehicle rental and executive protection services in Turkey. B6/B7 certified Mercedes fleet with Special Forces personnel.',
        'url': 'https://byzas.co/armored-vehicle-rental-turkey',
        'telephone': mainHotline,
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': mainHotline, 'contactType': 'secure operations' },
          { '@type': 'ContactPoint', 'telephone': whatsappNum, 'contactType': 'reservations' }
        ],
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Antalya'],
        'priceRange': '$$$'
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Armored Vehicle Rental & Executive Protection Turkey | BYZAS Secure</title>
        <meta name="description" content="Integrated security solutions in Turkey: B6/B7 Armored Mercedes S-Class rental bundled with retired Special Forces executive protection teams. Secure logistics for diplomats and VVIPs." />
        <link rel="canonical" href="https://byzas.co/armored-vehicle-rental-turkey" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <BreadcrumbSchema items={[{ name: 'Home', url: 'https://byzas.co' }, { name: 'Armored Rental & Security', url: 'https://byzas.co/armored-vehicle-rental-turkey' }]} />
      <Toaster position="top-right" />

      <article className="min-h-screen bg-slate-950 text-slate-200">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-24 overflow-hidden border-b border-amber-500/10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjE1LDAsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <ShieldCheck className="h-10 w-10 text-amber-500" />
              <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs">Secure Logistics & Elite Protection</span>
            </div>
            <header className="max-w-5xl mx-auto">
              <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                Fortress on Wheels: <span className="text-amber-500">Armored Fleet & Close Protection</span> Turkey
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 mb-10 font-light leading-relaxed">
                Combining military-grade B6/VR7 certified armored vehicles with Turkey's elite security professionals for uncompromising safety.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a href="#quote-form" className="px-10 py-5 bg-amber-500 text-slate-950 font-black rounded-xl hover:bg-white transition-all shadow-2xl">Request Integrated Security Plan</a>
              </div>
            </header>
          </div>
        </section>

        {/* THE SYNERGY SECTION (Kesişim Noktası) */}
        <section className="py-24 bg-slate-900 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold text-white mb-8">Armor Meets Expertise: The BYZAS Standard</h2>
                <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                  <p>
                    A high-ballistic vehicle is only one part of the security equation. True protection comes from the **synergy between certified hardware and human intelligence**. 
                  </p>
                  <p>
                    At BYZAS, we don't just provide an armored Mercedes; we provide a complete **Secure Logistics Environment**. Our missions are staffed by retired Turkish Special Forces personnel who understand threat detection, counter-surveillance, and emergency extraction protocols.
                  </p>
                  <ul className="space-y-4 pt-4">
                    <li className="flex gap-3"><UserCheck className="text-amber-500 flex-shrink-0" /> <span>**Tactical Planning:** Every route is assessed for risks before arrival.</span></li>
                    <li className="flex gap-3"><UserCheck className="text-amber-500 flex-shrink-0" /> <span>**Elite Personnel:** Close protection officers with Special Forces backgrounds.</span></li>
                    <li className="flex gap-3"><UserCheck className="text-amber-500 flex-shrink-0" /> <span>**Real-time Intelligence:** Constant coordination with our 24/7 ops center.</span></li>
                  </ul>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-amber-500/10 rounded-3xl blur-2xl"></div>
                <img src="/hourly-chauffeur.webp" alt="Executive Protection Turkey with Armored Vehicle" className="relative rounded-2xl border border-white/10 shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* FLEET & BUNDLED SERVICES */}
        <section className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold text-white mb-16 text-center">Certified Hardware. Professional Software.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  t: "B6/B7 Armored Mercedes S-Class", 
                  d: "The ultimate executive shield. Factory-integrated protective cells for C-level and diplomatic transport.",
                  i: Shield 
                },
                { 
                  t: "Executive Protection Teams", 
                  d: "Retired Special Forces personnel providing discreet shadow protection or visible deterrent presence.",
                  i: ShieldCheck 
                },
                { 
                  t: "Armored VIP Sprinter", 
                  d: "Secure group transportation for delegations and corporate teams requiring ballistic protection.",
                  i: Award 
                }
              ].map((item, i) => (
                <div key={i} className="p-10 bg-slate-900 border border-amber-500/10 rounded-2xl group hover:border-amber-500/40 transition-all">
                  <item.i className="h-12 w-12 text-amber-500 mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-4">{item.t}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KNOWLEDGE BASE LINKS */}
        <section className="py-20 bg-slate-900 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-12">Expert Security Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Link to="/blog/executive-protection-turkey-guide" className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <ShieldCheck className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">EP Strategy Guide</h3>
                <p className="text-sm text-slate-500">How we manage close protection in Turkey's urban centers.</p>
              </Link>
              <Link to="/blog/armored-vehicle-rental-turkey-complete-security-guide" className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <Shield className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">Ballistic Standards</h3>
                <p className="text-sm text-slate-500">Deep dive into B6/B7 and VR7/VR9 protection levels.</p>
              </Link>
              <Link to="/services" className="p-8 bg-slate-950 rounded-2xl border border-white/5 hover:border-amber-500 transition-all">
                <Award className="text-amber-500 mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-2">Secure Logistics</h3>
                <p className="text-sm text-slate-500">Full portfolio of VIP transport and protection services.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 bg-slate-950">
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
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="mb-16">
              <Clock className="text-amber-500 mx-auto mb-4" />
              <h2 className="text-4xl font-display font-bold text-white">Confidential Security Inquiry</h2>
              <p className="text-slate-400 mt-4">Direct access to our Secure Operations Center. 24-hour response time.</p>
            </div>
            <form onSubmit={handleSubmit} className="bg-slate-900 border border-amber-500/20 p-10 rounded-3xl space-y-6 shadow-2xl text-left">
              <div className="grid sm:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name / Company" required className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input type="email" placeholder="Email Address" required className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <input type="tel" placeholder="Phone Number" required className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none text-white" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              <textarea placeholder="Please describe travel dates, threat profile, and passenger details..." required rows={5} className="w-full p-4 bg-slate-950 border border-white/10 rounded-xl focus:border-amber-500 outline-none resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              
              <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-amber-500 text-slate-950 font-black rounded-xl hover:bg-white transition-all shadow-xl flex items-center justify-center gap-3">
                {isSubmitting ? <Loader2 className="animate-spin" /> : <><Send size={20}/> Submit Secure Request</>}
              </button>
              
              <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-white/5 items-center justify-center">
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">24/7 Secure Hotline</p>
                  <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white font-bold flex items-center gap-2 text-xl hover:text-amber-500 transition-colors"><Phone size={20} className="text-amber-500" /> {mainHotline}</a>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">WhatsApp Reservation Desk</p>
                  <a href={`https://wa.me/${whatsappLink}`} className="text-green-500 font-bold flex items-center gap-2 text-xl hover:text-white transition-colors"><MessageCircle size={20} /> {whatsappNum}</a>
                </div>
              </div>
            </form>
          </div>
        </section>
      </article>
    </>
  );
}