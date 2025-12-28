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

// 2) Statik blog post listesi
// NOT: Şimdilik bir örnek kayıt koydum; kendi gerçek içeriğinle dolduracaksın.
const POSTS: BlogPostType[] = [
  {
    slug: 'bodrum-luxury-travel-private-driver',
    title: 'Bodrum Luxury Travel with Private Driver',
    excerpt:
      'A complete guide to luxury ground transportation and private chauffeur services in Bodrum.',
    content:
      '<p>This is a placeholder HTML content for the Bodrum luxury travel article. Replace this with your real article HTML.</p>',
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
  // Yeni yazılar geldikçe buraya aynı yapıda ekle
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
        <meta property="article:modified_time" content={post.updated_date} />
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
