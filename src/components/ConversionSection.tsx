import { MessageCircle } from 'lucide-react';
import {
  CONVERSION_CONTENT,
  PRACTICE_IDENTITY,
  buildWhatsAppUrl,
} from '../data/practiceData';

export function ConversionSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="contacto"
      className="py-24 sm:py-32 bg-[#34483F] text-[#F7F5F0]"
    >
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 text-center">
        <div>
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#E8E0D5] font-medium">
            {CONVERSION_CONTENT.eyebrow}
          </p>

          <h2 className="mt-5 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.1] font-normal tracking-[0.005em] text-white mx-auto max-w-[18ch]">
            {CONVERSION_CONTENT.title}
          </h2>

          <p className="mt-6 text-[16.5px] sm:text-[18px] leading-[1.7] tracking-[0.01em] text-[#F7F5F0]/90 mx-auto max-w-[46ch]">
            {CONVERSION_CONTENT.description}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-9 py-4.5 min-h-[56px] bg-[#F7F5F0] text-[#34483F] text-[15.5px] font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>{CONVERSION_CONTENT.ctaLabel}</span>
            </a>

            <a
              href={PRACTICE_IDENTITY.phoneHref}
              className="inline-flex items-center min-h-[44px] px-2 text-[13.5px] tracking-[0.03em] text-[#E8E0D5]/90 hover:text-white tabular-nums underline decoration-[#E8E0D5]/40 underline-offset-4 transition-colors"
            >
              {PRACTICE_IDENTITY.phoneDisplay}
            </a>
          </div>

          <p className="mt-12 pt-8 border-t border-[#F7F5F0]/20 text-[13.5px] tracking-[0.04em] text-[#E8E0D5]">
            {CONVERSION_CONTENT.details.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
