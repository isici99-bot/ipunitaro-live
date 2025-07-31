import { useState, useEffect } from 'react';
import { translations, Language } from '../i18n/translations';

// 브라우저 언어 감지
function detectLanguage(): Language {
  const browserLang = navigator.language.toLowerCase();
  
  if (browserLang.startsWith('ko')) return 'ko';
  if (browserLang.startsWith('ja')) return 'ja';
  if (browserLang.startsWith('zh')) return 'zh';
  return 'en'; // 기본값
}

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('ko'); // 기본값을 한국어로 설정

  useEffect(() => {
    // 컴포넌트 마운트 후 브라우저 환경에서만 실행
    if (typeof window !== 'undefined') {
      // localStorage에서 저장된 언어 불러오기, 없으면 자동 감지
      const saved = localStorage.getItem('ipunitaro-language') as Language;
      const detectedLang = saved || detectLanguage();
      if (detectedLang !== language) {
        setLanguage(detectedLang);
      }
    }
  }, []);

  useEffect(() => {
    // 언어 변경시 localStorage에 저장 (브라우저 환경에서만)
    if (typeof window !== 'undefined') {
      localStorage.setItem('ipunitaro-language', language);
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = (key: keyof typeof translations.ko): any => {
    return translations[language][key] || translations.en[key] || key;
  };

  const changeLanguage = (newLang: Language) => {
    setLanguage(newLang);
  };

  return {
    language,
    t,
    changeLanguage,
    availableLanguages: Object.keys(translations) as Language[]
  };
}