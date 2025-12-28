import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Services', href: '/services' },
  { name: 'Fleet', href: '/fleet' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(languages[0]);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const changeLanguage = (lang: typeof languages[0]) => {
    setCurrentLang(lang);
    setLangMenuOpen(false);
    
    // Google Translate fonksiyonunu çağır
    const googleTranslateCombo = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (googleTranslateCombo) {
      googleTranslateCombo.value = lang.code;
      googleTranslateCombo.dispatchEvent(new Event('change'));
    }
  };

  return (
    <header className="fixed w-full z-50 bg-midnight-blue/95 backdrop-blur-sm border-b border-brushed-gold/20">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/byzas-full-logo.png"
                alt="BYZAS Logo"
                className="h-12 w-auto"
              />
              <div className="hidden sm:block">
                <span className="text-2xl font-display font-bold text-brushed-gold">
                  BYZAS
                </span>
                <p className="text-xs text-gray-400">Chauffeur Driven</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-brushed-gold'
                    : 'text-gray-300 hover:text-brushed-gold'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact & Language */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            {/* Phone */}
            <a
              href="tel:+905434808877"
              className="flex items-center space-x-2 text-sm text-gray-300 hover:text-brushed-gold transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              <span>+90 543 480 8877</span>
            </a>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold/60 transition-all duration-200"
              >
                <Globe className="h-4 w-4 text-brushed-gold" />
                <span className="text-sm text-white">{currentLang.flag}</span>
                <span className="text-sm text-white">{currentLang.code.toUpperCase()}</span>
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-midnight-blue border border-brushed-gold/30 rounded-lg shadow-xl overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-darker-blue transition-colors duration-200 ${
                          currentLang.code === lang.code ? 'bg-darker-blue' : ''
                        }`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="text-sm text-white">{lang.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Get Quote Button */}
            <Link
              to="/contact"
              className="px-6 py-2.5 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-all duration-200"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="text-gray-300 hover:text-brushed-gold"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden"
            >
              <div className="space-y-1 pb-4 pt-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block px-3 py-2 text-base font-medium rounded-lg ${
                      isActive(item.href)
                        ? 'bg-darker-blue text-brushed-gold'
                        : 'text-gray-300 hover:bg-darker-blue hover:text-brushed-gold'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Language Selector */}
                <div className="px-3 py-2">
                  <div className="text-xs text-gray-400 mb-2">Language</div>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang)}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg border ${
                          currentLang.code === lang.code
                            ? 'border-brushed-gold bg-darker-blue'
                            : 'border-gray-700 hover:border-brushed-gold/50'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span className="text-sm text-white">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="px-3 pt-4 space-y-2">
                  <a
                    href="tel:+905434808877"
                    className="flex items-center space-x-2 text-sm text-gray-300"
                  >
                    <Phone className="h-4 w-4" />
                    <span>+90 543 480 8877</span>
                  </a>
                  <Link
                    to="/contact"
                    className="block w-full px-6 py-3 bg-brushed-gold text-midnight-blue text-center font-semibold rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hidden Google Translate Element */}
      <div id="google_translate_element" style={{ display: 'none' }}></div>
    </header>
  );
}
