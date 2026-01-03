import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  // SENİN KODUNDAKİ DOĞRU NUMARA:
  const phoneNumber = "905332262326"; 
  const message = "Hello, I would like to inquire about your chauffeur services.";

  const handleClick = () => {
    // Mesajı linke gömüyoruz
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Analytics Takibi (Aynen koruduk)
    if (window.gtag) {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'engagement',
        event_label: 'whatsapp_click',
      });
    }
    
    // Yeni linki aç
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20BA5A] transition-default group animate-pulse hover:animate-none"
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
        24/7
      </span>
    </button>
  );
}