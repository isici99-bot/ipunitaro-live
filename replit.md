# Tarot Reading Application

## Overview
This is a full-stack web application offering interactive tarot card readings, primarily focusing on a 4-card spread with Korean interpretations. The application aims to provide a mystical and intuitive experience for users to select cards and receive detailed insights. Key capabilities include a comprehensive tarot deck with Ghibli-inspired cat artwork, a professional AI interpretation system with emotional storytelling, and multi-language support. The project envisions reaching international markets with localized payment and language options, offering a unique blend of traditional tarot wisdom and modern technology.

## User Preferences
Preferred communication style: Simple, everyday language.
Service limitations: Cannot provide real-time customer support or live consultation services.

## Recent System Changes
- **December 1, 2025**: KakaoPay 신규 API(v1) 완전 통합 완료 - Secret Key 인증, JSON 요청 방식, ipunitaro.com 도메인 등록 완료
- **December 1, 2025**: 카카오페이 구독 시스템 구현 - 월간 ₩9,900(30크레딧), 연간 ₩99,000(400크레딧, 33% 할인)
- **November 11, 2025**: SEO optimization implemented - canonical URLs, Open Graph tags, robots.txt, sitemap.xml, and automatic lang parameter removal for single Google search result
- **November 11, 2025**: Real payment integration complete - KakaoPay (Korea), Adyen (Japan/China) with proper API structure and test mode fallbacks
- **November 11, 2025**: Language detection improved - URL parameters automatically removed after detection, default to Korean
- **November 18, 2025**: Updated business number to 877-17-02181
- **November 18, 2025**: Updated business address to 서울시 마포구 월드컵로36길 14 416호
- **November 11, 2025**: Updated Footer with real business information: 석우타로 (대표자: 김우석), business number, Seoul Mapo-gu address, contact: 02-2612-2062, email: isici99@ipuni.com
- **November 11, 2025**: Integrated TermsAndRefund component into kakaopay-checkout and global-checkout pages with detailed service terms, refund policy, and subscription conditions as required by Korean e-commerce law Article 13
- **August 7, 2025**: Complete React useState error resolution - All components now use `import * as React` syntax
- **System Optimization**: Enhanced OpenAI API fallback system with retry logic and rate limiting
- **File Cleanup**: Removed 78+ unnecessary screenshot files and documentation files 
- **Error Handling**: Implemented comprehensive error boundaries and global error handling

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript.
- **Routing**: Wouter.
- **Styling**: Tailwind CSS with custom mystical/Ghibli-inspired themes, including soft gradients, rounded corners, and particle animations. Fonts include Nanum Brush Script, Gowun Batang, Noto Serif KR, and Gungseo for a natural and consistent aesthetic.
- **UI Components**: Radix UI primitives with shadcn/ui.
- **Animations**: Framer Motion for smooth transitions, card flips, and interactive effects.
- **State Management**: React hooks with TanStack Query.
- **Build Tool**: Vite.
- **Design Philosophy**: Ghibli-inspired aesthetic with warm, emotional typography, paper textures, and watercolor effects. Focus on simplified, intuitive UI with minimal navigation and a single call-to-action on the welcome screen.

### Backend Architecture
- **Runtime**: Node.js with Express.js.
- **Language**: TypeScript with ES modules.
- **API**: RESTful endpoints for tarot readings and AI interpretations.
- **Interpretation Engine**: AI-powered (GPT-4o) interpretation system with a 10-year expert tarot reader persona, providing professional, emotional, and story-driven readings in multiple languages. Includes a robust fallback system for basic interpretations.
- **Core Logic**: Implements professional tarot methodologies like the Past/Present/Future/Conclusion spread, situation-specific analysis, and timing analysis.

### Data Storage Solutions
- **ORM**: Drizzle ORM.
- **Database**: PostgreSQL with Neon serverless connection.
- **Persistence**: Full persistence for readings, users, and session data.

### Key Features
- **Comprehensive Tarot Deck**: Features a complete 79-card deck (22 Major Arcana, 14 each of Cups, Pentacles, Swords, Wands, plus 1 special card), all with Ghibli-inspired cat artwork in WebP format.
- **Interactive Card Selection**: Intuitive 9-card (3x3 grid) selection process with flip animations and visual feedback.
- **Multi-language Support**: Full UI and AI interpretation support for Korean, English, Japanese, and Chinese with automatic language detection.
- **PWA Implementation**: Progressive Web App features for mobile installation, offline functionality, and custom branding with professional icons.
- **Reading History**: Displays past readings with card thumbnails, questions, and comprehensive interpretations.
- **Single Card Reading**: A free, unlimited single-card daily fortune feature.
- **SEO Optimized**: Canonical URLs, Open Graph tags, robots.txt, and sitemap.xml for proper Google indexing.

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React ecosystem, Radix UI.
- **Styling**: Tailwind CSS.
- **Animation**: Framer Motion.
- **HTTP Client**: Native fetch with TanStack Query.
- **Icons**: Lucide React.
- **Date Handling**: date-fns.

### Backend Dependencies
- **Database**: Neon Database serverless driver.
- **Session Management**: connect-pg-simple (for PostgreSQL sessions, though authentication is currently removed).
- **Validation**: Zod with Drizzle-Zod.
- **AI Integration**: OpenAI API (GPT-4o model).
- **Payment Processing**: 
  - **Korea**: KakaoPay 신규 API v1 (KAKAO_SECRET_KEY 인증)
    - 단건결제: CID CT54307690
    - 정기결제: CID CT19510422
    - 도메인: ipunitaro.com 등록 완료
  - **Japan**: Adyen (JCB, Konbini 지원)
  - **China**: Adyen (WeChat Pay, Alipay, UnionPay 지원)
  - Test mode fallbacks available when API keys are not configured

### Development Tools
- **Build**: Vite, esbuild.
- **TypeScript**: Strict mode.
- **Database Migrations**: Drizzle-kit.