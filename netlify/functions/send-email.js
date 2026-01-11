import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Send, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/.netlify/functions/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed');

      toast.success('Thank you! Your inquiry has been sent.');
      setFormData({ fullName: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast.error('Submission failed. Please contact our 24/7 hotline.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-midnight-blue p-10 rounded-2xl border border-brushed-gold/20 shadow-2xl">
      <Toaster position="top-right" />
      <h2 className="text-3xl font-display font-bold text-white mb-8">Request a Proposal</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input type="text" placeholder="Full Name" required className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl text-white outline-none focus:border-brushed-gold" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
        <input type="email" placeholder="Email Address" required className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl text-white outline-none focus:border-brushed-gold" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
        <input type="tel" placeholder="Phone / WhatsApp" required className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl text-white outline-none focus:border-brushed-gold" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        <textarea placeholder="Message" rows={5} required className="w-full p-4 bg-darker-blue border border-brushed-gold/20 rounded-xl text-white outline-none focus:border-brushed-gold resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
        <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-brushed-gold text-midnight-blue font-bold rounded-xl text-lg hover:bg-white transition-all flex items-center justify-center gap-3">
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={20} />} Send Inquiry
        </button>
      </form>
    </div>
  );
}