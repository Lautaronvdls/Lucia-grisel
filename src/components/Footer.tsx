import { PRACTICE_IDENTITY } from '../data/practiceData';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F7F5F0] border-t border-[#E8E0D5] py-6 sm:py-8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-[13px] text-[#333631]/75">
        <p className="tabular-nums py-2">
          © {currentYear} {PRACTICE_IDENTITY.name} ·{' '}
          {PRACTICE_IDENTITY.shortDiscipline} ·{' '}
          {PRACTICE_IDENTITY.locationShort}
        </p>

        <button
          type="button"
          onClick={onOpenPrivacy}
          className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[#34483F] transition-colors"
        >
          Política de privacidad
        </button>
      </div>
    </footer>
  );
}
