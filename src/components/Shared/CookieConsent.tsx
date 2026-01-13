import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => {
        setIsVisible(true);
      }, 2000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);

    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'granted',
      });
    }
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);

    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
      });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          style={{
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
            willChange: 'transform',
          }}
        >
          <div className="max-w-6xl mx-auto bg-midnight-blue border-2 border-brushed-gold/40 rounded-lg shadow-2xl overflow-hidden">
            <div className="relative p-6 md:p-8">
              <button
                onClick={handleDecline}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-default"
                aria-label="Close cookie banner"
                style={{ transform: 'translateZ(0)' }}
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0">
                  <Cookie className="h-12 w-12 text-brushed-gold" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Cookie Kullanımı / Cookie Usage
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Web sitemizde deneyiminizi geliştirmek ve hizmetlerimizi optimize etmek için
                    çerezler kullanıyoruz. Çerez kullanımımız hakkında detaylı bilgi almak için{' '}
                    <Link
                      to="/privacy-policy"
                      className="text-brushed-gold hover:text-brushed-gold/80 underline transition-default"
                    >
                      Gizlilik Politikamızı
                    </Link>{' '}
                    ve{' '}
                    <Link
                      to="/kvkk-compliance"
                      className="text-brushed-gold hover:text-brushed-gold/80 underline transition-default"
                    >
                      KVKK Aydınlatma Metnimizi
                    </Link>{' '}
                    inceleyebilirsiniz.
                  </p>
                  <p className="text-gray-400 text-xs mt-2">
                    We use cookies to enhance your experience and optimize our services. For
                    detailed information, please review our Privacy Policy.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full md:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAccept}
                    className="px-6 py-3 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-default whitespace-nowrap"
                    style={{ transform: 'translateZ(0)' }}
                  >
                    Kabul Et / Accept
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDecline}
                    className="px-6 py-3 bg-darker-blue text-white font-semibold rounded-lg border border-gray-700 hover:border-gray-600 transition-default whitespace-nowrap"
                    style={{ transform: 'translateZ(0)' }}
                  >
                    Reddet / Decline
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
