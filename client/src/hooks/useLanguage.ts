import { useState } from 'react';

const translations = {
  ko: {
    welcome: '환영합니다',
    error: '오류',
    cardDataError: '카드 데이터를 불러올 수 없습니다',
    loading: '로딩 중...',
    past: '과거',
    present: '현재', 
    future: '미래',
    conclusion: '결론'
  },
  en: {
    welcome: 'Welcome',
    error: 'Error',
    cardDataError: 'Cannot load card data',
    loading: 'Loading...',
    past: 'Past',
    present: 'Present',
    future: 'Future', 
    conclusion: 'Conclusion'
  }
};

export function useLanguage() {
  const [language, setLanguage] = useState<'ko' | 'en'>('ko');
  
  const t = (key: string) => {
    return translations[language][key as keyof typeof translations.ko] || key;
  };
  
  return { language, setLanguage, t };
}