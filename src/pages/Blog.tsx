import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

// BlogPost.tsx ile aynı tip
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

// BlogPost.tsx ile AYNI POSTS dizisini buraya da koyuyoruz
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
  // Yeni yazılar geldikçe buraya da ekle
];

export default function Blog() {
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Asenkron / API yok; statik listeden dolduruyoruz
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
    <div className="pt-20">
      <Helmet>
        <title>BYZAS Insights | Executive Travel Guides for Turkey</title>
        <meta
          name="description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel, and corporate logistics across Istanbul, Ankara, Bodrum, Izmir, and Antalya."
        />
        <meta
          name="keywords"
          content="luxury travel guide Turkey, VIP airport transfer Istanbul guide, executive protection Turkey, Bodrum luxury travel tips, Ankara business travel, corporate roadshow logistics Turkey"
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
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

// BlogPost.tsx ile aynı tip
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

// BlogPost.tsx ile AYNI POSTS dizisini buraya da koyuyoruz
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
  // Yeni yazılar geldikçe buraya da ekle
];

export default function Blog() {
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Asenkron / API yok; statik listeden dolduruyoruz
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
    <div className="pt-20">
      <Helmet>
        <title>BYZAS Insights | Executive Travel Guides for Turkey</title>
        <meta
          name="description"
          content="Expert guides on VIP airport transfers, executive protection, luxury travel, and corporate logistics across Istanbul, Ankara, Bodrum, Izmir, and Antalya."
        />
        <meta
          name="keywords"
          content="luxury travel guide Turkey, VIP airport transfer Istanbul guide, executive protection Turkey, Bodrum luxury travel tips, Ankara business travel, corporate roadshow logistics Turkey"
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
