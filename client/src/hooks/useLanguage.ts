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
  const [language, setLanguage] = useState<Language>(() => {
    try {
      // localStorage에서 저장된 언어 불러오기, 없으면 자동 감지
      const saved = localStorage.getItem('ipunitaro-language') as Language;
      return saved || detectLanguage();
    } catch (error) {
      return 'ko'; // 기본값
    }
  });

  useEffect(() => {
    try {
      // 언어 변경시 localStorage에 저장
      localStorage.setItem('ipunitaro-language', language);
      
      // HTML lang 속성 업데이트
      if (document.documentElement) {
        document.documentElement.lang = language;
      }
    } catch (error) {
      console.error('Language setting error:', error);
    }
  }, [language]);

  const t = (key: keyof typeof translations.ko): any => {
    return translations[language][key] || translations.en[key] || key;
  };

  const changeLanguage = (newLang: Language) => {
    console.log('언어 변경:', newLang);
    setLanguage(newLang);
    // 페이지 새로고침으로 확실한 적용
    setTimeout(() => window.location.reload(), 100);
  };

  return {
    language,
    t,
    changeLanguage,
    availableLanguages: Object.keys(translations) as Language[]
  };
}