import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  // GÜNCEL REZERVASYON NUMARASI
  const phoneNumber = "905332262326"; 
  
  // AI ve AEO Dostu, Profesyonel Karşılama Mesajı
  const message = "Hello BYZAS Team, I am interested in your premium chauffeur services in Turkey. Could you please provide more information regarding availability and pricing?";

  const handleClick = () => {
    // Mesajı güvenli bir şekilde linke gömüyoruz
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Google Analytics (gtag) Takibi
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        event_category: 'engagement',
        event_label: 'whatsapp_reservation_click',
        value: 1
      });
    }
    
    // Yeni sekmede aç
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_25px_rgba(37,211,102,0.3)] hover:bg-[#20BA5A] transition-all duration-300 group hover:scale-110"
      aria-label="Chat with BYZAS on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <div className="relative">
        <MessageCircle className="h-7 w-7" />
        {/* Bildirim Baloncuğu - Kullanıcıyı tıklamaya teşvik eder */}
        <span className="absolute -top-3 -right-3 bg-red-600 text-white text-[10px] rounded-full h-5 w-7 flex items-center justify-center font-extrabold shadow-sm border-2 border-white">
          24/7
        </span>
      </div>
      
      {/* Tooltip - Sadece hover durumunda görünür */}
      <span className="absolute right-16 bg-white text-midnight-blue text-xs font-bold py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
        Inquire via WhatsApp
      </span>
    </button>
  );
}