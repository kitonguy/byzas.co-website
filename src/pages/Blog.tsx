import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { supabase, type BlogPost } from '../lib/supabase';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data, error } = await supabase
          .from('blogposts')              // tablo adı: blogposts
          .select('*')
          .eq('published', true)          // alan: published
          .order('publisheddate', {       // alan: publisheddate
            ascending: false,
          });

        if (error) throw error;
        setPosts(data || []);
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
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
      datePublished: post.publisheddate,        // BlogPost tipine uyumlu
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

        {/* Open Graph Tags */}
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

        {/* Twitter Card Tags */}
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

      <section className="relative py-32 bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/hagia_sophia-blog-hero.webp"
            alt="Istanbul Hagia Sophia - BYZAS VIP Travel Blog Executive Transportation Turkey"
            width={1920}
            height={1080}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center opacity-30"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
            BYZAS Insights &amp; Travel Intelligence
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Expert guides on{' '}
            <Link
              to="/services"
              className="text-brushed-gold hover:underline"
            >
              VIP travel
            </Link>
            ,{' '}
            <Link
              to="/services"
              className="text-brushed-gold hover:underline"
            >
              executive protection
            </Link>
            , and luxury transportation across Turkey. Explore{' '}
            <Link
              to="/fleet"
              className="text-brushed-gold hover:underline"
            >
              our Mercedes-Benz fleet
            </Link>{' '}
            or{' '}
            <Link
              to="/contact"
              className="text-brushed-gold hover:underline"
            >
              contact our team
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 bg-midnight-blue border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Featured Topics
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Explore our comprehensive guides on executive transportation and
              luxury travel across Turkey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/services"
              className="p-6 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg transition-all duration-200 group"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold mb-2 transition-default">
                VIP Airport Transfers
              </h3>
              <p className="text-sm text-gray-400">
                Complete guide to seamless arrivals and departures at Turkey's
                major airports
              </p>
            </Link>

            <Link
              to="/services"
              className="p-6 bg-darker-blue border border-brushed-gold/30 hover:border-brushed-gold rounded-lg transition-all duration-200 group"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-brushed-gold mb-2 transition-default">
                Executive Protection
