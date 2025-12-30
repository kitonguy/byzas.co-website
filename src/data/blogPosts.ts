export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category?: string;
  published_date: string;
  updated_date?: string;
  read_time_minutes: number;
  featured_image_url?: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'vip-airport-transfers-istanbul-guide',
    title: 'The Ultimate Guide to VIP Airport Transfers in Istanbul: What Every Executive Should Know',
    excerpt:
      "Complete guide to VIP airport transfers in Istanbul for executives and diplomats. Learn about IST & SAW airports, professional chauffeur services, security protocols, and how to avoid common pitfalls when arriving in Turkey's largest city.",
    content: `<p>Content coming soon.</p>`,
    author: 'Timurhan Camadan, BYZAS Head of Operations',
    category: 'Istanbul Travel Guide',
    published_date: '2024-12-15',
    read_time_minutes: 8,
    featured_image_url: '/airport-transfer-vip.webp',
    meta_title: 'VIP Airport Transfers in Istanbul | Complete Guide for Executives',
    meta_description:
      "Comprehensive guide to VIP airport transfers in Istanbul for executives and diplomats. Learn about IST & SAW airports, professional chauffeur services, and secure airport transportation.",
    meta_keywords:
      'VIP airport transfer Istanbul, Istanbul executive airport transfer, IST SAW airport chauffeur service, Istanbul airport meet and greet',
  },
  {
    slug: 'executive-protection-turkey-guide',
    title: 'Executive Protection in Turkey: A Comprehensive Guide for High-Profile Travelers',
    excerpt:
      'Complete guide to executive protection services in Turkey for CEOs, diplomats, and high-profile travelers. Learn about Turkish Special Forces security, armored vehicles, risk assessment, and secure transportation across Istanbul, Ankara, and major business hubs.',
    content: `<p>Content coming soon.</p>`,
    author: 'Timurhan Camadan, BYZAS Founder & CEO',
    category: 'Security & Executive Protection',
    published_date: '2024-11-28',
    read_time_minutes: 9,
    featured_image_url: '/executive-protection-hero.webp',
    meta_title: 'Executive Protection in Turkey | High-Profile Security Guide',
    meta_description:
      'Comprehensive guide to executive protection in Turkey for high-profile travelers, including close protection, armored vehicles, secure transportation, and Turkish Special Forces–trained security teams.',
    meta_keywords:
      'executive protection Turkey, VIP security Istanbul, Istanbul close protection, Turkish Special Forces bodyguard, armored vehicles Turkey',
  },
  {
    slug: 'corporate-roadshows-turkey-guide',
    title: 'Corporate Roadshows in Turkey: Mastering Multi-City Business Logistics',
    excerpt:
      'Complete guide to planning corporate roadshows across Turkey. Learn how to structure multi-city tours across Istanbul, Ankara, Izmir, and Bursa with professional transportation, scheduling strategies, and executive logistics support.',
    content: `<p>Content coming soon.</p>`,
    author: 'Timurhan Camadan, BYZAS Founder & CEO',
    category: 'Corporate Travel & Business Logistics',
    published_date: '2024-11-05',
    read_time_minutes: 9,
    featured_image_url: '/roadshow-s-class-hero.webp',
    meta_title: 'Corporate Roadshows in Turkey | Multi-City Logistics Guide',
    meta_description:
      'Guide to organizing corporate roadshows across Turkey. Learn how to coordinate multi-city executive travel with professional transportation, scheduling strategies, and business logistics support.',
    meta_keywords:
      'corporate roadshow Turkey, Istanbul Ankara Izmir business travel, executive roadshow logistics, Turkey corporate transportation',
  },
  {
    slug: 'bodrum-luxury-travel-private-driver',
    title: "Bodrum Luxury Travel Guide: Experiencing Turkey's Riviera with a Private Driver",
    excerpt:
      "Luxury travel guide to Bodrum's Riviera with a private driver. Discover the best of Türkbükü, Yalıkavak, Gümüşlük, and hidden Aegean coves with professional chauffeur services and bespoke itineraries.",
    content: `<p>Content coming soon.</p>`,
    author: 'Timurhan Camadan, BYZAS Founder & CEO',
    category: 'Luxury Travel & Destinations',
    published_date: '2024-10-10',
    read_time_minutes: 10,
    featured_image_url: '/bodrum-hero.webp',
    meta_title: 'Bodrum Luxury Travel Guide with Private Driver',
    meta_description:
      "Bodrum luxury travel guide with a private driver. Explore Türkbükü, Yalıkavak, Gümüşlük, and hidden Aegean coves with professional chauffeur services and tailored itineraries.",
    meta_keywords:
      'Bodrum private driver, Bodrum luxury travel, Türkbükü VIP transfer, Yalıkavak chauffeur service, Bodrum Riviera guide',
  },
  {
    slug: 'ankara-business-travel-guide',
    title: "Ankara Business Travel Guide: Navigating Turkey's Capital with Executive Transportation",
    excerpt:
      "Business and diplomatic travel guide to Ankara, Turkey's capital. Learn about key business districts, embassy locations, protocol, and how executive transportation supports punctual and secure official visits.",
    content: `<p>Content coming soon.</p>`,
    author: 'Timurhan Camadan, BYZAS Founder & CEO',
    category: 'Business Travel & Diplomatic Services',
    published_date: '2024-09-18',
    read_time_minutes: 8,
    featured_image_url: '/ankara-hero.webp',
    meta_title: 'Ankara Business Travel Guide with Executive Transportation',
    meta_description:
      "Executive travel guide to Ankara with professional chauffeur services. Learn how to navigate Turkey's capital for government meetings, embassy visits, and corporate travel.",
    meta_keywords:
      'Ankara business travel guide, Ankara executive transportation, embassy chauffeur Ankara, Ankara diplomatic travel services',
  },
  {
    slug: 'uefa-europa-league-final-2026-istanbul-vip-transport',
    title: '2026 UEFA Europa League Final Istanbul: VIP Transportation & Corporate Logistics Guide',
    excerpt:
      'VIP transportation and corporate logistics planning guide for the 2026 UEFA Europa League Final in Istanbul. Learn how to coordinate airport transfers, match-day logistics, and executive transport for sponsors and VIP guests.',
    content: `<p>Content coming soon.</p>`,
    author: 'Timurhan Camadan, BYZAS Founder & CEO',
    category: 'Major Events & VIP Transportation',
    published_date: '2025-12-26',
    read_time_minutes: 10,
    featured_image_url: '/besiktas-park-stadium.webp',
    meta_title: '2026 UEFA Europa League Final Istanbul VIP Transportation Guide',
    meta_description:
      'VIP transportation and logistics guide for the 2026 UEFA Europa League Final in Istanbul. Plan airport transfers, match-day routes, and executive transport for sponsors and VIP guests.',
    meta_keywords:
      'UEFA Europa League Final 2026 Istanbul transport, Beşiktaş Park VIP transfer, UEFA corporate logistics Istanbul, Istanbul match-day chauffeur service',
  },
];
