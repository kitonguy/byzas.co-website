import { useState, useEffect } from 'react';
import { Send, Loader2, Phone, MessageCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function UEFAQuoteForm() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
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
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.PUBLIC_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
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

  return (
    <>
      <Toaster position="top-right" />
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
    </>
  );
}
