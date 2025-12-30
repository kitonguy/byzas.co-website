import type { BlogPost as SupabaseBlogPost } from '../lib/supabase';

export const BLOG_POSTS: SupabaseBlogPost[] = [
  {
    id: 'static-1',
    slug: 'bodrum-luxury-travel-private-driver',
    title: 'Bodrum\'da Lüks Seyahat: Özel Şoför ile VIP Deneyimi',
    excerpt: 'Bodrum\'da lüks seyahat deneyimini keşfedin.',
    content: `<h2>Bodrum\'da Lüks Seyahat Nedir?</h2><p>Bodrum, Türkiye\'nin en önemli turizm destinasyonlarından biri.</p>`,
    author: 'BYZAS Editorial',
    category: 'Bodrum',
    published_date: '2025-01-01',
    updated_date: '2025-01-01',
    read_time_minutes: 8,
    featured_image_url: 'https://byzas.co/bodrum.jpg',
    meta_title: 'Bodrum Lüks Seyahat | BYZAS',
    meta_description: 'Bodrum\'da profesyonel özel şoför hizmetiyle lüks seyahat deneyimi.',
    meta_keywords: 'bodrum özel şoför',
    published: true,
  },
];
