import { Phone, Mail, MapPin, Car } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-darker-blue border-t border-brushed-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Car className="h-6 w-6 text-brushed-gold" />
              <span className="text-xl font-display font-bold text-white">BYZAS<span className="text-brushed-gold">.CO</span></span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Excellence in Motion. 50+ years of automotive heritage and 20 years of luxury chauffeur expertise.
            </p>
          </div>

          <div>
            <h3 className="text-white font-display text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { path: '/about-us', label: 'About Us' },
                { path: '/services', label: 'Services' },
                { path: '/fleet', label: 'Fleet' },
                { path: '/blog', label: 'Blog' },
                { path: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a href={link.path} className="text-gray-300 hover:text-brushed-gold text-sm transition-default">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="/blog/vip-airport-transfers-istanbul" className="text-gray-300 hover:text-brushed-gold text-sm transition-default">
                  Istanbul VIP Transfers
                </a>
              </li>
              <li>
                <a href="/blog/business-travel-ankara" className="text-gray-300 hover:text-brushed-gold text-sm transition-default">
                  Ankara Business Travel
                </a>
              </li>
              <li>
                <a href="/blog/bodrum-luxury-travel" className="text-gray-300 hover:text-brushed-gold text-sm transition-default">
                  Bodrum Luxury Travel
                </a>
              </li>
              <li>
                <a href="/armored-vehicle-rental-turkey" className="text-gray-300 hover:text-brushed-gold text-sm transition-default">
                  Armored Vehicles
                </a>
              </li>
              <li>
                <a href="/fleet" className="text-gray-300 hover:text-brushed-gold text-sm transition-default">
                  Our Premium Fleet
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-gray-300 text-sm">
                <Phone className="h-4 w-4 text-brushed-gold mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+905434808877" className="hover:text-brushed-gold transition-default">+90 543 480 8877</a>
                  <br />
                  <a href="tel:+905332262326" className="hover:text-brushed-gold transition-default">+90 533 226 2326</a>
                </div>
              </li>
              <li className="flex items-start space-x-2 text-gray-300 text-sm">
                <Mail className="h-4 w-4 text-brushed-gold mt-0.5 flex-shrink-0" />
                <a href="mailto:info@chauffeurdrive.info" className="hover:text-brushed-gold transition-default">info@chauffeurdrive.info</a>
              </li>
              <li className="flex items-start space-x-2 text-gray-300 text-sm">
                <MapPin className="h-4 w-4 text-brushed-gold mt-0.5 flex-shrink-0" />
                <span>Istanbul, Turkey</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brushed-gold/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} BYZAS.CO. All rights reserved. | 50+ Years of Excellence
            </p>
            <div className="flex items-center space-x-6">
              <a
                href="/armored-vehicle-rental-turkey"
                className="text-gray-400 hover:text-brushed-gold text-sm transition-default"
              >
                Armored Services
              </a>
              <a
                href="/uefa-europa-league-final-2026-istanbul-vip-transfer"
                className="text-gray-400 hover:text-brushed-gold text-sm transition-default"
              >
                UEFA 2026 Istanbul
              </a>
              <a
                href="/nato-summit-ankara-2026-vip-transportation"
                className="text-gray-400 hover:text-brushed-gold text-sm transition-default"
              >
                NATO Summit Ankara 2026
              </a>
              <a
                href="/privacy-policy"
                className="text-gray-400 hover:text-brushed-gold text-sm transition-default"
              >
                Privacy Policy
              </a>
              <a
                href="/kvkk-compliance"
                className="text-gray-400 hover:text-brushed-gold text-sm transition-default"
              >
                KVKK
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
