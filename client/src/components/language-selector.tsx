import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Language } from '../i18n/translations';

const languageNames = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  zh: '中文'
};

const languageFlags = {
  ko: '🇰🇷',
  en: '🇺🇸', 
  ja: '🇯🇵',
  zh: '🇨🇳'
};

export function LanguageSelector() {
  const { language, changeLanguage, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: Language) => {
    changeLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border border-amber-200"
        >
          <span className="text-lg">{languageFlags[language]}</span>
          <span className="text-sm font-medium text-amber-800">{languageNames[language]}</span>
          <svg 
            className={`w-4 h-4 text-amber-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* 드롭다운 메뉴 */}
        {isOpen && (
          <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-amber-200 overflow-hidden">
            {availableLanguages.map((lang) => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-amber-50 transition-colors ${
                  language === lang ? 'bg-amber-100 text-amber-800' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{languageFlags[lang]}</span>
                <span className="text-sm font-medium whitespace-nowrap">{languageNames[lang]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 클릭 외부 영역 감지를 위한 오버레이 */}
      {isOpen && (
        <div 
          className="fixed inset-0 -z-10" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}