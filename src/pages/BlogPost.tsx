import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Clock, Calendar, User, ArrowLeft } from 'lucide-react';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

// 1) Statik blog post tipi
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

// 2) Statik blog post listesi - 6 YAZILI
const POSTS: BlogPostType[] = [
  {
    slug: 'bodrum-luxury-travel-private-driver',
    title: 'Bodrum Luxury Travel with Private Driver',
    excerpt:
      'A complete guide to luxury ground transportation and private chauffeur services in Bodrum.',
    content:
      '<h2>Experience Luxury in Bodrum</h2><p>Bodrum is one of Turkey\'s most exclusive coastal destinations, attracting international travelers and celebrities. Our premium private driver services ensure your stay is seamless and luxurious.</p><h2>Why Choose BYZAS Private Drivers?</h2><p>With 20 years of luxury transportation experience, BYZAS offers professional, discreet, and reliable chauffeur services throughout Bodrum. From airport transfers to exclusive excursions, we handle every detail.</p><h2>Premium Fleet</h2><p>Our Mercedes S-Class and BMW 7-Series vehicles provide the ultimate comfort for your Bodrum journey. Each vehicle is maintained to the highest standards with professional drivers.</p>',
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
      '<h2>VIP Airport Transfers in Istanbul</h2><p>Istanbul\'s Atatürk and Sabiha Gökçen airports serve millions of passengers annually. For business executives and luxury travelers, reliable VIP transfer services are essential.</p><h2>BYZAS Executive Transfer Services</h2><p>We provide premium meet-and-greet services, real-time flight monitoring, and seamless ground transportation for corporate travelers. Our professional drivers ensure discretion and punctuality.</p><h2>24/7 Airport Support</h2><p>Whether you arrive early morning or late at night, our team is ready. We track your flight in real-time and adjust pickup times accordingly.</p>',
    author: 'BYZAS Editorial',
    category: 'Istanbul',
    published_date: '2025-12-20',
    updated_date: '2025-12-21',
    read_time_minutes: 8,
    featured_image_url: 'https://byzas.co/airport-transfer-vip.webp',
    meta_title: 'VIP Airport Transfers Istanbul - BYZAS Executive Chauffeur',
    meta_description:
      'Luxury VIP airport transfers and corporate ground transportation in Istanbul. Executive chauffeur services for business travelers.',
    meta_keywords:
      'VIP airport transfer Istanbul, executive ground transportation, luxury chauffeur service Istanbul',
  },
  {
    slug: 'ankara-business-travel-guide',
    title: 'Ankara Business Travel Guide: Corporate Transportation and Executive Services',
    excerpt:
      'Expert guide to business travel in Ankara with corporate transportation, executive protection, and VIP logistics coordination.',
    content:
      '<h2>Business Travel to Ankara</h2><p>As Turkey\'s capital, Ankara hosts government meetings, international conferences, and major corporate events. Professional ground transportation is crucial for business success.</p><h2>Corporate Logistics Solutions</h2><p>BYZAS specializes in coordinating complex business travel itineraries, multi-vehicle logistics, and executive protection services. We understand the demands of corporate delegations.</p><h2>Strategic Partnerships</h2><p>Our relationships with local businesses and government entities ensure smooth operations for your corporate visit.</p>',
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
      '<h2>Executive Protection in Turkey</h2><p>High-profile executives, government officials, and international dignitaries require specialized security and transportation services. Our team provides discreet, professional protection.</p><h2>Integrated Security Solutions</h2><p>From threat assessment to secure route planning and real-time security coordination, BYZAS delivers comprehensive executive protection tailored to your specific needs.</p><h2>Certified Professionals</h2><p>Our security team includes former law enforcement and military personnel with extensive protection experience.</p>',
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
      '<h2>Planning Corporate Roadshows</h2><p>Large-scale corporate roadshows require meticulous planning, multi-city coordination, and reliable ground transportation. BYZAS has executed numerous successful roadshows across Turkey.</p><h2>Comprehensive Roadshow Services</h2><p>We manage vehicle fleets, driver coordination, real-time logistics, and contingency planning to ensure your roadshow runs smoothly across multiple cities and venues.</p><h2>Multi-City Expertise</h2><p>From Istanbul to Izmir, Ankara to Antalya, we coordinate seamless transitions between locations.</p>',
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
      'Last chance VIP transportation for 2026 UEFA Europa League Final at Beşiktaş Park, Istanbul May 20, 2026. Only 5 months until final.',
    content:
      '<h2>UEFA Final in Istanbul 2026</h2><p>The 2026 UEFA Europa League Final comes to Istanbul, with the iconic Beşiktaş Park as the venue. This is a once-in-a-generation opportunity for Turkish hospitality and world-class logistics.</p><h2>BYZAS UEFA Final Services</h2><p>Drawing from our 2023 Champions League experience, BYZAS provides luxury VIP transportation, executive hospitality logistics, and corporate travel coordination for international delegations and sponsors.</p><h2>Proven Track Record</h2><p>We successfully managed logistics for major international sporting events, ensuring seamless transportation for thousands of guests.</p>',
    author: 'Timurhan Camadan',
    category: 'Major Events VIP Transportation',
    published_date: '2025-12-27',
    updated_date: '2025-12-27',
    read_time_minutes: 10,
    featured_image_url: 'https://byzas.co/besiktas-park-stadium.webp',
    meta_title:
      'UEFA Europa League Final 2026 Istanbul VIP Transport - BYZAS',
    meta_description:
      'Last chance VIP transportation for 2026 UEFA Europa League Final at Beşiktaş Park, Istanbul May 20, 2026. Book executive transfers now.',
    meta_keywords:
      'UEFA Europa League Final 2026, Beşiktaş Park Istanbul, VIP transportation UEFA final, corporate hospitality logistics Istanbul',
  },
];

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);

  // 3) Slug'a göre statik listeden bul
  useEffect(() => {
    if (!slug) return;
    const found = POSTS.find((p) => p.slug === slug);
    setPost(found || null);
    setLoading(false);
  }, [slug]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const removeDuplicateTitle = (content: string, title: string): string => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;

    const firstHeading = tempDiv.querySelector('h1, h2');
    if (firstHeading && firstHeading.textContent?.trim() === title.trim()) {
      firstHeading.remove();
    }

    return tempDiv.innerHTML;
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-darker-blue flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-brushed-gold border-r-transparent"></div>
          <p className="mt-4 text-gray-300">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-20 bg-darker-blue flex items-center justify-center">
        <div className="text-center max-w-2xl mx-auto px-4">
          <h1 className="text-4xl font-display font-bold text-white mb-4">
            Article Not Found
          </h1>
          <p className="text-gray-300 mb-8">
            The article you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-brushed-gold text-midnight-blue font-semibold rounded hover:bg-brushed-gold/90 transition-default"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.featured_image_url,
    datePublished: post.published_date,
    dateModified: post.updated_date,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'BYZAS',
      logo: {
        '@type': 'ImageObject',
        url: 'https://byzas.co/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://byzas.co/blog/${post.slug}`,
    },
  };

  return (
    <>
      <Helmet>
        <title>{post.meta_title || post.title}</title>
        <meta
          name="description"
          content={post.meta_description || post.excerpt}
        />
        {post.meta_keywords && (
          <meta name="keywords" content={post.meta_keywords} />
        )}
        <meta property="og:title" content={post.meta_title || post.title} />
        <meta
          property="og:description"
          content={post.meta_description || post.excerpt}
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:url"
          content={`https://byzas.co/blog/${post.slug}`}
        />
        {post.featured_image_url && (
          <meta property="og:image" content={post.featured_image_url} />
        )}
        <meta
          property="article:published_time"
          content={post.published_date}
        />
        {post.updated_date && (
          <meta property="article:modified_time" content={post.updated_date} />
        )}
        <meta property="article:author" content={post.author} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={post.meta_title || post.title}
        />
        <meta
          name="twitter:description"
          content={post.meta_description || post.excerpt}
        />
        {post.featured_image_url && (
          <meta name="twitter:image" content={post.featured_image_url} />
        )}
        <link
          rel="canonical"
          href={`https://byzas.co/blog/${post.slug}`}
        />
      </Helmet>

      <SchemaMarkup schema={articleSchema} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://byzas.co' },
          { name: 'Blog', url: 'https://byzas.co/blog' },
          { name: post.title, url: `https://byzas.co/blog/${post.slug}` },
        ]}
      />

      <div className="pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-brushed-gold hover:text-brushed-gold/80 transition-default mb-8"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Blog</span>
          </Link>

          {post.featured_image_url && (
            <img
              src={post.featured_image_url}
              alt={post.title}
              loading="lazy"
              decoding="async"
              width={1200}
              height={800}
              className="w-full h-96 object-cover rounded-lg mb-8"
            />
          )}

          {post.category && (
            <span className="inline-block px-3 py-1 bg-brushed-gold/20 text-brushed-gold text-sm font-semibold rounded mb-4">
              {post.category}
            </span>
          )}

          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center space-x-6 text-gray-400 mb-8 pb-8 border-b border-brushed-gold/20">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>{formatDate(post.published_date)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>{post.read_time_minutes} min read</span>
            </div>
          </div>

          <div
            className="blog-article-content prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-gray-300 prose-p:mb-6 prose-p:leading-relaxed prose-a:text-brushed-gold prose-strong:text-white prose-li:text-gray-300 prose-ul:my-6 prose-ol:my-6"
            dangerouslySetInnerHTML={{
              __html: removeDuplicateTitle(post.content, post.title),
            }}
          />

          <div className="mt-12 pt-8 border-t border-brushed-gold/20">
            <Link
              to="/contact"
              className="inline-block px-8 py-3 bg-brushed-gold text-midnight-blue font-semibold rounded hover:bg-brushed-gold/90 transition-default"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
