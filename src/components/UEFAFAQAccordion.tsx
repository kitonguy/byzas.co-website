import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

export default function UEFAFAQAccordion() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      question: 'When and where is the 2026 UEFA Europa League Final?',
      answer: 'The UEFA Europa League Final will be held on 20 May 2026 at Beşiktaş Stadium in Istanbul, Turkey. UEFA officially confirmed the venue on 22 May 2024. The stadium capacity is 42,590.',
    },
    {
      question: 'Can I book a return trip after the UEFA Final?',
      answer: 'Yes. Round-trip bookings include post-match standby. Your chauffeur monitors match timing via UEFA app and positions the vehicle at VIP exits 10 minutes before final whistle. No rush, no stress.',
    },
    {
      question: 'Do you provide airport transfers for UEFA Final visitors?',
      answer: 'Absolutely. We offer seamless IST (Istanbul Airport) and SAW (Sabiha Gökçen) pickup with flight monitoring. Land, clear customs, and your chauffeur is waiting with name board. Direct stadium transfer included.',
    },
    {
      question: 'What happens if the match goes to extra time or penalties?',
      answer: 'No extra charges. Our operations center tracks live match status and adjusts pickup timing automatically. Your chauffeur waits as long as needed—it\'s included in the service.',
    },
    {
      question: 'How far in advance should I book for the UEFA Final?',
      answer: 'We recommend booking at minimum 2-3 weeks ahead. VIP transfers for major UEFA events typically sell out 30+ days before match day. Priority reservations: +90 543 480 8877 or WhatsApp +90 533 226 2326.',
    },
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden">
          <button
            onClick={() => setOpenFaq(openFaq === index ? null : index)}
            className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-800 transition-colors"
          >
            <span className="font-bold text-white">{faq.question}</span>
            <ChevronDown className={`h-5 w-5 text-amber-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
          </button>
          {openFaq === index && (
            <div className="px-8 py-6 bg-slate-950/50 border-t border-white/5 text-slate-400 leading-relaxed">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
