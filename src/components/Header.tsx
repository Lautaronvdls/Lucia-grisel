import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS, PRACTICE_IDENTITY } from '../data/practiceData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E8E0D5]'
          : 'bg-[#F7F5F0]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-14 lg:h-[68px] flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-serif text-[19px] sm:text-[21px] font-medium tracking-tight text-[#333631] whitespace-nowrap shrink-0"
        >
          {PRACTICE_IDENTITY.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] text-[#333631]/85 hover:text-[#34483F] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#879688]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] bg-[#34483F] text-white text-[13px] font-medium hover:bg-[#273830] transition-colors whitespace-nowrap shrink-0"
          >
            Solicitar una consulta
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#333631] hover:text-[#34483F] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Menú móvil"
          className="lg:hidden bg-[#F7F5F0] border-b border-[#E8E0D5] px-5 pb-6 pt-2"
        >
          <ul className="divide-y divide-[#E8E0D5]">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[46px] text-[15px] text-[#333631] hover:text-[#34483F] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full min-h-[46px] px-5 py-3 bg-[#34483F] text-white text-[14px] font-medium hover:bg-[#273830] transition-colors"
            >
              Solicitar una consulta
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
