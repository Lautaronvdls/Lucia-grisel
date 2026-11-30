import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { PRACTICE_IDENTITY } from '../data/practiceData';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#333631]/45 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="bg-[#F7F5F0] border border-[#E8E0D5] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 text-[#333631]"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E8E0D5]">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#34483F] font-medium">
              Información legal y confidencialidad
            </p>
            <h2
              id="privacy-modal-title"
              className="mt-1.5 font-serif text-[28px] leading-[1.2] font-normal text-[#333631]"
            >
              Política de Privacidad
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar política de privacidad"
            className="w-11 h-11 inline-flex items-center justify-center text-[#333631] hover:text-[#34483F] border border-transparent hover:border-[#E8E0D5] transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-[14.5px] leading-[1.75] text-[#333631]/85">
          <section>
            <h3 className="font-serif text-[20px] text-[#333631] mb-1.5">
              1. Titular del espacio profesional
            </h3>
            <p>
              Este sitio corresponde a la práctica clínica de{' '}
              <strong>{PRACTICE_IDENTITY.name}</strong>,{' '}
              {PRACTICE_IDENTITY.profession}, graduada de la{' '}
              {PRACTICE_IDENTITY.degree}, con atención presencial en{' '}
              {PRACTICE_IDENTITY.locationFull} y modalidad online.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-[20px] text-[#333631] mb-1.5">
              2. Confidencialidad y contacto directo
            </h3>
            <p>
              El sitio no recopila historias clínicas ni almacena datos
              personales de navegación. La comunicación inicial se realiza de
              forma directa por WhatsApp o teléfono únicamente para brindar
              información sobre modalidades de atención y coordinar un primer
              encuentro, bajo secreto profesional y conforme a la Ley Nacional
              N.º 25.326 de Protección de Datos Personales.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-[20px] text-[#333631] mb-1.5">
              3. Cookies y analítica
            </h3>
            <p>
              Esta página no utiliza cookies publicitarias ni herramientas de
              seguimiento comercial.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-5 border-t border-[#E8E0D5] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 min-h-[44px] bg-[#34483F] text-white text-[13.5px] font-medium hover:bg-[#273830] transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
