import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, User, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const cats = new Set(BLOG_POSTS.map((post) => post.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const featuredPost = BLOG_POSTS[0];

  return (
    <>
      <Helmet>
        <title>BYZAS Insights | Executive Travel & VIP Transportation Blog</title>
        <meta
          name="description"
          content="Expert insights on executive protection, VIP transportation, luxury travel in Turkey, and corporate logistics. Professional chauffeur service intelligence from Istanbul's leading provider."
        />
        <meta
          name="keywords"
          content="VIP transportation blog, executive travel Turkey, luxury chauffeur insights, Istanbul business travel, executive protection guide"
        />
        <link rel="canonical" href="https://byzas.co/blog" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">BYZAS Insights</h1>
            <p className="text-xl text-primary-100 mb-8">
              Expert perspectives on executive protection, VIP transportation, and luxury travel
              across Turkey. Professional intelligence for discerning travelers and corporate
              decision-makers.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12 bg-neutral-50 border-b border-neutral-200">
        <div className="container
