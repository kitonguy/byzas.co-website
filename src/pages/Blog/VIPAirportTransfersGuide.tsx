import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, MessageCircle } from 'lucide-react';

export default function VIPAirportTransfersGuide() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const mainHotline = "+90 543 480 8877";
  const whatsappNum = "+90 533 226 2326";
  const whatsappLink = "https://wa.me/905332262326";

  return (
    <>
      <Helmet>
        <title>VIP Airport Transfers in Istanbul | Complete Guide for Executives</title>
        <meta name="description" content="Comprehensive guide to VIP airport transfers in Istanbul for executives and diplomats. Learn about IST & SAW airports, professional chauffeur services, and secure airport transportation." />
        <meta name="keywords" content="VIP airport transfer Istanbul, Istanbul executive airport transfer, IST SAW airport chauffeur service, Istanbul airport meet and greet" />
        <link rel="canonical" href="https://byzas.co/blog/vip-airport-transfers-istanbul-guide" />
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
            src="/airport-transfer-vip.webp"
            alt="VIP Airport Transfer Istanbul - Professional Chauffeur Service"
            className="hero-image"
            loading="eager"
            fetchPriority="high"
          />

          <span className="category-badge">Istanbul Travel Guide</span>

          <h1 className="title">The Ultimate Guide to VIP Airport Transfers in Istanbul: What Every Executive Should Know</h1>

          <div className="meta">
            <div className="meta-item"><span>👤</span><span>Timurhan Camadan, BYZAS Head of Operations</span></div>
            <div className="meta-item"><span>📅</span><span>December 15, 2024</span></div>
            <div className="meta-item"><span>⏱️</span><span>8 min read</span></div>
          </div>

          <div className="coming-soon">
            <h2>Comprehensive Content Coming Soon</h2>
            <p>We're preparing an in-depth guide covering IST & SAW airports, VIP terminal services, meet-and-greet protocols, secure transportation routes, and professional chauffeur coordination for executive airport transfers in Istanbul.</p>
            <p>In the meantime, our team is available 24/7 to assist with your VIP airport transfer needs.</p>
          </div>

          <div className="contact-bridge">
            <h3>Need VIP Airport Transfer in Istanbul?</h3>
            <p>24/7 professional chauffeur services for IST and SAW airports</p>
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
