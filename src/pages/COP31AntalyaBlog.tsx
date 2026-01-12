import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function COP31AntalyaBlog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('h2[id], h3[id]');
      const navLinks = document.querySelectorAll('.sidebar-toc a');

      let currentSection = '';
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          currentSection = section.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Helmet>
        <title>COP31 Antalya 2026 VIP Transport & Delegation Guide</title>
        <meta name="description" content="COP31 Antalya Nov 9-20, 2026. Professional delegation logistics, secure transfers, Mercedes fleet, Blue Zone access for 40,000+ climate summit attendees." />
        <link rel="canonical" href="https://byzas.co/blog/cop31-antalya-2026-vip-transportation" />

        <meta property="og:title" content="COP31 Antalya 2026: VIP Transportation & Delegation Logistics Guide" />
        <meta property="og:description" content="Professional planning guide for COP31 Antalya 2026 with secure transportation solutions." />
        <meta property="og:image" content="https://byzas.co/cop31-hero.webp" />
        <meta property="og:url" content="https://byzas.co/blog/cop31-antalya-2026-vip-transportation" />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="BYZAS Chauffeur Services" />
        <meta property="article:published_time" content="2026-01-06T09:00:00+03:00" />
        <meta property="article:modified_time" content="2026-01-06T09:00:00+03:00" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="COP31 Antalya 2026: VIP Transportation & Delegation Guide" />
        <meta name="twitter:description" content="Professional planning guide for COP31 Antalya 2026 with secure transportation solutions." />
        <meta name="twitter:image" content="https://byzas.co/cop31-hero.webp" />

        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "headline": "COP31 Antalya 2026: Complete VIP Transportation & Delegation Logistics Guide",
                "description": "Professional delegation logistics, secure transfers, and Mercedes fleet coordination for COP31 Antalya climate summit Nov 9-20, 2026.",
                "author": {
                  "@type": "Person",
                  "name": "Timurhan Camadan",
                  "jobTitle": "Founder & CEO",
                  "url": "https://byzas.co",
                  "description": "Founder and CEO of BYZAS Chauffeur Services, specializing in diplomatic transportation and executive protection across Turkey with 15+ years coordinating high-security logistics for NATO exercises, G20 summits, and presidential visits."
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "BYZAS Chauffeur Services",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://byzas.co/logo.png"
                  }
                },
                "datePublished": "2026-01-06T09:00:00+03:00",
                "dateModified": "2026-01-06T09:00:00+03:00",
                "image": [
                  "https://byzas.co/cop31-hero.webp",
                  "https://byzas.co/cop31-antalya.webp",
                  "https://byzas.co/mercedes_benz_v_class_hero.webp"
                ],
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": "https://byzas.co/blog/cop31-antalya-2026-vip-transportation"
                }
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "When exactly is COP31 Antalya 2026?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "COP31 runs from November 9-20, 2026 (12 days). Most delegates arrive November 8-9 and depart November 20-21."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How far is Antalya Airport from the conference venue?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Antalya Expo Center is approximately 15 kilometers (9 miles) from Antalya Airport (AYT), requiring 20-30 minutes under normal traffic conditions."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do chauffeurs need special credentials for COP31?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. Chauffeurs entering UN Blue Zone areas require advance security clearance and vehicle inspection approvals from Turkish National Police and UN security teams."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Should we book transportation now for November 2026?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Absolutely. Antalya's premium chauffeur capacity will be fully booked by summer 2026. Delegations should secure transportation 6-9 months in advance."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can the same chauffeur team serve us in Istanbul, Ankara, and Antalya?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. BYZAS coordinates multi-city itineraries with the same chauffeur team for continuity, or provides seamless handoffs between regional teams if preferred."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What languages do BYZAS chauffeurs speak?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "All BYZAS chauffeurs are fluent in English. Many also speak German, French, Arabic, or Russian depending on delegation requirements."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Are armored vehicles available for COP31?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. Mercedes S-Class and Sprinter vehicles with B6/B7 ballistic protection are available for delegations requiring enhanced security. Advance booking required."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://byzas.co"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Blog",
                    "item": "https://byzas.co/blog"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "COP31 Antalya 2026",
                    "item": "https://byzas.co/blog/cop31-antalya-2026-vip-transportation"
                  }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      {/* ... DİĞER TÜM İÇERİK AYNI KALIR ... */}

      <style>{`
        .cop31-blog-container * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .cop31-blog-container {
          font-family: 'Inter', sans-serif;
          background: #0A1628;
          color: #D1D5DB;
          line-height: 1.75;
          min-height: 100vh;
        }

        .cop31-blog-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .cop31-back-link {
          color: #D4AF37;
          text-decoration: none;
          display: inline-block;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .cop31-back-link:hover {
          text-decoration: underline;
        }

        .cop31-hero-image {
          width: 100%;
          border-radius: 0.5rem;
          margin-bottom: 2rem;
        }

        .cop31-category-badge {
          display: inline-block;
          background: #D4AF37;
          color: #0A1628;
          padding: 0.5rem 1rem;
          border-radius: 0.25rem;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .cop31-title {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          color: #FFFFFF;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .cop31-meta-info {
          color: #9CA3AF;
          font-size: 0.95rem;
          margin-bottom: 3rem;
        }

        .cop31-content-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 3rem;
          margin-top: 2rem;
        }

        @media (max-width: 1024px) {
          .cop31-content-grid {
            grid-template-columns: 1fr;
          }

          .cop31-title {
            font-size: 2rem;
          }
        }

        .cop31-main-content {
          min-width: 0;
        }

        .cop31-quick-answer {
          background: #FFFFFF;
          border-left: 4px solid #D4AF37;
          padding: 2rem;
          border-radius: 0.5rem;
          margin-bottom: 3rem;
        }

        .cop31-quick-answer h2 {
          color: #D4AF37;
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          font-family: 'Playfair Display', serif;
        }

        .cop31-quick-answer p {
          color: #000000;
          margin: 0 0 1.5rem 0;
        }

        .cop31-quick-answer a {
          color: #D4AF37;
          font-weight: 600;
          text-decoration: underline;
        }

        .cta-button-gold {
          display: inline-block;
          background: #D4AF37;
          color: #0A1628;
          padding: 0.875rem 1.75rem;
          border-radius: 0.375rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
        }

        .cta-button-gold:hover {
          background: #B8941F;
        }

        .cop31-content-image {
          width: 100%;
          border-radius: 0.5rem;
          margin: 2rem 0;
        }

        .cop31-white-box {
          background: #FFFFFF;
          padding: 2rem;
          border-radius: 0.5rem;
          margin: 3rem 0;
        }

        .cop31-white-box h2,
        .cop31-white-box h3 {
          color: #000000;
          margin-top: 1.5rem;
        }

        .cop31-white-box h2:first-child,
        .cop31-white-box h3:first-child {
          margin-top: 0;
        }

        .cop31-white-box p {
          color: #000000;
        }

        .cop31-white-box strong {
          color: #000000;
          font-weight: 700;
        }

        .cop31-white-box a {
          color: #D4AF37;
        }

        .cop31-main-content h2 {
          color: #FFFFFF;
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: bold;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
        }

        .cop31-main-content h2:first-child {
          margin-top: 0;
        }

        .cop31-main-content h3 {
          color: #FFFFFF;
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }

        .cop31-main-content p {
          color: #1a1a1a;
          margin-bottom: 1.5rem;
          background: #FFFFFF;
          padding: 1rem;
          border-radius: 0.25rem;
        }

        .cop31-main-content a {
          color: #D4AF37;
          text-decoration: underline;
        }

        .cop31-main-content a:hover {
          color: #B8941F;
        }

        .cop31-main-content ul,
        .cop31-main-content ol {
          color: #1a1a1a;
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
          background: #FFFFFF;
          padding: 1rem 1rem 1rem 2.5rem;
          border-radius: 0.25rem;
        }

        .cop31-main-content li {
          margin-bottom: 0.5rem;
        }

        .cop31-main-content strong {
          color: #000000;
          font-weight: 600;
        }

        .sidebar-toc {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 0.5rem;
          padding: 1.5rem;
          position: sticky;
          top: 100px;
        }

        .sidebar-toc h3 {
          color: #FFFFFF;
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }

        .sidebar-toc ul {
          list-style: none;
          padding: 0;
        }

        .sidebar-toc li {
          margin-bottom: 0.75rem;
        }

        .sidebar-toc a {
          color: #D1D5DB;
          text-decoration: none;
          font-size: 0.95rem;
          transition: color 0.2s;
        }

        .sidebar-toc a:hover,
        .sidebar-toc a.active {
          color: #D4AF37;
        }

        .cop31-faq-item {
          background: #FFFFFF;
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 0.5rem;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .cop31-faq-item h3 {
          color: #D4AF37;
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .cop31-faq-item p {
          color: #000000;
          margin: 0;
          background: transparent;
          padding: 0;
        }

        .cop31-share-buttons {
          text-align: center;
          margin: 2rem 0;
        }

        .cop31-share-buttons p {
          color: #9CA3AF;
          margin-bottom: 1rem;
          background: transparent;
          padding: 0;
        }

        .cop31-share-buttons a {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          margin: 0 0.5rem;
          border: 2px solid;
          border-radius: 0.375rem;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s;
        }

        .share-linkedin {
          border-color: #0A66C2;
          color: #0A66C2;
        }

        .share-linkedin:hover {
          background: #0A66C2;
          color: #FFFFFF;
        }

        .share-twitter {
          border-color: #1DA1F2;
          color: #1DA1F2;
        }

        .share-twitter:hover {
          background: #1DA1F2;
          color: #FFFFFF;
        }

        .share-email {
          border-color: #D4AF37;
          color: #D4AF37;
        }

        .share-email:hover {
          background: #D4AF37;
          color: #0A1628;
        }

        .cop31-related-articles {
          margin-top: 4rem;
          padding-top: 3rem;
          border-top: 2px solid rgba(212, 175, 55, 0.2);
        }

        .cop31-related-articles h2 {
          color: #FFFFFF;
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 2rem;
          margin-top: 0;
        }

        .cop31-related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .cop31-related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .cop31-related-grid {
            grid-template-columns: 1fr;
          }
        }

        .cop31-related-card {
          background: rgba(10, 22, 40, 0.8);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 0.5rem;
          overflow: hidden;
          transition: all 0.3s ease;
          display: block;
          text-decoration: none;
        }

        .cop31-related-card:hover {
          border-color: #D4AF37;
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
        }

        .cop31-related-card-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .cop31-related-card:hover .cop31-related-card-image {
          transform: scale(1.05);
        }

        .cop31-related-card-content {
          padding: 1.5rem;
        }

        .cop31-related-category {
          display: inline-block;
          background: rgba(212, 175, 55, 0.2);
          color: #D4AF37;
          padding: 0.25rem 0.75rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .cop31-related-card-title {
          color: #FFFFFF;
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
          line-height: 1.4;
          transition: color 0.2s;
        }

        .cop31-related-card:hover .cop31-related-card-title {
          color: #D4AF37;
        }

        .cop31-related-card-excerpt {
          color: #9CA3AF;
          font-size: 0.875rem;
          line-height: 1.6;
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .cop31-related-card-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.75rem;
          color: #6B7280;
        }

        .cop31-related-card-meta span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
      `}</style>

      <div className="cop31-blog-container">
        <div className="cop31-blog-inner">
          <Link to="/blog" className="cop31-back-link">← Back to Blog</Link>

          <img
            src="/cop31-hero.webp"
            alt="COP31 Antalya 2026 venue and Mediterranean coast"
            className="cop31-hero-image"
          />

          <div className="cop31-category-badge">Security & Executive Protection</div>

          <h1 className="cop31-title">
            COP31 Antalya 2026: Complete VIP Transportation & Delegation Logistics Guide
          </h1>

          <div className="cop31-meta-info">
            <span>January 6, 2026</span> • <span>12 min read</span>
          </div>

          <div className="cop31-content-grid">
            <div className="cop31-main-content">
              {/* ... TÜM İÇERİK AYNI KALIR ... */}
            </div>

            <div className="cop31-sidebar">
              <div className="sidebar-toc">
                <h3>📋 Contents</h3>
                <ul>
                  <li><a href="#cop31-overview">COP31 Overview</a></li>
                  <li><a href="#venue-details">Antalya Venue Details</a></li>
                  <li><a href="#transportation-logistics">Transportation Logistics</a></li>
                  <li><a href="#security-protocols">Security Protocols</a></li>
                  <li><a href="#delegation-services">Delegation Services</a></li>
                  <li><a href="#antalya-guide">Antalya: Beyond Conference</a></li>
                  <li><a href="#multi-city">Multi-City Coordination</a></li>
                  <li><a href="#common-mistakes">Common Mistakes</a></li>
                  <li><a href="#faq">FAQ</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
