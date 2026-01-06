import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Send,
  Loader2,
  User,
  MessageSquare,
  Briefcase,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import ContactField from '../components/Shared/ContactField';
import LeafletMap from '../components/Shared/LeafletMap';
import FAQAccordion from '../components/Shared/FAQAccordion';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const serviceOptions = [
  { value: 'airport-transfer', label: 'Airport Transfer' },
  { value: 'chauffeur-service', label: 'Chauffeur Driven Service' },
  { value: 'executive-protection', label: 'Executive Protection' },
  { value: 'corporate-roadshow', label: 'Corporate Roadshow' },
  { value: 'private-tour', label: 'Private Tour' },
];

const officialResources = [
  { name: 'GoTürkiye - Official Guide', url: 'https://goturkiye.com' },
  { name: 'İstanbul Tourism (Gov)', url: 'https://istanbul.ktb.gov.tr' },
  { name: 'Bodrum - Muğla Tourism (Gov)', url: 'https://mugla.ktb.gov.tr' },
  { name: 'Antalya Tourism (Gov)', url: 'https://antalya.ktb.gov.tr' },
  { name: 'İzmir Tourism (Gov)', url: 'https://izmir.ktb.gov.tr' },
];

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  useEffect(() => {
    // Load Cloudflare Turnstile script
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Simulate captcha verification for development
    setTimeout(() => {
      setIsCaptchaVerified(true);
    }, 1000);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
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

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Email service not configured');
      }

      const response = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          service: formData.serviceType,
          traveldate: '',
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      toast.success('Thank you! Your message has been sent successfully.', {
        duration: 5000,
        icon: '✅',
      });

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        serviceType: '',
        message: '',
      });
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="pt-20">
      <Helmet>
        <title>Contact BYZAS | 24/7 VIP Transportation & Executive Services Turkey</title>
        <meta
          name="description"
          content="Contact BYZAS for VIP airport transfers, executive protection, and luxury chauffeur services across Istanbul, Ankara, Bodrum. 24/7 availability. +90 543 480 8877"
        />
        <meta
          name="keywords"
          content="contact BYZAS Turkey, VIP transport Istanbul contact, executive protection inquiry, luxury chauffeur booking Turkey, corporate travel services contact, 24/7 chauffeur Turkey"
        />
        <link rel="canonical" href="https://byzas.co/contact" />

        <meta property="og:title" content="Contact BYZAS | VIP Transportation Turkey" />
        <meta
          property="og:description"
          content="24/7 VIP airport transfers, executive protection, luxury chauffeur services across Turkey. Professional support always available."
        />
        <meta property="og:image" content="https://byzas.co/fleet-s-class.webp" />
        <meta property="og:url" content="https://byzas.co/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact BYZAS | VIP Transportation Turkey" />
        <meta
          name="twitter:description"
          content="24/7 VIP transport & executive services across Turkey"
        />
        <meta name="twitter:image" content="https://byzas.co/fleet-s-class.webp" />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'BYZAS Chauffeur Driven',
            description: 'Premium chauffeur driven services and executive protection in Turkey',
            url: 'https://byzas.co',
            telephone: '+905434808877',
            email: 'info@chauffeurdrive.info',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Elmadag District',
              addressLocality: 'Istanbul',
              addressCountry: 'TR',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 41.0404,
              longitude: 28.9883,
            },
            areaServed: [
              { '@type': 'City', name: 'Istanbul' },
              { '@type': 'City', name: 'Ankara' },
              { '@type': 'City', name: 'Bodrum' },
              { '@type': 'City', name: 'Izmir' },
              { '@type': 'City', name: 'Antalya' },
            ],
            priceRange: '$$$',
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '00:00',
              closes: '23:59',
            },
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Do you offer VIP airport transfer services 24/7?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, BYZAS provides 24/7 VIP airport transfer services throughout Turkey. Our professional chauffeurs are available round-the-clock to ensure punctual pickups and drop-offs at all major airports including Istanbul, Ankara, Bodrum, and Antalya. We monitor flight schedules in real-time to adjust for delays or early arrivals.',
                },
              },
              {
                '@type': 'Question',
                name: 'What types of vehicles are available in your fleet?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Our premium fleet includes exclusively Mercedes-Benz vehicles: S-Class VIP sedans, V-Class mobile offices, E-Class executive sedans, and Sprinter VIP vans. Armored vehicles available for executive protection. All vehicles less than 3 years old with premium amenities.',
                },
              },
              {
                '@type': 'Question',
                name: 'How can I make a booking for chauffeur services?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'You can book our services through multiple channels: call us at +90 543 480 8877, message us on WhatsApp at +90 533 226 2326, email us at info@chauffeurdrive.info, or fill out the contact form on this page. We recommend booking at least 24 hours in advance for airport transfers and 48 hours for corporate roadshows and special events.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do you provide executive protection services?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, we offer comprehensive executive protection services with retired Turkish Special Forces personnel. Our executive protection packages include armored vehicles, secure transportation, advance route planning, threat assessment, and coordination with local security authorities. All security personnel are licensed and experienced in protecting high-profile individuals, diplomats, and corporate executives.',
                },
              },
              {
                '@type': 'Question',
                name: 'Which cities in Turkey do you serve?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'BYZAS operates across Turkey with dedicated teams in Istanbul, Ankara, Bodrum, Izmir, and Antalya. We also coordinate long-distance transfers and multi-city roadshows between major business centers. Our 24/7 operations center ensures consistent service quality nationwide.',
                },
              },
              {
                '@type': 'Question',
                name: 'What payment methods do you accept?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'We accept multiple payment methods including credit cards (Visa, Mastercard, Amex), bank transfers, and cash payments in EUR, USD, or TRY. Corporate accounts and invoicing available for business clients. Payment terms can be arranged for recurring services and corporate roadshows.',
                },
              },
            ],
          })}
        </script>
      </Helmet>

      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://byzas.co' },
          { name: 'Contact', url: 'https://byzas.co/contact' },
        ]}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          className: 'bg-midnight-blue text-white border border-brushed-gold/30',
          duration: 4000,
        }}
      />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-6">
            Experience world-class VIP transportation and executive services. Our team is available 24/7 to
            assist with your travel requirements across Turkey.
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Explore our{' '}
            <Link to="/services" className="text-brushed-gold hover:underline">
              comprehensive services
            </Link>
            ,{' '}
            <Link to="/fleet" className="text-brushed-gold hover:underline">
              Mercedes-Benz fleet
            </Link>
            , or{' '}
            <Link to="/armored-vehicle-rental-turkey" className="text-brushed-gold hover:underline">
              armored vehicle solutions
            </Link>
            .
          </p>
        </motion.div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 bg-midnight-blue border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explore our comprehensive range of VIP transportation and executive protection services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/services"
              className="p-6 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg transition-all duration-200 group"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold mb-2 transition-default">
                VIP Airport Transfers
              </h3>
              <p className="text-sm text-gray-400">
                24/7 meet-and-greet services at all major Turkish airports with real-time flight tracking.
              </p>
            </Link>

            <Link
              to="/services"
              className="p-6 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg transition-all duration-200 group"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold mb-2 transition-default">
                Executive Protection
              </h3>
              <p className="text-sm text-gray-400">
                Retired Turkish Special Forces personnel with armored vehicles and threat assessment.
              </p>
            </Link>

            <Link
              to="/fleet"
              className="p-6 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg transition-all duration-200 group"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold mb-2 transition-default">
                Mercedes-Benz Fleet
              </h3>
              <p className="text-sm text-gray-400">
                Exclusively Mercedes: S-Class, V-Class, E-Class sedans and Sprinter VIP vans.
              </p>
            </Link>

            <Link
              to="/services"
              className="p-6 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg transition-all duration-200 group"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold mb-2 transition-default">
                Corporate Roadshows
              </h3>
              <p className="text-sm text-gray-400">
                Multi-city logistics, mobile office solutions, and executive transportation across Turkey.
              </p>
            </Link>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400">
              Learn more about{' '}
              <Link to="/about-us" className="text-brushed-gold hover:underline">
                our 50+ years of automotive heritage
              </Link>{' '}
              and why Fortune 500 companies trust BYZAS.
            </p>
          </div>
        </div>
      </section>

      {/* ✅ NEW SECTION: POPULAR RESOURCES & GUIDES */}
      <section className="py-16 bg-darker-blue border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-brushed-gold" />
              <span className="text-brushed-gold font-semibold uppercase text-sm tracking-wider">
                Popular Resources
              </span>
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Expert Guides & Travel Resources
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive guides to help you plan your executive travel and understand our specialized services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Guide 1: Istanbul Airport VIP Transfers */}
            <Link
              to="/blog/vip-airport-transfers-istanbul-guide"
              className="group bg-midnight-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg p-6 transition-all duration-200"
            >
              <div className="flex flex-col space-y-3">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-lg flex items-center justify-center group-hover:bg-brushed-gold/20 transition-colors">
                  <svg className="w-5 h-5 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                  Istanbul Airport VIP Transfers
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Complete guide to CIP lounges, meet-and-greet services, and executive airport transportation
                </p>
                <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                  Read Guide
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            {/* Guide 2: Executive Protection */}
            <Link
              to="/blog/executive-protection-turkey-guide"
              className="group bg-midnight-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg p-6 transition-all duration-200"
            >
              <div className="flex flex-col space-y-3">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-lg flex items-center justify-center group-hover:bg-brushed-gold/20 transition-colors">
                  <ShieldCheck className="w-5 h-5 text-brushed-gold" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                  Executive Protection Services
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Turkish Special Forces security teams, threat assessment, and close protection protocols
                </p>
                <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                  Read Guide
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            {/* Guide 3: Corporate Roadshows */}
            <Link
              to="/blog/corporate-roadshows-turkey-guide"
              className="group bg-midnight-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg p-6 transition-all duration-200"
            >
              <div className="flex flex-col space-y-3">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-lg flex items-center justify-center group-hover:bg-brushed-gold/20 transition-colors">
                  <Briefcase className="w-5 h-5 text-brushed-gold" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                  Corporate Roadshow Planning
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Multi-city logistics, mobile office solutions, and executive team transportation
                </p>
                <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                  Read Guide
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>

            {/* Guide 4: Armored Vehicle Security */}
            <Link
              to="/blog/armored-vehicle-rental-turkey-complete-security-guide"
              className="group bg-midnight-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg p-6 transition-all duration-200"
            >
              <div className="flex flex-col space-y-3">
                <div className="w-10 h-10 bg-brushed-gold/10 rounded-lg flex items-center justify-center group-hover:bg-brushed-gold/20 transition-colors">
                  <svg className="w-5 h-5 text-brushed-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold transition-default">
                  Armored Vehicle Security Guide
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  B6/B7 protection levels, secure convoy operations, and ballistic vehicle specifications
                </p>
                <span className="text-brushed-gold text-sm font-medium inline-flex items-center">
                  Read Guide
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-darker-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {/* Left Column: Map & Contact Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Leaflet Map */}
              <div className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-2 overflow-hidden">
                <LeafletMap center={[41.0404, 28.9883]} zoom={15} height="400px" />
                <motion.a
                  href="https://www.google.com/maps/search/?api=1&query=41.0404,28.9883"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-3 flex items-center justify-center space-x-2 px-4 py-2 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold/60 rounded-lg text-white hover:text-brushed-gold transition-all duration-200 text-sm"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open in Google Maps</span>
                </motion.a>
              </div>

              {/* Contact Information */}
              <div className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 space-y-6">
                <h3 className="text-2xl font-display font-bold text-white mb-6">Contact Information</h3>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Office Address</p>
                      <p className="text-white">
                        Elmadag District
                        <br />
                        Istanbul, Turkey
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Phone/Whatsapp</p>
                      <a
                        href="tel:+905434808877"
                        className="text-white hover:text-brushed-gold transition-default"
                      >
                        +90 (543) 480 8877
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Mobile/Whatsapp</p>
                      <a
                        href="tel:+905332262326"
                        className="text-white hover:text-brushed-gold transition-default"
                      >
                        +90 (533) 226 2326
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-brushed-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Email</p>
                      <a
                        href="mailto:info@chauffeurdrive.info"
                        className="text-white hover:text-brushed-gold transition-default"
                      >
                        info@chauffeurdrive.info
                      </a>
                    </div>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="pt-6 border-t border-gray-700">
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <ShieldCheck className="h-5 w-5 text-green-500" />
                    <span>Secure & Encrypted Connection</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8">
                <h3 className="text-2xl font-display font-bold text-white mb-6">Send us a Message</h3>

                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <input type="hidden" name="bot-field" />

                  <ContactField
                    label="Full Name"
                    name="fullName"
                    type="text"
                    icon={User}
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Smith"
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
                    label="Service Type"
                    name="serviceType"
                    type="select"
                    icon={Briefcase}
                    value={formData.serviceType}
                    onChange={handleChange}
                    options={serviceOptions}
                  />

                  <ContactField
                    label="Your Message"
                    name="message"
                    type="textarea"
                    icon={MessageSquare}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your transportation needs..."
                    required
                    error={errors.message}
                  />

                  {/* Cloudflare Turnstile Placeholder */}
                  <div className="flex items-center justify-center py-4 bg-darker-blue rounded-lg border border-gray-700">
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
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={!isCaptchaVerified || isSubmitting}
                    className={`w-full flex items-center justify-center space-x-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 ${
                      !isCaptchaVerified || isSubmitting
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-brushed-gold text-midnight-blue hover:bg-brushed-gold/90'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-midnight-blue border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Common questions about our VIP transportation and executive services. For detailed city-specific guides, explore our resources on{' '}
              <Link to="/blog/ankara-business-travel-guide" className="text-brushed-gold hover:underline">
                Ankara business travel
              </Link>
              {' '}and{' '}
              <Link to="/blog/bodrum-luxury-travel-private-driver" className="text-brushed-gold hover:underline">
                Bodrum luxury transport
              </Link>
              .
            </p>
          </motion.div>

          <FAQAccordion
            faqs={[
              {
                question: 'Do you offer VIP airport transfer services 24/7?',
                answer:
                  'Yes, BYZAS provides 24/7 VIP airport transfer services throughout Turkey. Our professional chauffeurs are available round-the-clock to ensure punctual pickups and drop-offs at all major airports including Istanbul, Ankara, Bodrum, and Antalya. We monitor flight schedules in real-time to adjust for delays or early arrivals.',
              },
              {
                question: 'What types of vehicles are available in your fleet?',
                answer:
                  'Our premium fleet includes exclusively Mercedes-Benz vehicles: S-Class VIP sedans, V-Class mobile offices, E-Class executive sedans, and Sprinter VIP vans. Armored vehicles available for executive protection. All vehicles less than 3 years old with premium amenities.',
              },
              {
                question: 'How can I make a booking for chauffeur services?',
                answer:
                  'You can book our services through multiple channels: call us at +90 543 480 8877, message us on WhatsApp at +90 533 226 2326, email us at info@chauffeurdrive.info, or fill out the contact form on this page. We recommend booking at least 24 hours in advance for airport transfers and 48 hours for corporate roadshows and special events.',
              },
              {
                question: 'Do you provide executive protection services?',
                answer:
                  'Yes, we offer comprehensive executive protection services with retired Turkish Special Forces personnel. Our executive protection packages include armored vehicles, secure transportation, advance route planning, threat assessment, and coordination with local security authorities. All security personnel are licensed and experienced in protecting high-profile individuals, diplomats, and corporate executives.',
              },
              {
                question: 'Which cities in Turkey do you serve?',
                answer:
                  'BYZAS operates across Turkey with dedicated teams in Istanbul, Ankara, Bodrum, Izmir, and Antalya. We also coordinate long-distance transfers and multi-city roadshows between major business centers. Our 24/7 operations center ensures consistent service quality nationwide.',
              },
              {
                question: 'What payment methods do you accept?',
                answer:
                  'We accept multiple payment methods including credit cards (Visa, Mastercard, Amex), bank transfers, and cash payments in EUR, USD, or TRY. Corporate accounts and invoicing available for business clients. Payment terms can be arranged for recurring services and corporate roadshows.',
              },
            ]}
          />
        </div>
      </section>

      {/* Official Tourism Resources Section */}
      <section className="py-16 bg-darker-blue border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-4">Official Tourism Resources</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Planning your trip to Turkey? These official government tourism portals provide valuable
              information about luxury travel destinations, visa requirements, and local attractions. For event transportation, see our{' '}
              <Link to="/blog/uefa-europa-league-final-2026-istanbul-vip-transport" className="text-brushed-gold hover:underline">
                UEFA Europa League 2026 guide
              </Link>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {officialResources.map((resource, index) => (
              <motion.a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between p-4 bg-darker-blue border border-gray-700 hover:border-brushed-gold/50 rounded-lg transition-all duration-200 group"
              >
                <span className="text-white group-hover:text-brushed-gold transition-default">
                  {resource.name}
                </span>
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-brushed-gold transition-default" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
