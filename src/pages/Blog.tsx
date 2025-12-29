import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

type BlogPostType = {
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

const POSTS: BlogPostType[] = [
  {
    slug: 'bodrum-luxury-travel-private-driver',
    title: 'Bodrum Luxury Travel with Private Driver',
    excerpt:
      'A complete guide to luxury ground transportation and private chauffeur services in Bodrum.',
    content:
      '<h2>Experience Luxury in Bodrum</h2><p>Bodrum is one of Turkey\'s most exclusive coastal destinations, attracting international travelers and celebrities. Our premium private driver services ensure your stay is seamless and luxurious.</p>',
    author: 'BYZAS Editorial',
    category: 'Bodrum',
    published_date: '2025-12-20',
    updated_date: '2025-12-21',
    read_time_minutes: 7,
    featured_image_url: 'https://byzas.co/bodrum-luxury-driver-hero.webp',
    meta_title: 'Bodrum Luxury Travel with Private Driver | BYZAS',
    meta_description:
      'Luxury private driver and VIP ground transportation guide for Bodrum.',
    meta_keywords:
      'bodrum private driver, bodrum luxury travel, bodrum vip transfer',
  },
  {
    slug: 'vip-airport-transfers-istanbul-guide',
    title: 'VIP Airport Transfers Istanbul: Executive Ground Transportation Guide',
    excerpt:
      'Complete guide to luxury VIP airport transfers, corporate ground transportation, and executive chauffeur services in Istanbul.',
    content:
      '<h2>VIP Airport Transfers in Istanbul</h2><p>Istanbul\'s airports serve millions of passengers annually. For business executives and luxury travelers, reliable VIP transfer services are essential.</p>',
    author: 'BYZAS Editorial',
    category: 'Istanbul',
    published_date: '2025-12-20',
    updated_date: '2025-12-21',
    read_time_minutes: 8,
    featured_image_url: 'https://byzas.co/airport-transfer-vip.webp',
    meta_title: 'VIP Airport Transfers Istanbul - BYZAS Executive Chauffeur',
    meta_description:
      'Luxury VIP airport transfers and corporate ground transportation in Istanbul.',
    meta_keywords:
      'VIP airport transfer Istanbul, executive ground transportation, luxury chauffeur service Istanbul',
  },
  {
    slug: 'ankara-business-travel-guide',
    title: 'Ankara Business Travel Guide: Corporate Transportation and Executive Services',
    excerpt:
      'Expert guide to business travel in Ankara with corporate transportation, executive protection, and VIP logistics coordination.',
    content:
      '<h2>Business Travel to Ankara</h2><p>As Turkey\'s capital, Ankara hosts government meetings, international conferences, and major corporate events.</p>',
    author: 'BYZAS Editorial',
    category: 'Ankara',
    published_date: '2025-12-21',
    updated_date: '2025-12-22',
    read_time_minutes: 8,
    featured_image_url: 'https://byzas.co/ankara-hero.webp',
    meta_title: 'Ankara Business Travel Corporate Transportation Guide - BYZAS',
    meta_description:
      'Professional business travel guide for Ankara. Corporate transportation, executive protection, and VIP logistics services.',
    meta_keywords:
      'Ankara business travel, corporate transportation ankara, executive protection ankara',
  },
  {
    slug: 'executive-protection-turkey-guide',
    title: 'Executive Protection Services Turkey: Corporate Security & VIP Logistics',
    excerpt:
      'Comprehensive guide to executive protection, corporate security, and VIP logistics coordination across Turkey.',
    content:
      '<h2>Executive Protection in Turkey</h2><p>High-profile executives, government officials, and international dignitaries require specialized security and transportation services.</p>',
    author: 'BYZAS Editorial',
    category: 'Security',
    published_date: '2025-12-22',
    updated_date: '2025-12-23',
    read_time_minutes: 10,
    featured_image_url: 'https://byzas.co/executive-protection-hero.webp',
    meta_title:
      'Executive Protection Services Turkey Corporate Security - BYZAS',
    meta_description:
      'Professional executive protection, corporate security, and VIP logistics services across Turkey.',
    meta_keywords:
      'executive protection turkey, corporate security, vip security services',
  },
  {
    slug: 'corporate-roadshows-turkey-guide',
    title: 'Corporate Roadshow Services Turkey: Logistics Coordination & Ground Transportation',
    excerpt:
      'Expert guide to organizing corporate roadshows in Turkey with professional logistics coordination and VIP transportation.',
    content:
      '<h2>Planning Corporate Roadshows</h2><p>Large-scale corporate roadshows require meticulous planning, multi-city coordination, and reliable ground transportation.</p>',
    author: 'BYZAS Editorial',
    category: 'Corporate Events',
    published_date: '2025-12-23',
    updated_date: '2025-12-24',
    read_time_minutes: 9,
    featured_image_url: 'https://byzas.co/roadshow-S-Class-hero.webp',
    meta_title:
      'Corporate Roadshow Services Turkey - BYZAS Event Logistics',
    meta_description:
      'Professional corporate roadshow logistics, ground transportation, and event coordination services across Turkey.',
    meta_keywords:
      'corporate roadshow turkey, roadshow logistics, event ground transportation',
  },
  {
    slug: 'uefa-europa-league-final-2026-istanbul-vip-transport',
    title: '2026 UEFA Europa League Final Istanbul: VIP Transportation & Corporate Logistics',
    excerpt:
      'Last chance VIP transportation for 2026 UEFA Europa League Final at Beşiktaş Park, Istanbul May 20, 2026.',
    content:
      '<h2>UEFA Final in Istanbul 2026</h2><p>The 2026 UEFA Europa League Final comes to Istanbul, with the iconic Beşiktaş Park as the venue.</p>',
    author: 'Timurhan Camadan',
    category: 'Major Events VIP Transportation',
    published_date: '2025-12-27',
    updated_date: '2025-12-27',
    read_time_minutes: 10,
    featured_image_url: 'https://byzas.co/besiktas-park-stadium.webp',
    meta_title:
      'UEFA Europa League Final 2026 Istanbul VIP Transport - BYZAS',
    meta_description:
      'Last chance VIP transportation for 2026 UEFA Europa League Final at Beşiktaş Park, Istanbul May 20, 2026.',
    meta_keywords:
      'UEFA Europa League Final 2026, Beşiktaş Park Istanbul, VIP transportation UEFA final',
  },
];

export default function Blog() {
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPosts(POSTS);
    setLoading(false);
  }, []);

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'BYZAS Insights & Travel Intelligence',
    description:
      'Expert guides on VIP travel, executive protection, and luxury transportation across Turkey',
    url: 'https://byzas.co/blog',
    publisher: {
      '@type': 'Organization',
      name: 'BYZAS',
      logo: {
        '@type': 'ImageObject',
        url: 'https://byzas.co/logo.png',
      },
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.published_date,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      url: `https://byzas.co/blog/${post.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-darker-blue">
      <Helmet>
        <title>BYZAS Insights | Executive Travel Guides for Turkey</title>
        <meta
          name="description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel, and corporate logistics across Istanbul, Ankara, Bodrum, Izmir, and Antalya."
        />
        <meta
          name="keywords"
          content="luxury travel guide Turkey, VIP airport transfer Istanbul guide, executive protection Turkey, Bodrum luxury travel tips, Ankara business travel, corporate roadshow logistics Turkey, UEFA Europa League Final 2026"
        />
        <link rel="canonical" href="https://byzas.co/blog" />

        <meta
          property="og:title"
          content="BYZAS Insights | Executive Travel Guides Turkey"
        />
        <meta
          property="og:description"
          content="Expert guides on VIP travel, executive protection, and luxury transportation across Turkey's major cities."
        />
        <meta
          property="og:image"
          content="https://byzas.co/hagia_sophia-blog-hero.webp"
        />
        <meta property="og:url" content="https://byzas.co/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="BYZAS Insights | Executive Travel Guides Turkey"
        />
        <meta
          name="twitter:description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel across Turkey"
        />
        <meta
          name="twitter:image"
          content="https://byzas.co/hagia_sophia-blog-hero.webp"
        />
      </Helmet>

      <SchemaMarkup schema={blogSchema} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://byzas.co' },
          { name: 'Blog', url: 'https://byzas.co/blog' },
        ]}
      />

      {/* Blog Header */}
      <div className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4">
            BYZAS Insights
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Expert guides on VIP travel, executive protection, and luxury
            transportation across Turkey.
          </p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {loading ? (
          <div className="flex justify-center items-center min-h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brushed-gold"></div>
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group relative bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:bg-gray-700 transition-all duration-300"
              >
                {/* Featured Image */}
                {post.featured_image_url && (
                  <div className="relative h-48 overflow-hidden bg-gray-700">
                    <img
                      src={post.featured_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex flex-col h-full">
                  {/* Category Badge */}
                  {post.category && (
                    <div className="mb-3">
                      <span className="inline-block bg-brushed-gold text-gray-900 text-xs font-semibold px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  )}

                  {/* Title */}
                  <h2 className="text-xl font-bold text-white mb-2 line-clamp-2 flex-grow group-hover:text-brushed-gold transition-colors">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center gap-4 text-gray-500 text-xs mb-4 border-t border-gray-700 pt-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{formatDate(post.published_date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{post.read_time_minutes} min</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <div className="inline-flex items-center gap-2 text-brushed-gold font-semibold group-hover:text-yellow-300 transition-colors">
                    Read Article
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No blog posts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
