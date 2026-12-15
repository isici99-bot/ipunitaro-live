import * as React from 'react';
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { translations, Language } from '../i18n/translations';
import { localeFromPath, stripLocale, withLocale } from '../lib/locale';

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
    try {
      // 0순위: 언어별 URL (/en, /ja, /zh). 주소와 화면 언어가 어긋나지 않도록
      // 경로 접두어를 가장 먼저 신뢰합니다.
      const pathLang = localeFromPath(window.location.pathname);
      if (pathLang) {
        localStorage.setItem('ipunitaro-language', pathLang);
        return pathLang;
      }

      // 1순위: URL 파라미터 (?lang=). 접두어 주소로 바꿔 둡니다.
      const urlLang = getLanguageFromURL();
      if (urlLang) {
        localStorage.setItem('ipunitaro-language', urlLang);
        
        // lang 파라미터를 언어별 경로로 승격 (SEO 최적화) - 안전하게 처리
        try {
          if (window.location.search.includes('lang=')) {
            const nextPath = withLocale(stripLocale(window.location.pathname), urlLang);
            window.history.replaceState({}, '', nextPath);
          }
        } catch (e) {
          // URL 조작 실패 시 무시 (PWA 환경 등)
          console.log('URL 파라미터 제거 건너뜀');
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
    } catch (error) {
      // 모든 언어 감지 실패 시 기본값 반환
      console.error('언어 감지 오류:', error);
      return 'ko';
    }
  });

  React.useEffect(() => {
    // 언어 변경시 localStorage에 저장
    localStorage.setItem('ipunitaro-language', language);
    
    // HTML lang 속성 업데이트
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: keyof typeof translations.ko): any => {
    return (translations[language] as typeof translations.ko)?.[key] ?? translations.ko[key] ?? key;
  };

  const changeLanguage = (newLang: Language) => {
    console.log('언어 변경:', newLang);
    setLanguage(newLang);
    localStorage.setItem('ipunitaro-language', newLang);

    // 언어별 주소로 이동해 주소와 내용을 일치시킵니다. 결제 화면은 언어
    // 선택기를 쓰지 않으므로 이 이동은 결제 흐름에 영향을 주지 않습니다.
    try {
      const nextPath = withLocale(stripLocale(window.location.pathname), newLang);
      if (nextPath !== window.location.pathname) {
        window.location.href = nextPath;
        return;
      }
    } catch (e) {
      console.log('언어 경로 이동 건너뜀');
    }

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