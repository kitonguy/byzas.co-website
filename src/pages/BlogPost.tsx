import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Clock, Calendar, User, ArrowLeft, List } from 'lucide-react';
import { supabase, BlogPost as BlogPostType } from '../lib/supabase';
import { BLOG_POSTS } from '../data/blogPosts';
import SchemaMarkup from '../components/Shared/SchemaMarkup';
import BreadcrumbSchema from '../components/BreadcrumbSchema';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([]);

  useEffect(() => {
    if (slug) {
      fetchPost(slug);
    }
  }, [slug]);

  const fetchPost = async (slug: string) => {
    try {
      if (!supabase) {
        const staticPost = BLOG_POSTS.find(p => p.slug === slug);
        setPost(staticPost || null);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPost(data);
      } else {
        const staticPost = BLOG_POSTS.find(p => p.slug === slug);
        setPost(staticPost || null);
      }
    } catch (error) {
      console.error('Error fetching post:', error);

      const staticPost = BLOG_POSTS.find(p => p.slug === slug);
      setPost(staticPost || null);
    } finally {
      setLoading(false);
    }
  };

  // Fetch related posts based on category
  useEffect(() => {
    const fetchRelatedPosts = async () => {
      if (!post) return;

      try {
        if (!supabase) {
          const staticRelated = BLOG_POSTS
            .filter(p => p.slug !== post.slug)
            .filter(p => !post.category || p.category === post.category)
            .slice(0, 3);

          if (staticRelated.length < 3) {
            const moreStatic = BLOG_POSTS
              .filter(p => p.slug !== post.slug)
              .filter(p => !staticRelated.find(sr => sr.slug === p.slug))
              .slice(0, 3 - staticRelated.length);

            setRelatedPosts([...staticRelated, ...moreStatic]);
          } else {
            setRelatedPosts(staticRelated);
          }
          return;
        }

        // First try to get posts from same category
        let query = supabase
          .from('blog_posts')
          .select('*')
          .eq('published', true)
          .neq('slug', post.slug)
          .order('published_date', { ascending: false })
          .limit(3);

        if (post.category) {
          query = query.eq('category', post.category);
        }

        const { data, error } = await query;

        if (error) throw error;

        // If we got less than 3 posts, fetch more without category filter
        if (data && data.length < 3) {
          const { data: morePosts } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('published', true)
            .neq('slug', post.slug)
            .order('published_date', { ascending: false })
            .limit(3 - data.length);

          setRelatedPosts([...data, ...(morePosts || [])]);
        } else {
          setRelatedPosts(data || []);
        }
      } catch (error) {
        console.error('Error fetching related posts:', error);

        const staticRelated = BLOG_POSTS
          .filter(p => p.slug !== post.slug)
          .filter(p => !post.category || p.category === post.category)
          .slice(0, 3);

        if (staticRelated.length < 3) {
          const moreStatic = BLOG_POSTS
            .filter(p => p.slug !== post.slug)
            .filter(p => !staticRelated.find(sr => sr.slug === p.slug))
            .slice(0, 3 - staticRelated.length);

          setRelatedPosts([...staticRelated, ...moreStatic]);
        } else {
          setRelatedPosts(staticRelated);
        }
      }
    };

    fetchRelatedPosts();
  }, [post]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const generateSlug = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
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

  const generateTableOfContents = (content: string): { content: string; toc: TocItem[] } => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;

    const headings = tempDiv.querySelectorAll('h2, h3');
    const tocItems: TocItem[] = [];

    headings.forEach((heading) => {
      const text = heading.textContent?.trim() || '';
      const level = parseInt(heading.tagName.substring(1));
      const id = generateSlug(text);

      heading.setAttribute('id', id);
      tocItems.push({ id, text, level });
    });

    return { content: tempDiv.innerHTML, toc: tocItems };
  };

  useEffect(() => {
    if (post) {
      const cleanedContent = removeDuplicateTitle(post.content, post.title);
      const { content: processedContent, toc: tocItems } = generateTableOfContents(cleanedContent);

      // Update DOM with IDs
      const contentElement = document.querySelector('.blog-article-content');
      if (contentElement) {
        contentElement.innerHTML = processedContent;
      }

      setToc(tocItems);
    }
  }, [post]);

  // Intersection Observer for active section
  useEffect(() => {
    if (toc.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    toc.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [toc]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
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
          <h1 className="text-4xl font-display font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-gray-300 mb-8">The article you're looking for doesn't exist or has been removed.</p>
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
        <meta name="description" content={post.meta_description || post.excerpt} />
        {post.meta_keywords && <meta name="keywords" content={post.meta_keywords} />}
        <meta property="og:title" content={post.meta_title || post.title} />
        <meta property="og:description" content={post.meta_description || post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://byzas.co/blog/${post.slug}`} />
        {post.featured_image_url && <meta property="og:image" content={post.featured_image_url} />}
        <meta property="article:published_time" content={post.published_date} />
        <meta property="article:modified_time" content={post.updated_date} />
        <meta property="article:author" content={post.author} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.meta_title || post.title} />
        <meta name="twitter:description" content={post.meta_description || post.excerpt} />
        {post.featured_image_url && <meta name="twitter:image" content={post.featured_image_url} />}
        <link rel="canonical" href={`https://byzas.co/blog/${post.slug}`} />
      </Helmet>

      <SchemaMarkup schema={articleSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://byzas.co' },
        { name: 'Blog', url: 'https://byzas.co/blog' },
        { name: post.title, url: `https://byzas.co/blog/${post.slug}` }
      ]} />

      <div className="pt-20 bg-darker-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-brushed-gold hover:text-brushed-gold/80 transition-default mb-8"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Blog</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              {post.featured_image_url && (
                <img
                  src={post.featured_image_url}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="800"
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

              <div className="flex flex-wrap items-center gap-4 text-gray-400 mb-8 pb-8 border-b border-brushed-gold/20">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span className="text-sm">{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span className="text-sm">{formatDate(post.published_date)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span className="text-sm">{post.read_time_minutes} min read</span>
                </div>
              </div>

              <div
                className="blog-article-content prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-white prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-gray-300 prose-p:mb-6 prose-p:leading-relaxed prose-a:text-brushed-gold prose-a:hover:text-brushed-gold/80 prose-strong:text-white prose-li:text-gray-300 prose-ul:my-6 prose-ol:my-6"
              />

              <div className="mt-12 pt-8 border-t border-brushed-gold/20">
                <Link
                  to="/contact"
                  className="inline-block px-8 py-3 bg-brushed-gold text-midnight-blue font-semibold rounded hover:bg-brushed-gold/90 transition-default"
                >
                  Request a Quote
                </Link>
              </div>

              {/* Related Articles Section */}
              {relatedPosts.length > 0 && (
                <div className="mt-16 pt-12 border-t border-brushed-gold/20">
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
                    Related Articles
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        to={`/blog/${relatedPost.slug}`}
                        className="bg-midnight-blue border border-brushed-gold/30 rounded-lg overflow-hidden hover:border-brushed-gold transition-all duration-200 group"
                      >
                        {relatedPost.featured_image_url && (
                          <img
                            src={relatedPost.featured_image_url}
                            alt={relatedPost.title}
                            loading="lazy"
                            width="400"
                            height="250"
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        <div className="p-6">
                          {relatedPost.category && (
                            <span className="inline-block px-2 py-1 bg-brushed-gold/20 text-brushed-gold text-xs font-semibold rounded mb-3">
                              {relatedPost.category}
                            </span>
                          )}
                          <h3 className="text-xl font-semibold text-white group-hover:text-brushed-gold mb-3 transition-default line-clamp-2">
                            {relatedPost.title}
                          </h3>
                          {relatedPost.excerpt && (
                            <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">
                              {relatedPost.excerpt}
                            </p>
                          )}
                          <div className="flex items-center gap-3 mt-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(relatedPost.published_date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {relatedPost.read_time_minutes} min
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Table of Contents Sidebar */}
            {toc.length > 0 && (
              <div className="lg:col-span-4">
                <div className="sticky top-24">
                  <div className="bg-midnight-blue border border-brushed-gold/30 rounded-lg p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <List className="h-5 w-5 text-brushed-gold" />
                      <h3 className="text-lg font-semibold text-white">Table of Contents</h3>
                    </div>
                    <nav className="space-y-2">
                      {toc.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => scrollToHeading(item.id)}
                          className={`
                            block w-full text-left py-2 px-3 rounded transition-all duration-200
                            ${item.level === 3 ? 'pl-6 text-sm' : 'text-base'}
                            ${
                              activeId === item.id
                                ? 'bg-brushed-gold/20 text-brushed-gold font-semibold'
                                : 'text-gray-400 hover:text-white hover:bg-brushed-gold/10'
                            }
                          `}
                        >
                          {item.text}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
