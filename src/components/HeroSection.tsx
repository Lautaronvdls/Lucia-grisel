import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/practiceData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-16 min-h-[calc(100svh-1rem)] flex items-center bg-[#F7F5F0]"
    >
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left column: Value proposition & conversion CTAs */}
          <div className="md:col-span-7 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-[12.5px] tracking-[0.14em] uppercase text-[#34483F] font-medium">
                {HERO_CONTENT.eyebrow}
              </p>

              <h1 className="mt-5 sm:mt-7 font-serif text-[clamp(2.3rem,4.2vw,3.85rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#333631] max-w-[16ch]">
                {HERO_CONTENT.headline}
              </h1>

              <p className="mt-6 text-[16px] sm:text-[17.5px] leading-[1.7] text-[#333631]/85 max-w-[48ch]">
                {HERO_CONTENT.description}
              </p>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#34483F] text-white text-[14.5px] font-medium hover:bg-[#273830] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#sobre-mi"
                  className="inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] border border-[#34483F]/35 text-[#34483F] text-[14.5px] font-medium hover:border-[#34483F] hover:bg-white/60 transition-colors whitespace-nowrap shrink-0"
                >
                  {HERO_CONTENT.secondaryCta}
                </a>
              </div>
            </div>

            <p className="mt-10 pt-5 border-t border-[#E8E0D5] text-[13.5px] tracking-[0.02em] text-[#333631]/75">
              {HERO_CONTENT.footerLine}
            </p>
          </div>

          {/* Right column: Editorial passe-partout frame sized near native portrait resolution */}
          <div className="md:col-span-5">
            <div className="bg-white border border-[#E8E0D5] rounded-3xl p-6 sm:p-10 max-w-[380px] mx-auto md:ml-auto w-full">
              <EditorialImage
                src={HERO_CONTENT.imageSrc}
                alt={HERO_CONTENT.imageAlt}
                aspectClass="aspect-[4/5] w-full max-w-[260px] mx-auto"
                objectPositionClass="object-top"
                roundedClass="rounded-2xl"
                priority
              />
              <div className="mt-5 pt-4 border-t border-[#E8E0D5] text-center">
                <p className="font-serif text-[20px] leading-snug text-[#333631]">
                  Lucía Grisel Molina
                </p>
                <p className="mt-1 text-[12px] tracking-[0.1em] uppercase text-[#34483F]">
                  Psicóloga Clínica · UBA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
