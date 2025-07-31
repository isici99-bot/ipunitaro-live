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
      console.warn('Language detection error:', error);
      return 'ko';
    }
  });

  useEffect(() => {
    // 언어 변경시 localStorage에 저장
    localStorage.setItem('ipunitaro-language', language);
    
    // HTML lang 속성 업데이트
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: keyof typeof translations.ko): string => {
    const currentTranslations = translations[language];
    const fallbackTranslations = translations.en;
    
    // 타입 안전성을 위한 타입 가드
    if (currentTranslations && key in currentTranslations) {
      return (currentTranslations as any)[key] as string;
    }
    if (fallbackTranslations && key in fallbackTranslations) {
      return (fallbackTranslations as any)[key] as string;
    }
    return key as string;
  };

  const changeLanguage = (newLang: Language) => {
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