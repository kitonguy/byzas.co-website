import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, MessageCircle } from 'lucide-react';

export default function UEFAFinal2026Guide() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "https://wa.me/905332262326";

  return (
    <>
      <Helmet>
        <title>2026 UEFA Europa League Final Istanbul VIP Transportation Guide</title>
        <meta name="description" content="VIP transportation and logistics guide for the 2026 UEFA Europa League Final in Istanbul. Plan airport transfers, match-day routes, and executive transport for sponsors and VIP guests." />
        <meta name="keywords" content="UEFA Europa League Final 2026 Istanbul transport, Beşiktaş Park VIP transfer, UEFA corporate logistics Istanbul, Istanbul match-day chauffeur service" />
        <link rel="canonical" href="https://byzas.co/blog/uefa-europa-league-final-2026-istanbul-vip-transport" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </Helmet>

      <style>{`
        .blog-container * { margin: 0; padding: 0; box-sizing: border-box; }
        .blog-container { font-family: 'Inter', sans-serif; background: #0A1628; color: #D1D5DB; line-height: 1.75; min-height: 100vh; padding: 6rem 2rem 4rem; }
        .blog-inner { max-width: 1200px; margin: 0 auto; }
        .back-link { color: #D4AF37; text-decoration: none; display: inline-block; margin-bottom: 2rem; font-size: 0.95rem; }
        .back-link:hover { text-decoration: underline; }
        .hero-image { width: 100%; border-radius: 0.5rem; margin-bottom: 2rem; }
        .category-badge { display: inline-block; background: #D4AF37; color: #0A1628; padding: 0.5rem 1rem; border-radius: 0.25rem; font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .title { font-family: 'Playfair Display', serif; font-size: 3rem; color: #FFFFFF; margin-bottom: 1.5rem; line-height: 1.2; }
        @media (max-width: 768px) { .title { font-size: 2rem; } }
        .meta { color: #9CA3AF; font-size: 0.9rem; margin-bottom: 3rem; display: flex; gap: 1.5rem; flex-wrap: wrap; }
        .meta-item { display: flex; align-items: center; gap: 0.5rem; }
        .coming-soon { background: rgba(212, 175, 55, 0.1); border: 2px solid #D4AF37; border-radius: 0.5rem; padding: 3rem; margin: 3rem 0; text-align: center; }
        .coming-soon h2 { color: #D4AF37; font-size: 2rem; margin-bottom: 1rem; font-family: 'Playfair Display', serif; }
        .coming-soon p { color: #D1D5DB; margin-bottom: 2rem; font-size: 1.125rem; }
        .contact-bridge { background: linear-gradient(135deg, #D4AF37 0%, #F4E4A0 100%); padding: 2rem; border-radius: 0.5rem; text-align: center; margin: 3rem 0; }
        .contact-bridge h3 { color: #0A1628; font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem; }
        .contact-bridge p { color: #0A1628; margin-bottom: 1.5rem; }
        .contact-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
        .contact-buttons a { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.5rem; border-radius: 0.375rem; font-weight: 600; text-decoration: none; transition: all 0.3s; }
        .btn-phone { background: #0A1628; color: #D4AF37; }
        .btn-phone:hover { background: #0F1E38; }
        .btn-whatsapp { background: #0A1628; color: #D4AF37; }
        .btn-whatsapp:hover { background: #0F1E38; }
      `}</style>

      <div className="blog-container">
        <div className="blog-inner">
          <Link to="/blog" className="back-link">← Back to Blog</Link>

          <img
            src="/besiktas-park-stadium.webp"
            alt="UEFA Europa League Final 2026 Istanbul VIP Transportation"
            className="hero-image"
            loading="eager"
            fetchPriority="high"
          />

          <span className="category-badge">Major Events & VIP Transportation</span>

          <h1 className="title">2026 UEFA Europa League Final Istanbul: VIP Transportation & Corporate Logistics Guide</h1>

          <div className="meta">
            <div className="meta-item"><span>👤</span><span>Timurhan Camadan, BYZAS Founder & CEO</span></div>
            <div className="meta-item"><span>📅</span><span>December 26, 2025</span></div>
            <div className="meta-item"><span>⏱️</span><span>10 min read</span></div>
          </div>

          <div className="coming-soon">
            <h2>Comprehensive Content Coming Soon</h2>
            <p>We're developing an extensive VIP transportation and logistics planning guide for the 2026 UEFA Europa League Final at Beşiktaş Park. Topics will include airport transfers, match-day route coordination, executive transport for sponsors, VIP hospitality logistics, and UEFA corporate event management.</p>
            <p>Contact us to coordinate your UEFA Final transportation needs.</p>
          </div>

          <div className="contact-bridge">
            <h3>UEFA Final 2026 VIP Transportation</h3>
            <p>Professional logistics coordination for sponsors and VIP guests in Istanbul</p>
            <div className="contact-buttons">
              <a href={`tel:${mainHotline.replace(/\s/g, '')}`} className="btn-phone">
                <Phone size={18} /> {mainHotline}
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <MessageCircle size={18} /> WhatsApp {whatsappNum}
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
