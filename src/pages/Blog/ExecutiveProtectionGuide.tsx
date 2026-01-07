import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, MessageCircle, ShieldCheck, Award, Clock, Calendar, User, Shield, Lock, CheckCircle } from 'lucide-react';
import SchemaMarkup from '../../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../../components/BreadcrumbSchema';

export default function ExecutiveProtectionGuide() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Sticky TOC Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('h2[id], h3[id]');
      const navLinks = document.querySelectorAll('.sidebar-toc a');
      let currentSection = '';
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 120) {
          currentSection = section.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.remove('text-brushed-gold', 'border-l-brushed-gold');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('text-brushed-gold', 'border-l-brushed-gold');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "https://wa.me/905332262326";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Executive Protection in Turkey: Armed & Unarmed Security Guide",
    "description": "Comprehensive guide to armed and unarmed executive protection in Turkey. Special Forces security, armored vehicles, and legal compliance for VVIPs.",
    "image": "https://byzas.co/executive-protection-hero.webp",
    "author": { "@type": "Person", "name": "Timurhan Camadan" },
    "publisher": { "@type": "Organization", "name": "BYZAS", "logo": "https://byzas.co/logo.png" },
    "datePublished": "2024-11-28"
  };

  return (
    <>
      <Helmet>
        <title>Executive Protection Turkey | Armed & Unarmed VVIP Security | BYZAS</title>
        <meta name="description" content="Professional armed and unarmed executive protection in Turkey. Special Forces trained CPOs, B6/B7 armored Mercedes fleet, and legal security protocols in Istanbul & Ankara." />
        <link rel="canonical" href="https://byzas.co/blog/executive-protection-turkey-guide" />
      </Helmet>

      <SchemaMarkup schema={articleSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Blog', url: 'https://byzas.co/blog' },
        { name: 'Executive Protection Guide', url: 'https://byzas.co/blog/executive-protection-turkey-guide' }
      ]} />

      <article className="bg-[#0A1628] min-h-screen pt-24 pb-20 font-sans text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <header className="mb-12">
            <Link to="/blog" className="text-brushed-gold hover:underline inline-flex items-center gap-2 mb-8 text-sm font-bold uppercase tracking-widest">
               ← Back to Insights
            </Link>
            <div className="relative rounded-2xl overflow-hidden mb-12 shadow-2xl aspect-[21/9]">
              <img src="/executive-protection-hero.webp" alt="Armed Executive Protection Turkey" className="w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent"></div>
            </div>
            <div className="max-w-4xl">
              <span className="bg-brushed-gold text-midnight-blue px-4 py-1 rounded-full text-xs font-black uppercase tracking-tighter mb-6 inline-block">Armed & Unarmed Security</span>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-8">
                Executive Protection in Turkey: Armed & Unarmed VVIP Security
              </h1>
              <div className="flex flex-wrap gap-6 text-gray-500 text-sm border-b border-white/5 pb-8">
                <span className="flex items-center gap-2"><User size={16} className="text-brushed-gold"/> Timurhan Camadan, Founder & CEO</span>
                <span className="flex items-center gap-2"><Calendar size={16} className="text-brushed-gold"/> November 28, 2024</span>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-8">
              
              <div className="bg-white p-8 rounded-2xl mb-12 border-l-8 border-brushed-gold shadow-2xl">
                <h2 className="text-2xl font-display font-bold text-[#0A1628] mb-4">Quick Summary</h2>
                <p className="text-gray-800 leading-relaxed text-lg">
                  BYZAS provides both **armed and unarmed executive protection** in Turkey, fully compliant with **Law No. 5188**. Our team consists of **retired Turkish Special Forces** and elite police officers holding all necessary legal permits for firearm carry and close protection. Whether you require discreet shadow protection or a visible armed deterrent, we coordinate every detail with our 24/7 Secure Operations Center.
                </p>
              </div>

              <section className="prose prose-invert max-w-none space-y-8 text-lg text-gray-300">
                <h2 id="understanding-turkey" className="text-3xl font-display font-bold text-white">Understanding Turkey's Security Landscape</h2>
                <p>High-profile visitors to Turkey often face a complex risk profile that demands professional intervention. While the country is a global hub for business and tourism, geopolitical factors and the high visibility of C-suite executives or diplomats necessitate a "fortress" approach to transit and stay.</p>

                <div className="bg-[#112240] border border-brushed-gold/20 rounded-2xl p-8 my-12 text-center">
                  <h3 className="text-white text-2xl font-bold mb-4">Urgent Security Coordination?</h3>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="bg-brushed-gold text-midnight-blue px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-white transition-all"><Phone size={18}/> {mainHotline}</a>
                    <a href={whatsappLink} className="bg-[#25D366] text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-all"><MessageCircle size={18}/> WhatsApp Desk</a>
                  </div>
                </div>

                <h2 id="armed-vs-unarmed" className="text-3xl font-display font-bold text-white">Armed vs. Unarmed Protection: Making the Right Choice</h2>
                <p>At BYZAS, we assess each mission's threat level to recommend the most effective posture. We provide:</p>
                <ul className="space-y-4 list-none p-0">
                  <li className="flex gap-3"><CheckCircle className="text-brushed-gold flex-shrink-0" /> <span>**Armed Close Protection:** Provided by licensed agents (ex-Special Forces) with valid Turkish firearm permits for high-risk missions.</span></li>
                  <li className="flex gap-3"><CheckCircle className="text-brushed-gold flex-shrink-0" /> <span>**Unarmed Executive Protection:** Focused on discreet situational awareness, threat avoidance, and protocol management.</span></li>
                </ul>

                <h2 id="special-forces" className="text-3xl font-display font-bold text-white">The Special Forces Advantage</h2>
                <p>The core of our Secure Logistics Division is our personnel. By employing **retired Turkish Special Forces (Özel Kuvvetler)**, we ensure that our clients are protected by individuals with NATO-standard tactical training, real-world combat experience, and advanced defensive driving skills.</p>

                <h2 id="faq" className="text-3xl font-display font-bold text-white">Frequently Asked Questions</h2>
                <div className="space-y-8 bg-black/20 p-8 rounded-2xl border border-white/5">
                  <div>
                    <h4 className="text-white font-bold text-xl mb-2">Are your protection agents legally allowed to carry firearms?</h4>
                    <p>Yes. Our armed protection agents are selected from retired elite military or police units and hold all required Turkish legal certifications and personal carry licenses to provide armed security services to VIPs.</p>
                  </div>
                  <div className="pt-6 border-t border-white/5">
                    <h4 className="text-white font-bold text-xl mb-2">How do you coordinate with embassy security teams?</h4>
                    <p>We provide seamless interoperability with foreign government security details, offering local intelligence, secure communications, and tactical support across all major Turkish cities.</p>
                  </div>
                </div>
              </section>

              <div className="mt-20 p-12 rounded-3xl bg-gradient-to-br from-brushed-gold to-[#F4E4A0] text-[#0A1628] text-center shadow-2xl">
                 <h2 className="text-3xl font-display font-bold mb-4">Request a Security Briefing</h2>
                 <p className="text-lg mb-8 font-medium">Confidential threat assessment and integrated security planning for your Turkey visit.</p>
                 <Link to="/contact" className="inline-block bg-[#0A1628] text-brushed-gold px-12 py-5 rounded-2xl font-black text-xl hover:bg-black transition-all shadow-xl">Get a Proposal</Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sidebar-toc sticky top-28 bg-[#112240] p-8 rounded-2xl border border-white/5 shadow-xl">
                <h3 className="text-white font-display font-bold text-xl mb-6 flex items-center gap-2">
                  <Award className="text-brushed-gold" size={20}/> Contents
                </h3>
                <nav className="flex flex-col gap-1">
                  {[
                    { id: "understanding-turkey", t: "Security Landscape" },
                    { id: "armed-vs-unarmed", t: "Armed vs Unarmed" },
                    { id: "special-forces", t: "Special Forces Personnel" },
                    { id: "faq", t: "Legal & Firearms FAQ" }
                  ].map((item) => (
                    <a key={item.id} href={`#${item.id}`} className="py-2 text-sm text-gray-400 hover:text-brushed-gold border-l-2 border-transparent pl-4 transition-all">{item.t}</a>
                  ))}
                </nav>
                <div className="mt-10 pt-10 border-t border-white/5">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-4 tracking-widest">Fleet & Armor</p>
                  <Link to="/armored-vehicle-rental-turkey" className="group flex items-center gap-4 bg-black/30 p-4 rounded-xl border border-white/5">
                    <div className="w-10 h-10 bg-brushed-gold/10 rounded-lg flex items-center justify-center"><Lock className="text-brushed-gold" size={18}/></div>
                    <p className="text-white font-bold text-xs uppercase group-hover:text-brushed-gold transition-colors">B6/B7 Armored Fleet</p>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}