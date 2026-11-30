import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/practiceData';

export function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const contactEl = document.getElementById('contacto');
    let observer: IntersectionObserver | null = null;
    if (contactEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setContactInView(entry.isIntersecting);
        },
        { threshold: 0.1 }
      );
      observer.observe(contactEl);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !contactInView;

  if (!visible) return null;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp con Lucía Grisel Molina"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-2 h-11 min-w-[44px] px-4 sm:px-5 bg-[#34483F] text-white border border-[#F7F5F0]/35 text-[13px] font-medium hover:bg-[#273830] transition-colors whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
