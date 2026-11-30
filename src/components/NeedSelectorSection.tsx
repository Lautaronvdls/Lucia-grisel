import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  NEED_SECTION_CONTENT,
  buildWhatsAppUrl,
} from '../data/practiceData';

export function NeedSelectorSection() {
  const [selectedId, setSelectedId] = useState<string>(
    NEED_SECTION_CONTENT.items[0].id
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = NEED_SECTION_CONTENT.items;
  const activeItem =
    items.find((item) => item.id === selectedId) ?? items[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextItem = items[nextIndex];
      setSelectedId(nextItem.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="motivos"
      className="py-20 sm:py-28 bg-white border-y border-[#E8E0D5]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[54ch]">
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#34483F] font-medium mb-4">
            {NEED_SECTION_CONTENT.eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.3vw,2.85rem)] leading-[1.12] font-normal text-[#333631]">
            {NEED_SECTION_CONTENT.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: 6 interactive selectable consultation areas */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Motivos frecuentes de consulta"
            className="lg:col-span-6 border-t border-[#E8E0D5]"
          >
            {items.map((item, index) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${item.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`w-full text-left py-4 sm:py-5 px-4 border-b border-[#E8E0D5] flex items-center justify-between gap-4 transition-colors duration-150 min-h-[56px] ${
                    isSelected
                      ? 'bg-[#F7F5F0] text-[#34483F]'
                      : 'bg-white text-[#333631] hover:bg-[#F7F5F0]/60'
                  }`}
                >
                  <span className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`text-[12px] tabular-nums shrink-0 ${
                        isSelected
                          ? 'text-[#34483F] font-medium'
                          : 'text-[#34483F]/70'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="font-serif text-[22px] sm:text-[24px] leading-[1.2] font-normal">
                      {item.label}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-5 h-px transition-all duration-200 shrink-0 ${
                      isSelected ? 'bg-[#34483F] w-7' : 'bg-[#879688]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Contextual description + direct conversion CTA */}
          <div className="lg:col-span-6 bg-[#F7F5F0] border border-[#E8E0D5] p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div
              key={activeItem.id}
              role="tabpanel"
              id={`panel-${activeItem.id}`}
              aria-labelledby={`tab-${activeItem.id}`}
              tabIndex={0}
              className="transition-opacity duration-200"
            >
              <p className="text-[12px] tabular-nums tracking-[0.12em] uppercase text-[#34483F]/85">
                {activeItem.number} · Situación de consulta
              </p>

              <h3 className="mt-3 font-serif text-[30px] sm:text-[34px] leading-[1.15] font-normal text-[#333631]">
                {activeItem.label}
              </h3>

              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.75] text-[#333631]/85 max-w-[46ch]">
                {activeItem.description}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E8E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#34483F] text-white text-[14.5px] font-medium hover:bg-[#273830] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{NEED_SECTION_CONTENT.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <span className="text-[13px] text-[#333631]/75">
                Espacio confidencial y sin juicios
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
