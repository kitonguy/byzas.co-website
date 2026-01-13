import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText, AlertCircle, Mail } from 'lucide-react';

export default function PrivacyPolicy() {
  const sections = [
    {
      icon: FileText,
      title: '1. Information We Collect',
      content: `We collect information that you provide directly to us when using our services:

      • Personal identification information (name, email address, phone number)
      • Booking and travel details (pickup/drop-off locations, dates, times)
      • Payment information (processed securely through third-party payment processors)
      • Communications with our customer service team
      • Device and usage information when you visit our website`,
    },
    {
      icon: Lock,
      title: '2. How We Use Your Information',
      content: `We use the collected information for the following purposes:

      • To provide, maintain, and improve our transportation services
      • To process your bookings and manage your reservations
      • To communicate with you about your bookings and our services
      • To send you updates, marketing communications (with your consent)
      • To detect, prevent, and address technical issues and security threats
      • To comply with legal obligations and protect our legal rights`,
    },
    {
      icon: Eye,
      title: '3. Information Sharing and Disclosure',
      content: `We do not sell your personal information. We may share your information only in the following circumstances:

      • With service providers who assist us in operating our business
      • With drivers assigned to your bookings (only necessary trip information)
      • When required by law or to respond to legal process
      • To protect the rights, property, and safety of BYZAS, our users, and the public
      • With your consent or at your direction`,
    },
    {
      icon: Shield,
      title: '4. Data Security',
      content: `We implement appropriate technical and organizational measures to protect your personal information:

      • Encryption of data in transit using SSL/TLS protocols
      • Secure storage of personal information on protected servers
      • Regular security assessments and updates
      • Limited access to personal information by authorized personnel only
      • Staff training on data protection and privacy practices

      However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
    },
    {
      icon: AlertCircle,
      title: '5. Your Rights and Choices',
      content: `Under applicable data protection laws, you have the following rights:

      • Access: Request access to your personal information
      • Correction: Request correction of inaccurate or incomplete information
      • Deletion: Request deletion of your personal information
      • Objection: Object to processing of your personal information
      • Portability: Request transfer of your information to another service
      • Withdrawal: Withdraw consent for marketing communications

      To exercise these rights, please contact us at info@chauffeurdrive.info`,
    },
  ];

  return (
    <div className="pt-20">
      <Helmet>
        <title>Privacy Policy | BYZAS Chauffeur Driven</title>
        <meta
          name="description"
          content="BYZAS Privacy Policy - Learn how we collect, use, and protect your personal information in compliance with GDPR and Turkish data protection laws."
        />
        <link rel="canonical" href="https://byzas.co/privacy-policy" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="flex justify-center mb-6">
            <Shield className="h-16 w-16 text-brushed-gold" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and
            protect your personal information.
          </p>
          <p className="text-sm text-gray-400 mt-4">Last Updated: December 25, 2025</p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-darker-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">Introduction</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              BYZAS Chauffeur Driven ("we," "us," or "our") is committed to protecting your
              privacy and ensuring the security of your personal information. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you use
              our website and services.
            </p>
            <p className="text-gray-300 leading-relaxed">
              By using our services, you agree to the collection and use of information in
              accordance with this policy. If you do not agree with our policies and practices,
              please do not use our services.
            </p>
          </motion.div>

          {/* Policy Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <section.icon className="h-8 w-8 text-brushed-gold flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white mb-4">
                      {section.title}
                    </h2>
                    <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Sections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              6. Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to enhance your experience on our
              website. Cookies are small data files stored on your device that help us:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>Remember your preferences and settings</li>
              <li>Understand how you use our website</li>
              <li>Improve our website functionality and performance</li>
              <li>Provide personalized content and advertising</li>
            </ul>
            <p className="text-gray-300 leading-relaxed mt-4">
              You can control cookies through your browser settings. However, disabling cookies may
              affect the functionality of our website.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              7. International Data Transfers
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Your information may be transferred to and maintained on servers located outside of
              Turkey. By using our services, you consent to the transfer of your information to
              countries that may have different data protection laws than your country of
              residence. We ensure appropriate safeguards are in place to protect your information
              in accordance with this Privacy Policy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              8. Children's Privacy
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Our services are not directed to children under the age of 18. We do not knowingly
              collect personal information from children. If you are a parent or guardian and
              believe your child has provided us with personal information, please contact us, and
              we will delete such information from our systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              9. Changes to This Privacy Policy
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our
              practices or for legal, operational, or regulatory reasons. We will notify you of any
              material changes by posting the new Privacy Policy on this page and updating the
              "Last Updated" date. Your continued use of our services after such modifications
              constitutes your acknowledgment and acceptance of the updated Privacy Policy.
            </p>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-8 mt-6"
          >
            <div className="flex items-start space-x-4">
              <Mail className="h-8 w-8 text-brushed-gold flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-display font-bold text-white mb-4">
                  10. Contact Us
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  If you have any questions, concerns, or requests regarding this Privacy Policy or
                  our data practices, please contact us:
                </p>
                <div className="space-y-2 text-gray-300">
                  <p>
                    <strong className="text-white">Email:</strong>{' '}
                    <a
                      href="mailto:info@chauffeurdrive.info"
                      className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                    >
                      info@chauffeurdrive.info
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Phone:</strong>{' '}
                    <a
                      href="tel:+905434808877"
                      className="text-brushed-gold hover:text-brushed-gold/80 transition-default"
                    >
                      +90 (543) 480 8877
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Address:</strong> Elmadag District, Istanbul,
                    Turkey
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
