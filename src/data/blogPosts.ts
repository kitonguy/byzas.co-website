import type { BlogPost as SupabaseBlogPost } from '../lib/supabase';

export const BLOG_POSTS: SupabaseBlogPost[] = [
  // 1) Bodrum – mevcut placeholder
  {
    id: 'static-1',
    slug: 'bodrum-luxury-travel-private-driver',
    title: "Bodrum'da Lüks Seyahat: Özel Şoför ile VIP Deneyimi",
    excerpt: "Bodrum'da lüks seyahat deneyimini keşfedin.",
    content: `<h2>Bodrum'da Lüks Seyahat Nedir?</h2><p>Bodrum, Türkiye'nin en önemli turizm destinasyonlarından biri.</p>`,
    author: 'BYZAS Editorial',
    category: 'Bodrum',
    published_date: '2025-01-01',
    updated_date: '2025-01-01',
    read_time_minutes: 8,
    featured_image_url: 'https://byzas.co/bodrum.jpg',
    meta_title: 'Bodrum Lüks Seyahat | BYZAS',
    meta_description: "Bodrum'da profesyonel özel şoför hizmetiyle lüks seyahat deneyimi.",
    meta_keywords: 'bodrum özel şoför',
    published: true,
  },

  // 2) Executive Protection in Turkey
  {
    id: 'static-2',
    slug: 'executive-protection-turkey-guide',
    title: 'Executive Protection in Turkey: A Comprehensive Guide for High-Profile Travelers',
    excerpt:
      'Complete guide to executive protection services in Turkey for CEOs, diplomats, and high-profile travelers, including close protection, secure transport, and threat assessment.',
    content: `<p>BURAYA SONRA TAM HTML İÇERİĞİ KOYACAĞIZ – ŞİMDİLİK BOŞ BIRAKABİLİRSİN.</p>`,
    author: 'Timurhan Camadan',
    category: 'Security & Executive Protection',
    published_date: '2024-11-28',
    updated_date: '2025-12-26',
    read_time_minutes: 9,
    featured_image_url: '',
    meta_title: 'Executive Protection in Turkey | BYZAS',
    meta_description:
      'Executive protection guide for Turkey covering security teams, secure vehicles, and protocols for high-profile travelers.',
    meta_keywords: 'executive protection Turkey, VIP security Istanbul',
    published: true,
  },

  // 3) 2026 UEFA Europa League Final
  {
    id: 'static-3',
    slug: 'uefa-europa-league-final-2026-istanbul-vip-transport',
    title: '2026 UEFA Europa League Final Istanbul: VIP Transportation & Corporate Logistics Guide',
    excerpt:
      'VIP transportation and corporate logistics planning for the 2026 UEFA Europa League Final at Beşiktaş Park in Istanbul.',
    content: `<p>BURAYA SONRA TAM HTML İÇERİĞİ KOYACAĞIZ – ŞİMDİLİK BOŞ BIRAKABİLİRSİN.</p>`,
    author: 'Timurhan Camadan',
    category: 'Major Events & VIP Transportation',
    published_date: '2025-12-26',
    updated_date: '2025-12-27',
    read_time_minutes: 10,
    featured_image_url: '',
    meta_title: '2026 UEFA Europa League Final Istanbul VIP Transportation | BYZAS',
    meta_description:
      'VIP logistics guide for the 2026 UEFA Europa League Final in Istanbul, including airport transfers and match-day coordination.',
    meta_keywords: 'UEFA Europa League Final 2026 Istanbul VIP transport',
    published: true,
  },

  // 4) VIP Airport Transfers in Istanbul
  {
    id: 'static-4',
    slug: 'vip-airport-transfers-istanbul-guide',
    title: 'The Ultimate Guide to VIP Airport Transfers in Istanbul: What Every Executive Should Know',
    excerpt:
      'Comprehensive guide to VIP airport transfers in Istanbul for executives and diplomats, covering IST & SAW, chauffeurs, and security.',
    content: `<p>BURAYA SONRA TAM HTML İÇERİĞİ KOYACAĞIZ – ŞİMDİLİK BOŞ BIRAKABİLİRSİN.</p>`,
    author: 'Timurhan Camadan',
    category: 'Istanbul Travel Guide',
    published_date: '2024-12-15',
    updated_date: undefined,
    read_time_minutes: 8,
    featured_image_url: '',
    meta_title: 'VIP Airport Transfers in Istanbul | BYZAS',
    meta_description:
      'Guide to VIP airport transfers in Istanbul, explaining IST/SAW options, professional chauffeurs, and security-focused transport.',
    meta_keywords: 'VIP airport transfer Istanbul, IST SAW chauffeur',
    published: true,
  },

  // 5) Corporate Roadshows in Turkey
  {
    id: 'static-5',
    slug: 'corporate-roadshows-turkey-guide',
    title: 'Corporate Roadshows in Turkey: Mastering Multi-City Business Logistics',
    excerpt:
      'Guide to organizing corporate roadshows across Istanbul, Ankara, Izmir, and Bursa with professional logistics and transportation.',
    content: `<p>BURAYA SONRA TAM HTML İÇERİĞİ KOYACAĞIZ – ŞİMDİLİK BOŞ BIRAKABİLİRSİN.</p>`,
    author: 'Timurhan Camadan',
    category: 'Corporate Travel & Business Logistics',
    published_date: '2024-11-05',
    updated_date: '2025-12-26',
    read_time_minutes: 9,
    featured_image_url: '',
    meta_title: 'Corporate Roadshows in Turkey | BYZAS',
    meta_description:
      'Corporate roadshow guide for Turkey covering multi-city itineraries, timing, and transport for executive teams.',
    meta_keywords: 'corporate roadshow Turkey, Istanbul Ankara Izmir logistics',
    published: true,
  },

  // 6) Bodrum Luxury Travel – İngilizce rehber
  {
    id: 'static-6',
    slug: 'bodrum-luxury-travel-guide',
    title: "Bodrum Luxury Travel Guide: Experiencing Turkey's Riviera with a Private Driver",
    excerpt:
      "Luxury travel guide to Bodrum’s peninsula with a private chauffeur, covering Türkbükü, Yalıkavak, and Gümüşlük.",
    content: `<p>BURAYA SONRA TAM HTML İÇERİĞİ KOYACAĞIZ – ŞİMDİLİK BOŞ BIRAKABİLİRSİN.</p>`,
    author: 'Timurhan Camadan',
    category: 'Luxury Travel & Destinations',
    published_date: '2024-10-10',
    updated_date: '2025-12-26',
    read_time_minutes: 10,
    featured_image_url: '',
    meta_title: 'Bodrum Luxury Travel Guide with Private Driver | BYZAS',
    meta_description:
      'Luxury travel guide to Bodrum with a private driver, including elite beach clubs, hidden coves and bespoke itineraries.',
    meta_keywords: 'Bodrum private driver, Bodrum luxury travel guide',
    published: true,
  },

  // 7) Ankara Business Travel Guide
  {
    id: 'static-7',
    slug: 'ankara-business-travel-guide',
    title: "Ankara Business Travel Guide: Navigating Turkey's Capital with Executive Transportation",
    excerpt:
      "Executive travel guide to Ankara’s business districts, diplomatic protocol, and executive transportation.",
    content: `<p>BURAYA SONRA TAM HTML İÇERİĞİ KOYACAĞIZ – ŞİMDİLİK BOŞ BIRAKABİLİRSİN.</p>`,
    author: 'Timurhan Camadan',
    category: 'Business Travel & Diplomatic Services',
    published_date: '2024-09-18',
    updated_date: '2025-12-26',
    read_time_minutes: 8,
    featured_image_url: '',
    meta_title: 'Ankara Business Travel & Diplomatic Transportation Guide | BYZAS',
    meta_description:
      'Business travel guide to Ankara with focus on government districts, protocol and executive transportation.',
    meta_keywords: 'Ankara business travel, Ankara executive transportation',
    published: true,
  },
];
