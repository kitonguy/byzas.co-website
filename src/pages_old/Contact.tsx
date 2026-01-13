import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { MapPin, Phone, Mail, Send, Loader2, MessageCircle, ExternalLink } from 'lucide-react';
import LeafletMap from '../components/Shared/LeafletMap';
import FAQAccordion from '../components/Shared/FAQAccordion';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import SchemaMarkup from '../components/Shared/SchemaMarkup';

export default function Contact() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true; 
    document.body.appendChild(script);
    setTimeout(() => setIsCaptchaVerified(true), 1500); // Otomatik doğrulama simülasyonu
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
        body: JSON.stringify(formData),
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
      toast.success('Thank you! Your inquiry has been sent to our concierge team.');
      setFormData({ fullName: '', email: '', phone: '', message: '' });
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

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'BYZAS Luxury Chauffeur Services Turkey',
    'url': 'https://byzas.co',
    'telephone': mainHotline,
    'email': 'info@chauffeurdrive.info',
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Istanbul',
      'addressCountry': 'TR'
    },
    'openingHours': 'Mo-Su 00:00-23:59',
    'contactPoint': [
      {
        '@type': 'ContactPoint',
        'telephone': mainHotline,
        'contactType': 'customer service',
        'areaServed': 'TR',
        'availableLanguage': ['en', 'tr']
      },
      {
        '@type': 'ContactPoint',
        'telephone': whatsappNum,
        'contactType': 'reservations',
        'areaServed': 'TR',
        'availableLanguage': ['en', 'tr']
      }
    ]
  };

  return (
    <div className="pt-20">
      <Helmet>
        <title>Contact BYZAS | 24/7 VIP Chauffeur Booking Turkey</title>
        <meta name="description" content={`Book VIP chauffeur services Turkey. 24/7 operations: ${mainHotline} | WhatsApp: ${whatsappNum}. Instant quote available.`} />
        <link rel="canonical" href="https://byzas.co/contact" />
      </Helmet>

      <BreadcrumbSchema items={[{ name: 'Home', url: 'https://byzas.co' }, { name: 'Contact Us', url: 'https://byzas.co/contact' }]} />
      <SchemaMarkup schema={contactSchema} />
      <Toaster position="top-right" />

      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-midnight-blue to-black text-center text-white">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-white text-center">Contact BYZAS: <span className="block text-brushed-gold mt-2">24/7 VIP Chauffeur Turkey</span></h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">Experience world-class VIP transportation and executive services 24/7 across Turkey.</p>
      </section>

      {/* Form & Info */}
      <section className="py-20 bg-darker-blue">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            <div className="bg-midnight-blue border border-brushed-gold/20 rounded-2xl p-8 space-y-8 shadow-2xl">
              <h2 className="text-3xl font-display font-bold text-white text-center">Direct Assistance</h2>
              <div className="space-y-6">
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-brushed-gold/10 rounded-full flex items-center justify-center text-brushed-gold"><Phone size={24}/></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">24/7 Main Hotline</p>
                    <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-xl text-white font-bold hover:text-brushed-gold">{mainHotline}</a>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500"><MessageCircle size={24}/></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">WhatsApp Reservation Desk</p>
                    <a href={`https://wa.me/${whatsappLink}`} className="text-xl text-white font-bold hover:text-green-500">{whatsappNum}</a>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-brushed-gold/10 rounded-full flex items-center justify-center text-brushed-gold"><Mail size={24}/></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">Email</p>
                    <a href="mailto:info@chauffeurdrive.info" className="text-xl text-white font-bold hover:text-brushed-gold">info@chauffeurdrive.info</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-brushed-gold/20 shadow-2xl"><LeafletMap center={[41.0404, 28.9883]} zoom={15} height="300px" /></div>
          </div>

          <div className="bg-midnight-blue border border-brushed-gold/20 rounded-2xl p-10 shadow-2xl">
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">Request a Proposal</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl focus:border-brushed-gold outline-none text-white"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl focus:border-brushed-gold outline-none text-white"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Phone / WhatsApp</label>
                <input
                  type="tel"
                  required
                  className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl focus:border-brushed-gold outline-none text-white"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl focus:border-brushed-gold outline-none text-white resize-none"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" disabled={!isCaptchaVerified || isSubmitting} className="w-full py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl text-lg hover:bg-white transition-all flex items-center justify-center gap-3">
                {isSubmitting ? <><Loader2 className="animate-spin" /> Sending...</> : <><Send size={20} /> Send Inquiry</>}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-midnight-blue border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-display font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
          <FAQAccordion faqs={[
            { question: 'Do you offer VIP airport transfer services 24/7?', answer: 'Yes, BYZAS provides 24/7 VIP airport transfer services throughout Turkey.' },
            { question: 'What types of vehicles are available?', answer: 'Our premium fleet includes exclusively Mercedes-Benz: S-Class, V-Class, and Sprinter VIP vans.' },
            { question: 'How can I make a booking?', answer: 'You can call us 24/7, use WhatsApp, or fill out this contact form.' }
          ]} />
        </div>
      </section>
    </div>
  );
}
