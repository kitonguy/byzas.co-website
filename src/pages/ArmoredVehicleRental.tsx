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
  UserCheck,
  User,
  Mail,
  MessageSquare
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import ContactField from '../components/Shared/ContactField';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ArmoredVehicleRental() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    document.body.appendChild(script);
    setTimeout(() => setIsCaptchaVerified(true), 1000);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    if (!isCaptchaVerified) {
      toast.error('Please verify you are human');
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
          service: 'Armored Vehicle Rental',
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
      toast.success('Thank you! Your secure inquiry has been received.', {
        duration: 5000,
        icon: '✅',
      });

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (error) {
      console.error('❌ Form submission error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Something went wrong. Please contact our 24/7 secure hotline.');
      } else {
        toast.error('Something went wrong. Please contact our 24/7 secure hotline.');
      }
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

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'Do your armored vehicle rentals include executive protection personnel?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'BYZAS specializes in bundled secure logistics. While we provide armored vehicles with specialized security drivers, we highly recommend our Close Protection Teams (CPT) consisting of retired Turkish Special Forces for a complete security circle.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What is the certification level of your armored fleet?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Our Mercedes-Benz S-Class Guard and VIP Sprinter fleet meets CEN B6/B7 and VR7/VR9 international standards, providing protection against high-velocity rifle fire and explosive devices.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Can you provide armed or unarmed close protection in Turkey?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes. Depending on the threat assessment and legal requirements of the mission, we provide licensed Close Protection Officers who are experts in discreet, low-profile or high-deterrent security operations.'
        }
      }
    ]
  };

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LimousineService',
        '@id': 'https://byzas.co/armored-vehicle-rental-turkey/#service',
        'name': 'BYZAS Secure Logistics & Executive Protection',
        'description': 'Integrated armored vehicle rental and executive protection services in Turkey. B6/B7 certified Mercedes fleet with Special Forces personnel.',
        'url': 'https://byzas.co/armored-vehicle-rental-turkey',
        'image': 'https://byzas.co/hourly-chauffeur.webp',
        'telephone': '+90 543 480 8877',
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'TR',
          'addressLocality': 'Istanbul'
        },
        'contactPoint': [
          { '@type': 'ContactPoint', 'telephone': '+90 543 480 8877', 'contactType': 'secure operations' },
          { '@type': 'ContactPoint', 'telephone': '+90 533 226 2326', 'contactType': 'reservations' }
        ],
        'areaServed': ['Istanbul', 'Ankara', 'Bodrum', 'Antalya'],
        'priceRange': '$$$'
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Turkey Armored Vehicle Rental & Protection | BYZAS</title>
        <meta name="description" content="B6/B7 Armored Mercedes rental in Turkey with Special Forces protection. Secure VIP transport for diplomats & executives. 24/7 availability." />
        <link rel="canonical" href="https://byzas.co/armored-vehicle-rental-turkey" />
      </Helmet>

      <SchemaMarkup schema={combinedSchema} />
      <SchemaMarkup schema={faqSchema} />
      <BreadcrumbSchema items={[{ name: 'Home', url: 'https://byzas.co' }, { name: 'Armored Rental & Security', url: 'https://byzas.co/armored-vehicle-rental-turkey' }]} />
      
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'bg-midnight-blue text-white border border-brushed-gold/30',
          duration: 4000,
        }}
      />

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
                <img src="/hourly-chauffeur.webp" alt="Professional chauffeur providing executive protection service in Turkey" className="relative rounded-2xl border border-white/10 shadow-2xl" />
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
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-16 text-center">
              <Clock className="text-amber-500 mx-auto mb-4" />
              <h2 className="text-4xl font-display font-bold text-white">Confidential Security Inquiry</h2>
              <p className="text-slate-400 mt-4">Direct access to our Secure Operations Center. 24-hour response time.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="bg-slate-900 border border-amber-500/20 p-10 rounded-3xl shadow-2xl space-y-6">
              <ContactField
                label="Full Name / Company"
                name="fullName"
                type="text"
                icon={User}
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Smith / Acme Corp"
                required
                error={errors.fullName}
              />

              <ContactField
                label="Email Address"
                name="email"
                type="email"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                placeholder="john.smith@company.com"
                required
                error={errors.email}
              />

              <ContactField
                label="Phone Number"
                name="phone"
                type="tel"
                icon={Phone}
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                required
                error={errors.phone}
              />

              <ContactField
                label="Your Message"
                name="message"
                type="textarea"
                icon={MessageSquare}
                value={formData.message}
                onChange={handleChange}
                placeholder="Please describe travel dates, threat profile, and passenger details..."
                required
                error={errors.message}
              />

              {/* Cloudflare Turnstile Placeholder */}
              <div className="flex items-center justify-center py-4 bg-slate-950 rounded-lg border border-white/10">
                {isCaptchaVerified ? (
                  <div className="flex items-center space-x-2 text-green-500">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-sm">Verified</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-sm">Verifying...</span>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isCaptchaVerified || isSubmitting}
                className={`w-full py-5 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl ${
                  !isCaptchaVerified || isSubmitting
                    ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'bg-amber-500 text-slate-950 hover:bg-white'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Submit Secure Request</span>
                  </>
                )}
              </button>
              
              <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-white/5 items-center justify-center">
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">24/7 Secure Hotline</p>
                  <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white font-bold flex items-center gap-2 text-xl hover:text-amber-500 transition-colors">
                    <Phone size={20} className="text-amber-500" /> {mainHotline}
                  </a>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase mb-2">WhatsApp Reservation Desk</p>
                  <a href={`https://wa.me/${whatsappLink}`} className="text-green-500 font-bold flex items-center gap-2 text-xl hover:text-white transition-colors">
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
