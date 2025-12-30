import SchemaMarkup from './Shared/SchemaMarkup';

export default function FAQSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What areas do you serve in Turkey?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide luxury chauffeur services throughout Turkey, including Istanbul (both European and Asian sides), Ankara, Antalya, Izmir, and all major cities. We also serve all Turkish airports including Istanbul Airport (IST), Sabiha Gökçen (SAW), and Ankara Esenboğa Airport."
        }
      },
      {
        "@type": "Question",
        "name": "What types of vehicles are in your fleet?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our premium fleet consists exclusively of Mercedes-Benz vehicles including S-Class, E-Class, V-Class (Vito), and Sprinter VIP models. All vehicles are less than 2 years old, meticulously maintained, and equipped with luxury amenities for maximum comfort."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide executive protection services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer professional executive protection services with trained security personnel. Our close protection officers are experienced in securing high-profile individuals, diplomats, and corporate executives throughout Turkey. All security staff are licensed and discreet."
        }
      },
      {
        "@type": "Question",
        "name": "How do I book a chauffeur service?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can book our services through our website contact form, via WhatsApp at +90 532 260 72 68, or by email. We recommend booking at least 24 hours in advance for airport transfers and 48-72 hours for corporate roadshows and multi-day services."
        }
      },
      {
        "@type": "Question",
        "name": "Are your chauffeurs English-speaking?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all our professional chauffeurs are fluent in English and Turkish. Many also speak additional languages including German, French, Arabic, and Russian. We carefully match chauffeurs to client requirements for optimal communication."
        }
      },
      {
        "@type": "Question",
        "name": "What is included in your VIP transfer service?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our VIP transfer service includes door-to-door luxury transportation, professional English-speaking chauffeur, flight monitoring for airport pickups, complimentary water and WiFi, meet and greet service with name board, and 24/7 customer support. We also provide child seats upon request at no extra charge."
        }
      }
    ]
  };

  return <SchemaMarkup schema={faqSchema} />;
}
