import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Services', href: '/services' },
  { name: 'Fleet', href: '/fleet' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed w-full z-50 bg-midnight-blue/95 backdrop-blur-sm border-b border-brushed-gold/20">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/byzas-full-logo.webp"
                alt="BYZAS Logo"
                className="h-12 w-auto"
                width="120"
                height="48"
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

          {/* Contact & CTA */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            {/* Phone */}
            <a
              href="tel:+905434808877"
              className="flex items-center space-x-2 text-sm text-gray-300 hover:text-brushed-gold transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              <span>+90 543 480 8877</span>
            </a>

            {/* Google Translate Widget */}
            <div id="google_translate_element" className="inline-block"></div>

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

                <div className="px-3 pt-4 space-y-3">
                  {/* Mobile Language Selector */}
                  <div className="lg:hidden flex justify-center py-2 border-t border-b border-brushed-gold/20">
                    <div id="google_translate_element_mobile"></div>
                  </div>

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
    </header>
  );
}
