import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Clock, User, MessageSquare, Briefcase } from 'lucide-react';
import ContactField from '../components/Shared/ContactField';
import LeafletMap from '../components/Shared/LeafletMap';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
    gdprConsent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const serviceOptions = [
    { value: 'vip-transfer', label: 'VIP Airport Transfer' },
    { value: 'executive-protection', label: 'Executive Protection' },
    { value: 'corporate-roadshow', label: 'Corporate Roadshow' },
    { value: 'hourly-chauffeur', label: 'Hourly Chauffeur Service' },
    { value: 'other', label: 'Other Services' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            service_type: formData.serviceType,
            message: formData.message,
            gdpr_consent: formData.gdprConsent,
          }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        serviceType: '',
        message: '',
        gdprConsent: false,
      });

      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact BYZAS | Premium Chauffeur Service Turkey - 24/7 Support</title>
        <meta 
          name="description" 
          content="Contact BYZAS luxury chauffeur service. 24/7 customer support, instant quote. VIP transfers Istanbul, Ankara, Bodrum. Call +90 543 480 8877" 
        />
        <link rel="canonical" href="https://byzas.co/contact" />
      </Helmet>

      <div className="min-h-screen bg-midnight-blue pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Available 24/7 for your luxury transportation needs. Contact us for immediate assistance or request a personalized quote.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <div className="bg-darker-blue rounded-xl p-8 border border-brushed-gold/20">
              <h2 className="font-playfair text-2xl font-bold text-white mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <ContactField
                  label="Full Name"
                  name="fullName"
                  type="text"
                  icon={User}
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />

                <ContactField
                  label="Email Address"
                  name="email"
                  type="email"
                  icon={Mail}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />

                <ContactField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  icon={Phone}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+90 5XX XXX XX XX"
                />

                <ContactField
                  label="Service Type"
                  name="serviceType"
                  type="select"
                  icon={Briefcase}
                  value={formData.serviceType}
                  onChange={handleChange}
                  placeholder="Select a service..."
                  required
                  options={serviceOptions}
                />

                <ContactField
                  label="Message"
                  name="message"
                  type="textarea"
                  icon={MessageSquare}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your transportation needs..."
                  required
                />

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="gdprConsent"
                    name="gdprConsent"
                    checked={formData.gdprConsent}
                    onChange={handleChange}
                    required
                    className="mt-1 h-4 w-4 text-brushed-gold focus:ring-brushed-gold border-gray-300 rounded"
                  />
                  <label htmlFor="gdprConsent" className="text-sm text-gray-300">
                    I consent to the processing of my personal data in accordance with{' '}
                    <a href="/kvkk-compliance" className="text-brushed-gold hover:underline">
                      KVKK regulations
                    </a>
                    {' '}and{' '}
                    <a href="/privacy-policy" className="text-brushed-gold hover:underline">
                      Privacy Policy
                    </a>
                    . <span className="text-red-500">*</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brushed-gold text-midnight-blue font-semibold py-4 px-8 rounded-lg hover:bg-brushed-gold/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-400 text-center">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-400 text-center">
                    Sorry, there was an error sending your message. Please try again or call us directly.
                  </div>
                )}
              </form>
            </div>

            {/* Map & Info */}
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-darker-blue rounded-xl overflow-hidden border border-brushed-gold/20 h-[400px]">
                <LeafletMap />
              </div>

              {/* Contact Info */}
              <div className="bg-darker-blue rounded-xl p-8 border border-brushed-gold/20 space-y-6">
                <h3 className="font-playfair text-2xl font-bold text-white mb-6">Contact Information</h3>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Phone</p>
                    <a href="tel:+905434808877" className="text-gray-300 hover:text-brushed-gold transition-colors">
                      +90 543 480 8877
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <a href="mailto:info@chauffeurdrive.info" className="text-gray-300 hover:text-brushed-gold transition-colors">
                      info@chauffeurdrive.info
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Location</p>
                    <p className="text-gray-300">Istanbul, Turkey</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Availability</p>
                    <p className="text-gray-300">24/7 - Available Every Day</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
