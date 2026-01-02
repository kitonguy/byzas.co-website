import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { BreadcrumbSchema } from '../components/schema/BreadcrumbSchema';

export const Fleet = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

  return (
    <>
      <Helmet>
        <title>BYZAS Fleet | Premium Mercedes-Benz Chauffeur Service Turkey</title>
        <meta
          name="description"
          content="Premium Mercedes-Benz chauffeur fleet - S-Class, E-Class, V-Class, and Sprinter VIP transportation across Turkey. Professional drivers, 24/7 availability."
        />
      </Helmet>

      {/* BreadcrumbSchema - KEEP THIS (only schema markup to keep) */}
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://byzas.co' },
          { name: 'Fleet', url: 'https://byzas.co/fleet' },
        ]}
      />

      {/* COMMENT OUT - Static schema already in index.html */}
      {/* <SchemaMarkup schema={fleetSchema} /> */}

      {/* Fleet Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-midnight-blue via-midnight-blue to-slate-900 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-brushed-gold opacity-10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-t from-brushed-gold opacity-5 blur-3xl" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="inline-block px-4 py-2 bg-brushed-gold bg-opacity-10 text-brushed-gold rounded-full text-sm font-semibold">
                  Our Fleet
                </span>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  Premium Mercedes-Benz Fleet
                </h1>
              </div>

              <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                Experience luxury and professionalism with BYZAS's carefully curated fleet of Mercedes-Benz vehicles. From executive sedans 
                to spacious vans, every vehicle is maintained to the highest standards.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded hover:bg-opacity-90 transition-all duration-300 text-center"
                >
                  Request Quote
                </Link>
                <button
                  onClick={() => document.getElementById('fleet-showcase')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 border-2 border-brushed-gold text-brushed-gold font-semibold rounded hover:bg-brushed-gold hover:bg-opacity-10 transition-all duration-300"
                >
                  View Our Vehicles
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 sm:h-[500px] lg:h-[600px]">
              <img
                src="/mercedes_s_class.webp"
                alt="BYZAS Mercedes-Benz S-Class - Premium Executive Transportation"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-blue via-transparent to-transparent rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Showcase Section */}
      <section id="fleet-showcase" className="py-20 sm:py-32 bg-midnight-blue border-t border-brushed-gold border-opacity-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Vehicles</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Each vehicle in our fleet is selected for its performance, luxury, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mercedes S-Class Card */}
            <VehicleCard
              name="Mercedes-Benz S-Class"
              category="Luxury Executive Sedan"
              description="The pinnacle of executive transportation. Our flagship S-Class offers unparalleled comfort, advanced safety features, and prestige for diplomatic meetings, executive travel, and high-profile events."
              highlights={['4 Passengers', 'Premium Leather Interior', 'Advanced Safety Systems', 'WiFi & Charging']}
              image="/fleet-s-class.webp"
              isSelected={selectedVehicle === 's-class'}
              onSelect={() => setSelectedVehicle('s-class')}
              features={[
                'Climate control zones',
                'Premium sound system',
                'Navigation systems',
                'Panoramic sunroof',
                'Executive seating position',
              ]}
            />

            {/* Mercedes E-Class Card */}
            <VehicleCard
              name="Mercedes-Benz E-Class"
              category="Executive Business Sedan"
              description="A versatile choice for business professionals. The E-Class combines elegance with practicality, offering comfortable transportation for daily business needs and special occasions."
              highlights={['4 Passengers', 'Modern Interior', 'Business-Ready Features', 'Fuel Efficient']}
              image="/fleet-e-class.webp"
              isSelected={selectedVehicle === 'e-class'}
              onSelect={() => setSelectedVehicle('e-class')}
              features={[
                'Dual-zone climate control',
                'Premium audio system',
                'Advanced connectivity',
                'Spacious trunk',
                'Comfortable seating',
              ]}
            />

            {/* Mercedes V-Class Card */}
            <VehicleCard
              name="Mercedes-Benz V-Class"
              category="Mobile Office Van"
              description="Transform your travel into productive work time. The V-Class serves as a mobile office with workspace, conference tables, and WiFi connectivity—perfect for corporate roadshows and executive delegations."
              highlights={['6-8 Passengers', 'Mobile Office Setup', 'Conference Table', 'WiFi & Power']}
              image="/fleet-v-class.webp"
              isSelected={selectedVehicle === 'v-class'}
              onSelect={() => setSelectedVehicle('v-class')}
              features={[
                'Built-in conference table',
                'WiFi connectivity',
                'Power outlets throughout',
                'Working space for presentations',
                'Premium sound system',
              ]}
            />

            {/* Mercedes Sprinter VIP Card */}
            <VehicleCard
              name="Mercedes-Benz Sprinter VIP"
              category="Group Luxury Transportation"
              description="Transport large delegations with style. Our Sprinter VIP accommodates up to 14-16 passengers in luxury, making it ideal for corporate events, conferences, and large group travel."
              highlights={['14-16 Passengers', 'VIP Interior', 'Individual Seats', 'Premium Sound']}
              image="/fleet-sprinter-vip.webp"
              isSelected={selectedVehicle === 'sprinter'}
              onSelect={() => setSelectedVehicle('sprinter')}
              features={[
                'Individual climate zones',
                'Premium sound system',
                'Spacious interior',
                'Large luggage capacity',
                'Modern safety features',
              ]}
            />
          </div>
        </div>
      </section>

      {/* Why BYZAS Fleet Section */}
      <section className="py-20 sm:py-32 bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Why Choose BYZAS Fleet?</h2>
                <p className="text-lg text-gray-300">
                  We don't just provide vehicles—we provide confidence, comfort, and professional excellence.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'Professionally Trained Drivers',
                    desc: 'All drivers undergo extensive background checks, security training, and professional chauffeur certification.',
                  },
                  {
                    title: 'Immaculate Fleet Maintenance',
                    desc: 'Every vehicle is maintained to showroom condition with regular servicing and thorough quality checks.',
                  },
                  {
                    title: '24/7 Availability',
                    desc: 'Round-the-clock booking availability for your travel needs, whether planned or urgent.',
                  },
                  {
                    title: 'Discreet & Confidential',
                    desc: 'Professional discretion is guaranteed. Your privacy and confidentiality are our highest priorities.',
                  },
                  {
                    title: 'Real-Time Communication',
                    desc: 'Stay connected with GPS tracking, driver communication, and live updates on your transportation.',
                  },
                  {
                    title: 'Flexible Packages',
                    desc: 'From hourly rentals to multi-day corporate events, we offer packages tailored to your needs.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-brushed-gold flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-midnight-blue" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative h-96 sm:h-[500px]">
              <img
                src="/chauffeur-professional.webp"
                alt="BYZAS Professional Chauffeur - Expert Driver Training"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-32 bg-midnight-blue border-t border-brushed-gold border-opacity-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16 sm:mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Fleet FAQs</h2>
              <p className="text-lg text-gray-300">
                Common questions about our premium transportation services.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: 'What is included in chauffeur service?',
                  a: 'Our chauffeur service includes a professionally trained driver, fuel, GPS navigation, vehicle maintenance, and 24/7 customer support. Special requests like route planning or stop coordination are handled personally.',
                },
                {
                  q: 'Can I arrange multi-day rentals?',
                  a: 'Yes, we offer flexible multi-day and multi-week packages with negotiated rates. Contact our team to discuss your specific timeline and requirements.',
                },
                {
                  q: 'What is your cancellation policy?',
                  a: 'We maintain flexible cancellation policies for bookings. Contact us for specific terms based on your booking type and timeframe.',
                },
                {
                  q: 'Do you offer airport meet-and-greet services?',
                  a: 'Yes, we offer premium meet-and-greet services at Istanbul Airport (IST) and Sabiha Gökçen Airport (SAW). Your driver will meet you with a name placard and professional attire.',
                },
                {
                  q: 'What are your vehicle specifications?',
                  a: 'All vehicles are recent-model Mercedes-Benz with premium interiors, advanced safety systems, WiFi connectivity (on S-Class and V-Class), and professional climate control.',
                },
                {
                  q: 'How do I request a specific driver?',
                  a: 'We maintain detailed driver matching. If you have a preferred driver, let us know when booking and we will do our best to accommodate your request.',
                },
              ].map((faq, idx) => (
                <details
                  key={idx}
                  className="group border border-brushed-gold border-opacity-30 rounded-lg overflow-hidden hover:border-brushed-gold hover:border-opacity-60 transition-all duration-300"
                >
                  <summary className="px-6 py-4 cursor-pointer bg-slate-800 hover:bg-slate-700 transition-colors duration-300 font-semibold text-white flex items-center justify-between">
                    {faq.q}
                    <svg
                      className="w-5 h-5 transform group-open:rotate-180 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </summary>
                  <div className="px-6 py-4 bg-midnight-blue border-t border-brushed-gold border-opacity-20 text-gray-300">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMMENT OUT - Static schema already in index.html */}
      {/* <SchemaMarkup schema={faqSchema} /> */}

      {/* CTA Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-brushed-gold via-brushed-gold to-orange-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-midnight-blue mb-6">Ready to Experience Premium Travel?</h2>
          <p className="text-lg text-midnight-blue text-opacity-90 mb-8 max-w-2xl mx-auto">
            Contact BYZAS today to book your professional chauffeur service across Turkey.
          </p>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-midnight-blue text-brushed-gold font-semibold rounded hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </>
  );
};

// Vehicle Card Component
interface VehicleCardProps {
  name: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  isSelected: boolean;
  onSelect: () => void;
  features: string[];
}

const VehicleCard: React.FC<VehicleCardProps> = ({
  name,
  category,
  description,
  highlights,
  image,
  isSelected,
  onSelect,
  features,
}) => {
  return (
    <div
      onClick={onSelect}
      className={`rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
        isSelected
          ? 'ring-2 ring-brushed-gold shadow-2xl shadow-brushed-gold shadow-opacity-50'
          : 'hover:shadow-xl'
      }`}
    >
      <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-800">
        <img src={image} alt={name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-blue via-transparent to-transparent" />
      </div>

      <div className="bg-slate-800 p-6 sm:p-8">
        <span className="inline-block text-sm text-brushed-gold font-semibold mb-2">{category}</span>
        <h3 className="text-2xl font-bold text-white mb-3">{name}</h3>
        <p className="text-gray-300 mb-6">{description}</p>

        <div className="mb-6">
          <h4 className="text-sm font-semibold text-brushed-gold mb-3">Key Highlights</h4>
          <ul className="grid grid-cols-2 gap-2">
            {highlights.map((highlight, idx) => (
              <li key={idx} className="text-sm text-gray-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brushed-gold rounded-full" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {isSelected && (
          <div className="space-y-4 pt-6 border-t border-brushed-gold border-opacity-30">
            <h4 className="text-sm font-semibold text-brushed-gold">Features</h4>
            <ul className="space-y-2">
              {features.map((feature, idx) => (
                <li key={idx} className="text-sm text-gray-300 flex items-center gap-2">
                  <svg className="w-4 h-4 text-brushed-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = '/contact';
          }}
          className="w-full mt-6 px-6 py-3 bg-brushed-gold text-midnight-blue font-semibold rounded hover:bg-opacity-90 transition-all duration-300"
        >
          Request Quote
        </button>
      </div>
    </div>
  );
};
