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
    slug: 'bodrum-luxury-travel-private-driver',
    title: 'Bodrum\'da Lüks Seyahat: Özel Şoför ile VIP Deneyimi',
    excerpt: 'Bodrum\'da lüks seyahat deneyimini keşfedin.',
    content: `<h2>Bodrum\'da Lüks Seyahat Nedir?</h2><p>Bodrum, Türkiye\'nin en önemli turizm destinasyonlarından biri.</p>`,
    author: 'BYZAS Editorial',
    category: 'Bodrum',
    published_date: '2025-01-01',
    read_time_minutes: 8,
    featured_image_url: 'https://byzas.co/bodrum.jpg',
    meta_title: 'Bodrum Lüks Seyahat | BYZAS',
    meta_description: 'Bodrum\'da profesyonel özel şoför hizmetiyle lüks seyahat deneyimi.',
    meta_keywords: 'bodrum özel şoför',
  },
];
