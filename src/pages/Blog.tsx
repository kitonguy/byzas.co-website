import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

// Statik blog yazıları
type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publisheddate: string;
  updateddate: string;
  readtimeminutes: number;
  featuredimageurl: string;
  author: string;
  metatitle?: string;
  metadescription?: string;
  metakeywords?: string;
};

export const POSTS: BlogPost[] = [
  {
    slug: 'vip-airport-transfers-istanbul-guide',
    title: 'VIP Airport Transfers Istanbul Executive Ground Transportation Guide',
    excerpt: 'Complete guide to luxury VIP airport transfers, corporate ground transportation, and executive chauffeur services in Istanbul.',
    category: 'Istanbul',
    publisheddate: '2025-12-20',
    updateddate: '2025-12-21',
    readtimeminutes: 8,
    featuredimageurl: 'https://byzas.co/airport-transfer-vip.webp',
    author: 'BYZAS Editorial',
    metatitle: 'VIP Airport Transfers Istanbul - BYZAS Executive Chauffeur',
    metadescription: 'Luxury VIP airport transfers and corporate ground transportation in Istanbul. Executive chauffeur services for business travelers.',
    metakeywords: 'VIP airport transfer Istanbul, executive ground transportation, luxury chauffeur service Istanbul',
  },
  {
    slug: 'ankara-business-travel-guide',
    title: 'Ankara Business Travel Guide Corporate Transportation and Executive Services',
    excerpt: 'Expert guide to business travel in Ankara with corporate transportation, executive protection, and VIP logistics coordination.',
    category: 'Ankara',
    publisheddate: '2025-12-21',
    updateddate: '2025-12-22',
    readtimeminutes: 8,
    featuredimageurl: 'https://byzas.co/ankara-hero.webp',
    author: 'BYZAS Editorial',
    metatitle: 'Ankara Business Travel Corporate Transportation Guide - BYZAS',
    metadescription: 'Professional business travel guide for Ankara. Corporate transportation, executive protection, and VIP logistics services.',
    metakeywords: 'Ankara business travel, corporate transportation ankara, executive protection ankara',
  },
  {
    slug: 'bodrum-luxury-travel-private-driver',
    title: 'Bodrum Luxury Travel with Private Driver Exclusive Experience Guide',
    excerpt: 'A complete guide to luxury ground transportation and private chauffeur services in Bodrum, Turkey.',
    category: 'Bodrum',
    publisheddate: '2025-12-20',
    updateddate: '2025-12-21',
    readtimeminutes: 7,
    featuredimageurl: 'https://byzas.co/bodrum-hero.webp',
    author: 'BYZAS Editorial',
    metatitle: 'Bodrum Luxury Travel with Private Driver - BYZAS',
    metadescription: 'Luxury private driver and VIP ground transportation guide for Bodrum, Turkey. Premium chauffeur services.',
    metakeywords: 'bodrum private driver, bodrum luxury travel, bodrum vip transfer',
  },
  {
    slug: 'executive-protection-turkey-guide',
    title: 'Executive Protection Services Turkey Corporate Security VIP Logistics',
    excerpt: 'Comprehensive guide to executive protection, corporate security, and VIP logistics coordination across Turkey.',
    category: 'Security',
    publisheddate: '2025-12-22',
    updateddate: '2025-12-23',
    readtimeminutes: 10,
    featuredimageurl: 'https://byzas.co/executive-protection-hero.webp',
    author: 'BYZAS Editorial',
    metatitle: 'Executive Protection Services Turkey Corporate Security - BYZAS',
    metadescription: 'Professional executive protection, corporate security, and VIP logistics services across Turkey.',
    metakeywords: 'executive protection turkey, corporate security, vip security services',
  },
  {
    slug: 'corporate-roadshows-turkey-guide',
    title: 'Corporate Roadshow Services Turkey Logistics Coordination Ground Transportation',
    excerpt: 'Expert guide to organizing corporate roadshows in Turkey with professional logistics coordination and VIP transportation.',
    category: 'Corporate Events',
    publisheddate: '2025-12-23',
    updateddate: '2025-12-24',
    readtimeminutes: 9,
    featuredimageurl: 'https://byzas.co/roadshow-S-Class-hero.webp',
    author: 'BYZAS Editorial',
    metatitle: 'Corporate Roadshow Services Turkey - BYZAS Event Logistics',
    metadescription: 'Professional corporate roadshow logistics, ground transportation, and event coordination services across Turkey.',
    metakeywords: 'corporate roadshow turkey, roadshow logistics, event ground transportation',
  },
  {
    slug: 'uefa-europa-league-final-2026-istanbul-vip-transport',
    title: '2026 UEFA Europa League Final Istanbul VIP Transportation Corporate Logistics Guide',
    excerpt: 'Last chance VIP transportation for 2026 UEFA Europa League Final at Beşiktaş Park, Istanbul May 20, 2026. Only 5 months until final.',
    category: 'Major Events VIP Transportation',
    publisheddate: '2025-12-27',
    updateddate: '2025-12-27',
    readtimeminutes: 10,
    featuredimageurl: 'https://byzas.co/besiktas-park-stadium.webp',
    author: 'Timurhan Camadan',
    metatitle: 'UEFA Europa League Final 2026 Istanbul VIP Transport - BYZAS',
    metadescription: 'Last chance VIP transportation for 2026 UEFA Europa League Final at Beşiktaş Park, Istanbul May 20, 2026. Only 5 months until final - book executive transfers and corporate hospitality logistics with proven 2023 Champions League experience.',
    metakeywords: 'UEFA Europa League Final 2026, Beşiktaş Park Istanbul, VIP transportation UEFA final, corporate hospitality logistics Istanbul',
  },
];

export default function Blog() {
  const [posts] = useState<BlogPost[]>(POSTS);
  const [loading] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'BYZAS Insights Travel Intelligence',
    description: 'Expert guides on VIP travel, executive protection, and luxury transportation across Turkey',
    url: 'https://byzas.co/blog',
    publisher: {
      '@type': 'Organization',
      name: 'BYZAS',
      logo: {
        '@type': 'ImageObject',
        url: 'https://byzas.co/logo.png',
      },
    },
    blogPost: posts.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publisheddate,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      url: `https://byzas.co/blog/${post.slug}`,
    })),
  };

  return (
    <div className="pt-20">
      <Helmet>
        <title>BYZAS Insights Executive Travel Guides for Turkey</title>
        <meta
          name="description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel, and corporate logistics across Istanbul, Ankara, Bodrum, Izmir, and Antalya."
        />
        <meta
          name="keywords"
          content="luxury travel guide Turkey, VIP airport transfer Istanbul guide, executive protection Turkey, Bodrum luxury travel tips, Ankara business travel, corporate roadshow logistics Turkey, UEFA Europa League Final 2026"
        />
        <link rel="canonical" href="https://byzas.co/blog" />
        <meta property="og:title" content="BYZAS Insights Executive Travel Guides Turkey" />
        <meta
          property="og:description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel across Turkeys major cities."
        />
        <meta property="og:image" content="https://byzas.co/hagiasophia-blog-hero.webp" />
        <meta property="og:url" content="https://byzas.co/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="BYZAS Insights Executive Travel Guides Turkey" />
        <meta
          name="twitter:description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel across Turkey"
        />
        <meta name="twitter:image" content="https://byzas.co/hagiasophia-blog-hero.webp" />
      </Helmet>

      <SchemaMarkup schema={blogSchema} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://byzas.co' },
          { name: 'Blog', url: 'https://byzas.co/blog' },
        ]}
      />

      {/* Blog Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">BYZAS Insights</h1>
          <p className="text-xl text-gray-300">Expert guides on VIP travel, executive protection, and luxury transportation across Turkey.</p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {loading ? (
          <div className="flex justify-center items-center min-h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <article
                key={post.slug}
                className="group relative bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Featured Image */}
                {post.featuredimageurl && (
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                      src={post.featuredimageurl}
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
                      <span className="inline-block bg-yellow-500 text-gray-900 text-xs font-semibold px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  )}

                  {/* Title */}
                  <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 flex-grow">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center gap-4 text-gray-500 text-xs mb-4 border-t pt-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{formatDate(post.publisheddate)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{post.readtimeminutes} min read</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-yellow-600 font-semibold hover:text-yellow-700 transition-colors"
                  >
                    Read Article
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No blog posts found.</p>
          </div>
        )}
      </div>

      {/* Newsletter CTA Section */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated with BYZAS Insights</h2>
          <p className="text-gray-300 mb-8">Get expert guides on executive travel, luxury transportation, and VIP logistics delivered to your inbox.</p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-lg transition-colors">
            Subscribe to Our Blog
          </button>
        </div>
      </div>
    </div>
  );
}
