import * as React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Language } from '../i18n/translations';

// A single compact dropdown instead of four flag buttons: flag emoji render as
// plain "KR US JP CN" letter boxes on Windows Chrome, so we use a globe icon
// and the language's own name in a native-looking menu.
const languageNames: Record<Language, string> = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  zh: '中文',
};

const languageLabels: Record<Language, string> = {
  ko: '언어 선택',
  en: 'Choose language',
  ja: '言語を選択',
  zh: '选择语言',
};

export function LanguageSelector() {
  const { language, changeLanguage, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLanguageChange = (lang: Language) => {
    setIsOpen(false);
    changeLanguage(lang);
  };

  return (
    <div ref={rootRef} className="relative inline-block text-left" data-testid="language-selector">
      <button
        type="button"
        onClick={() => setIsOpen(open => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={languageLabels[language]}
        className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-white/90 px-3 py-1.5 text-sm font-medium text-amber-800 shadow-sm transition-colors hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        data-testid="button-language-menu"
      >
        <span aria-hidden="true" className="text-base leading-none">🌐</span>
        <span>{languageNames[language]}</span>
        <span aria-hidden="true" className={`text-[10px] leading-none transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {isOpen && (
        <div
          role="menu"
          aria-label={languageLabels[language]}
          className="absolute right-0 z-50 mt-1.5 min-w-[8.5rem] overflow-hidden rounded-xl border border-amber-200 bg-white py-1 shadow-lg"
        >
          {availableLanguages.map(lang => (
            <button
              key={lang}
              type="button"
              role="menuitemradio"
              aria-checked={language === lang}
              onClick={() => handleLanguageChange(lang)}
              className={`block w-full px-3 py-2 text-left text-sm transition-colors ${
                language === lang
                  ? 'bg-amber-100 font-semibold text-amber-900'
                  : 'text-amber-800 hover:bg-amber-50'
              }`}
              data-testid={`button-language-${lang}`}
            >
              {languageNames[lang]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
