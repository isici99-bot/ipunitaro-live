import React, { useState } from 'react';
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
    console.log('언어 선택됨:', lang);
    changeLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      {/* 세로로 배치된 언어 버튼들 */}
      <div className="flex flex-col gap-2">
        {availableLanguages.map((lang) => (
          <button
            key={lang}
            onClick={() => handleLanguageChange(lang)}
            className={`px-3 py-2 rounded-lg shadow-md border transition-all duration-200 ${
              language === lang 
                ? 'bg-amber-500 text-white border-amber-600' 
                : 'bg-white/90 text-amber-800 border-amber-200 hover:bg-amber-50'
            }`}
          >
            <span className="text-lg">{languageFlags[lang]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}