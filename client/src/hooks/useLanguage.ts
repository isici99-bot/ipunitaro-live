import * as React from 'react';
import { translations, Language } from '../i18n/translations';

// 브라우저 언어 감지
function detectLanguage(): Language {
  const browserLang = navigator.language.toLowerCase();
  
  if (browserLang.startsWith('ko')) return 'ko';
  if (browserLang.startsWith('ja')) return 'ja';
  if (browserLang.startsWith('zh')) return 'zh';
  return 'ko'; // 기본값을 한국어로 변경
}

// URL 파라미터에서 언어 읽기
function getLanguageFromURL(): Language | null {
  const params = new URLSearchParams(window.location.search);
  const langParam = params.get('lang');
  if (langParam && ['ko', 'en', 'ja', 'zh'].includes(langParam)) {
    return langParam as Language;
  }
  return null;
}

export function useLanguage() {
  const [language, setLanguage] = React.useState<Language>(() => {
    // 1순위: URL 파라미터
    const urlLang = getLanguageFromURL();
    if (urlLang) {
      localStorage.setItem('ipunitaro-language', urlLang);
      
      // URL에서 lang 파라미터 제거 (SEO 최적화)
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.toString());
      }
      
      return urlLang;
    }
    
    // 2순위: localStorage
    const saved = localStorage.getItem('ipunitaro-language') as Language;
    if (saved && ['ko', 'en', 'ja', 'zh'].includes(saved)) {
      return saved;
    }
    
    // 3순위: 브라우저 언어 감지 (기본값: 한국어)
    const detected = detectLanguage();
    localStorage.setItem('ipunitaro-language', detected);
    return detected;
  });

  React.useEffect(() => {
    // 언어 변경시 localStorage에 저장
    localStorage.setItem('ipunitaro-language', language);
    
    // HTML lang 속성 업데이트
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: keyof typeof translations.ko): any => {
    return translations[language]?.[key] ?? translations.ko[key] ?? key;
  };

  const changeLanguage = (newLang: Language) => {
    console.log('언어 변경:', newLang);
    setLanguage(newLang);
    localStorage.setItem('ipunitaro-language', newLang);
    
    // URL 파라미터 제거하고 페이지 새로고침
    const url = new URL(window.location.href);
    url.searchParams.delete('lang');
    window.history.replaceState({}, '', url.toString());
    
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