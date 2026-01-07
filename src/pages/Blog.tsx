import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight, User, Search, Phone, MessageCircle } from 'lucide-react';
import { supabase, BlogPost } from '../lib/supabase';
import { BLOG_POSTS } from '../data/blogPosts';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

export default function Blog() {
  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "905332262326";

  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('published_date', { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setPosts(data);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const categories = ['all', ...new Set(posts.map(post => post.category).filter(Boolean))];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const blogSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': 'https://byzas.co/blog/#blog',
        'name': 'BYZAS Insights & Travel Intelligence',
        'description': 'Expert guides on VIP travel, executive protection, and luxury transportation across Turkey.',
        'url': 'https://byzas.co/blog',
        'publisher': {
          '@type': 'Organization',
          'name': 'BYZAS Luxury Chauffeur Services',
          'logo': { '@type': 'ImageObject', 'url': 'https://byzas.co/logo.png' }
        }
      },
      {
        '@type': 'ItemList',
        'itemListElement': posts.map((post, index) => ({
          '@type': 'ListItem',
          'position': index + 1,
          'url': `https://byzas.co/blog/${post.slug}`
        }))
      }
    ]
  };

  return (
    <div className="pt-20">
      <Helmet>
        <title>BYZAS Insights | Executive Travel & Luxury Chauffeur Guides Turkey</title>
        <meta
          name="description"
          content="Professional insights into VIP airport transfers, executive protection, and luxury chauffeur services across Istanbul, Ankara, and Bodrum. 24/7 VIP travel intelligence."
        />
        <meta
          name="keywords"
          content="luxury travel guide Turkey, VIP airport transfer Istanbul guide, executive protection Turkey, Bodrum luxury travel tips, Ankara business travel, corporate roadshow logistics Turkey"
        />
        <link rel="canonical" href="https://byzas.co/blog" />
        <link rel="alternate" type="application/rss+xml" title="BYZAS Blog RSS" href="https://byzas.co/rss.xml" />
      </Helmet>

      <SchemaMarkup schema={blogSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Blog Insights', url: 'https://byzas.co/blog' }
      ]} />

      {/* HERO SECTION */}
      <section className="relative py-32 bg-midnight-blue overflow-hidden">
        <picture>
          <source srcSet="/hagia_sophia-blog-hero.webp" type="image/webp" />
          <img
            src="/hagia_sophia-blog-hero.webp"
            alt="Istanbul Hagia Sophia - BYZAS Executive Travel Intelligence & Luxury Logistics Turkey"
            width="1920"
            height="1080"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-blue/60 via-darker-blue/80 to-midnight-blue"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            BYZAS Insights & <span className="text-brushed-gold">Travel Intelligence</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Expert guides on <Link to="/services" className="text-brushed-gold hover:underline font-bold">VIP travel</Link>, <Link to="/services" className="text-brushed-gold hover:underline font-bold">executive protection</Link>, and luxury transport in Turkey.
          </p>
          
          {/* QUICK CONNECT LEAD BRIDGE */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-2xl mx-auto">
             <div className="flex items-center gap-3">
                <Phone className="text-brushed-gold" size={20} />
                <div className="text-left">
                  <p className="text-[10px] uppercase text-gray-500 font-bold">24/7 Ops Hotline</p>
                  <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="text-white font-bold hover:text-brushed-gold transition-colors">{mainHotline}</a>
                </div>
             </div>
             <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>
             <div className="flex items-center gap-3">
                <MessageCircle className="text-green-500" size={20} />
                <div className="text-left">
                  <p className="text-[10px] uppercase text-gray-500 font-bold">WhatsApp Reservation</p>
                  <a href={`https://wa.me/${whatsappLink}`} className="text-white font-bold hover:text-green-500 transition-colors">{whatsappNum}</a>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* FEATURED TOPICS (SEO SILOS) */}
      <section className="py-16 bg-darker-blue border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Core Knowledge Hubs</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Navigate our specialized resources for high-profile transportation across the Turkish Republic.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: 'VIP Airport Transfers', d: 'Comprehensive guide to seamless arrivals at IST, SAW, and BJV.', l: '/services' },
              { t: 'Executive Protection', d: 'Security protocols and Special Forces transport for VIPs.', l: '/services' },
              { t: 'Mercedes Fleet Guide', d: 'Detailed specs of our S-Class, V-Class, and VIP Sprinters.', l: '/fleet' },
              { t: '50 Years of Excellence', d: 'Our heritage in the Turkish automotive industry since 1975.', l: '/about-us' }
            ].map((topic, i) => (
              <Link key={i} to={topic.l} className="p-8 bg-midnight-blue border border-white/5 rounded-2xl hover:border-brushed-gold/40 transition-all group shadow-xl">
                <h3 className="text-lg font-bold text-white group-hover:text-brushed-gold mb-3 transition-colors">{topic.t}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{topic.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES FEED */}
      <section className="py-24 bg-midnight-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length > 0 && (
            <div className="mb-16 space-y-8">
              <div className="max-w-2xl mx-auto relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-brushed-gold transition-colors" />
                <input
                  type="search"
                  placeholder="Search travel intelligence database..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-darker-blue border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-brushed-gold transition-all shadow-inner"
                />
              </div>

              {categories.length > 1 && (
                <div className="flex flex-wrap justify-center gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                        selectedCategory === category
                          ? 'bg-brushed-gold text-midnight-blue shadow-lg scale-105'
                          : 'bg-darker-blue border border-white/10 text-gray-400 hover:border-brushed-gold hover:text-white'
                      }`}
                    >
                      {category === 'all' ? 'All Knowledge Resources' : category}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-brushed-gold border-r-transparent"></div>
              <p className="mt-6 text-gray-400 font-medium animate-pulse">Syncing travel database...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-32 bg-darker-blue rounded-3xl border border-white/5">
                <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-brushed-gold/10 flex items-center justify-center">
                  <User className="w-10 h-10 text-brushed-gold" />
                </div>
                <h2 className="text-3xl font-display font-bold text-white mb-4">Insights Coming Soon</h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto px-4">
                  Our experts are preparing exclusive intelligence on VIP airport transfers, executive security protocols, and luxury transport logistics across Turkey.
                </p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-white mb-4">No matching insights found</h3>
              <p className="text-gray-400 mb-8 italic">"Not all who wander are lost, but we couldn't find that specific term."</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="px-10 py-4 bg-brushed-gold text-midnight-blue font-bold rounded-xl hover:bg-white transition-all shadow-xl"
              >
                Clear Database Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-darker-blue rounded-3xl overflow-hidden border border-white/5 hover:border-brushed-gold/30 transition-all duration-500 group flex flex-col shadow-2xl"
                  >
                    {post.featured_image_url && (
                      <Link to={`/blog/${post.slug}`} className="block overflow-hidden relative aspect-video">
                        <img
                          src={post.featured_image_url}
                          alt={post.title}
                          loading="lazy"
                          width="800" height="450"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-darker-blue via-transparent to-transparent"></div>
                      </Link>
                    )}

                    <div className="p-10 flex flex-col flex-grow">
                      {post.category && (
                        <span className="inline-block self-start px-4 py-1.5 bg-brushed-gold text-midnight-blue text-[10px] font-black uppercase tracking-widest rounded-full mb-6">
                          {post.category}
                        </span>
                      )}

                      <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 group-hover:text-brushed-gold transition-colors leading-tight">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <div className="flex flex-wrap items-center gap-6 text-gray-500 text-xs font-bold mb-8 uppercase tracking-wider">
                        <div className="flex items-center gap-2 border-r border-white/10 pr-6"><Calendar size={14} /> <span>{formatDate(post.published_date)}</span></div>
                        <div className="flex items-center gap-2"><Clock size={14} /> <span>{post.read_time_minutes} MIN READ</span></div>
                      </div>

                      {post.excerpt && (
                        <p className="text-gray-400 leading-relaxed text-lg mb-10 line-clamp-3">{post.excerpt}</p>
                      )}

                      <Link
                        to={`/blog/${post.slug}`}
                        className="mt-auto inline-flex items-center gap-3 text-brushed-gold font-bold hover:gap-5 transition-all text-sm uppercase tracking-widest"
                      >
                        Read Intelligence <ArrowRight size={18} />
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA FOR BLOG */}
      <section className="py-24 bg-brushed-gold text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-midnight-blue mb-8">Need Expert Transportation Logistics?</h2>
            <p className="text-midnight-blue/80 text-xl mb-12 font-medium">Join the global leaders who trust BYZAS for their security and transport requirements across Turkey.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Link to="/contact" className="px-12 py-5 bg-midnight-blue text-white font-bold rounded-2xl shadow-2xl hover:bg-black transition-all">Request a Proposal</Link>
               <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="px-12 py-5 bg-white text-midnight-blue font-bold rounded-2xl shadow-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                  <Phone size={20} /> Operational Support
               </a>
            </div>
         </div>
      </section>
    </div>
  );
}