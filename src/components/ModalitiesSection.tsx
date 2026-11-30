import { ArrowRight } from 'lucide-react';
import { MODALITIES_CONTENT } from '../data/practiceData';
import { EditorialImage } from './EditorialImage';

export function ModalitiesSection() {
  return (
    <section
      id="modalidades"
      className="py-20 sm:py-28 bg-white border-t border-[#E8E0D5]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[52ch]">
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#34483F] font-medium mb-4">
            {MODALITIES_CONTENT.eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.13] font-normal text-[#333631]">
            {MODALITIES_CONTENT.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {MODALITIES_CONTENT.options.map((option) => (
            <article
              key={option.id}
              className="bg-[#F7F5F0] border border-[#E8E0D5] flex flex-col justify-between"
            >
              <div>
                <EditorialImage
                  src={option.imageSrc}
                  alt={option.imageAlt}
                  aspectClass="aspect-[4/3]"
                  className="[&_div]:border-0 [&_div]:border-b [&_div]:border-[#E8E0D5]"
                />

                <div className="p-7 sm:p-9">
                  <p className="text-[12px] tracking-[0.12em] uppercase text-[#34483F] font-medium">
                    {option.label}
                  </p>
                  <h3 className="mt-2 font-serif text-[30px] sm:text-[32px] leading-[1.15] font-normal text-[#333631]">
                    {option.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#333631] font-medium">
                    {option.description}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#333631]/80">
                    {option.detail}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-7 sm:px-9 sm:pb-9 pt-2">
                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-[#34483F] text-white text-[14px] font-medium hover:bg-[#273830] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{MODALITIES_CONTENT.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
