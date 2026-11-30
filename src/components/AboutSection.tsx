import { ABOUT_CONTENT } from '../data/practiceData';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-20 sm:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left column: editorial portrait frame */}
          <div className="lg:col-span-5">
            <EditorialImage
              src={ABOUT_CONTENT.imageSrc}
              alt={ABOUT_CONTENT.imageAlt}
              aspectClass="aspect-[3/4]"
              caption={ABOUT_CONTENT.imageCaption}
            />
          </div>

          {/* Right column: concise bio, credentials & migration callout */}
          <div className="lg:col-span-7">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#34483F] font-medium mb-4">
              {ABOUT_CONTENT.eyebrow}
            </p>

            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.13] font-normal text-[#333631] max-w-[19ch]">
              {ABOUT_CONTENT.title}
            </h2>

            <div className="mt-7 space-y-4 text-[16px] leading-[1.75] text-[#333631]/90 max-w-[56ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Discreet unboxed credentials */}
            <p className="mt-8 pt-6 border-t border-[#E8E0D5] text-[14px] leading-[1.7] text-[#34483F] font-medium">
              {ABOUT_CONTENT.credentialsLine.join(' · ')}
            </p>

            {/* Subtle migration highlight box */}
            <div className="mt-7 bg-[#E8E0D5]/60 border border-[#E8E0D5] p-6 sm:p-7 max-w-[56ch]">
              <p className="font-serif italic text-[20px] leading-[1.5] text-[#333631]">
                {ABOUT_CONTENT.migrationHighlight}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
