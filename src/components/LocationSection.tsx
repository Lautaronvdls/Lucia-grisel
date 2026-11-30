import { MapPin, Navigation } from 'lucide-react';
import { LOCATION_CONTENT } from '../data/practiceData';

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="py-20 sm:py-28 bg-[#F7F5F0] border-t border-[#E8E0D5]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#34483F] font-medium mb-4">
              {LOCATION_CONTENT.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.13] font-normal text-[#333631]">
              {LOCATION_CONTENT.title}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#333631]/85 max-w-[46ch]">
              {LOCATION_CONTENT.description}
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E8E0D5] p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5">
              <MapPin
                className="w-5 h-5 text-[#34483F] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-[12px] tracking-[0.1em] uppercase text-[#333631]/65">
                  Consultorio presencial
                </p>
                <p className="mt-1.5 text-[16px] sm:text-[17px] leading-[1.5] font-medium text-[#333631]">
                  {LOCATION_CONTENT.address}
                </p>
              </div>
            </div>

            <a
              href={LOCATION_CONTENT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-[#34483F] text-white text-[14px] font-medium hover:bg-[#273830] transition-colors whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>{LOCATION_CONTENT.directionsCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
