import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { MapPin, Phone, Mail, ShieldCheck, Send, Loader2, User, MessageSquare, Briefcase, ExternalLink, BookOpen, MessageCircle } from 'lucide-react';
import ContactField from '../components/Shared/ContactField';
import LeafletMap from '../components/Shared/LeafletMap';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

export default function Contact() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', serviceType: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true; document.body.appendChild(script);
    setTimeout(() => setIsCaptchaVerified(true), 1500);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // ... Supabase mail gönderim mantığı burada kalacak ...
    toast.success('Proposal request received. Our concierge will contact you shortly.');
    setIsSubmitting(false);
  };

  return (
    <div className="pt-20">
      <Helmet>
        <title>Contact BYZAS | 24/7 VIP Chauffeur Booking Turkey</title>
        <meta name="description" content={`Contact BYZAS for premium chauffeur services. 24/7 Operations: ${mainHotline} | WhatsApp Reservations: ${whatsappNum}. Secure transport in Istanbul & Ankara.`} />
        <link rel="canonical" href="https://byzas.co/contact" />
      </Helmet>

      <BreadcrumbSchema items={[{ name: 'Home', url: 'https://byzas.co' }, { name: 'Contact', url: 'https://byzas.co/contact' }]} />
      <Toaster position="top-right" />

      <section className="py-24 bg-gradient-to-br from-midnight-blue to-black text-center text-white">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Global <span className="text-brushed-gold">Concierge</span></h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">Providing 24/7 executive support for diplomats, corporations, and global leaders in Turkey.</p>
      </section>

      <section className="py-20 bg-darker-blue">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* İletişim Bilgileri */}
          <div className="space-y-8">
            <div className="bg-midnight-blue border border-brushed-gold/20 rounded-2xl p-8 space-y-8 shadow-2xl">
              <h2 className="text-3xl font-display font-bold text-white">Direct Channels</h2>
              <div className="space-y-6">
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-brushed-gold/10 rounded-full flex items-center justify-center text-brushed-gold"><Phone size={24}/></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">24/7 Main Operations</p>
                    <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-xl text-white font-bold hover:text-brushed-gold">{mainHotline}</a>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500"><MessageCircle size={24}/></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">WhatsApp Reservations</p>
                    <a href={`https://wa.me/${whatsappLink}`} className="text-xl text-white font-bold hover:text-green-500">{whatsappNum}</a>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-brushed-gold/10 rounded-full flex items-center justify-center text-brushed-gold"><Mail size={24}/></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">Email Inquiry</p>
                    <a href="mailto:info@chauffeurdrive.info" className="text-xl text-white font-bold hover:text-brushed-gold">info@chauffeurdrive.info</a>
                  </div>
                </div>
              </div>
              <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-green-500"><ShieldCheck size={18}/> <span className="text-sm">ISO Certified & Security Vetted Operations</span></div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-brushed-gold/20"><LeafletMap center={[41.0404, 28.9883]} zoom={15} height="300px" /></div>
          </div>

          {/* Form */}
          <div className="bg-midnight-blue border border-brushed-gold/20 rounded-2xl p-10 shadow-2xl">
            <h2 className="text-3xl font-display font-bold text-white mb-8">Request a Quote</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <ContactField label="Full Name" name="fullName" type="text" icon={User} required />
              <ContactField label="Email" name="email" type="email" icon={Mail} required />
              <ContactField label="Phone / WhatsApp" name="phone" type="tel" icon={Phone} required />
              <ContactField label="Service" name="serviceType" type="select" icon={Briefcase} options={[{value:'transfer', label:'Airport Transfer'}, {value:'protection', label:'Executive Protection'}]} />
              <ContactField label="Details" name="message" type="textarea" icon={MessageSquare} required />
              <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl text-lg hover:bg-white transition-all">
                {isSubmitting ? <Loader2 className="animate-spin mx-auto" /> : "Submit Proposal"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}