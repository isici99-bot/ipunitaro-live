# Tarot Reading Application

## Overview
This is a full-stack web application offering interactive tarot card readings. Its core purpose is to provide intuitive card selection, detailed interpretations in multiple languages, and a visually engaging user experience inspired by Ghibli aesthetics. The project aims to deliver accessible and professionally guided tarot insights, suitable for a global audience with a focus on the Korean market.

**Recent Major Update (August 2025):** Successfully created a separate Google Play Store version with comprehensive Android optimizations, Capacitor integration, and Google Play billing system. The project now maintains two versions: web application and native Android app.

## User Preferences
Preferred communication style: Simple, everyday language.
Service limitations: Cannot provide real-time customer support or live consultation services.

## System Architecture

### UI/UX Decisions
The application features a Ghibli-inspired aesthetic with pastel colors, paper textures, and warm typography (Gungseo font). It incorporates floating magical particles, shimmer effects, and smooth animations (float-up, gentle-bounce, glow-pulse, card-reveal) for an immersive experience. Card selection is streamlined to a 3x3 grid with flip animations. The branding is "ipunitaro.com" with professional tarot-themed PWA icons.

### Technical Implementation
The application is built as a full-stack web application with a separate Android version.

**Web Application:**
-   **Frontend**: React 18 with TypeScript, Wouter for routing, Tailwind CSS for styling, Radix UI/shadcn/ui for components, Framer Motion for animations, and TanStack Query for server state. Vite is used for building.
-   **Backend**: Node.js with Express.js, TypeScript, and RESTful APIs for tarot readings. Error handling is centralized.
-   **Data Storage**: PostgreSQL with Neon serverless connection, using Drizzle ORM for schema and migrations. Tarot readings are persisted in the database.

**Android Application (Google Play Version):**
-   **Native Integration**: Capacitor framework for Android bridge, native device features (haptics, sharing, status bar)
-   **Billing System**: Google Play billing for in-app purchases and subscriptions
-   **Performance**: Android-specific optimizations, touch gesture handling, battery usage optimization
-   **Features**: Same core functionality as web version with mobile-optimized UI/UX

**Tarot System** (Shared): Features a complete 79-card deck (78 traditional + 1 special Ipuni card) with Korean, English, Japanese, and Chinese interpretations. It uses a Past/Present/Future/Conclusion 4-card spread. AI-powered interpretations (GPT-4o) are integrated, with a robust multi-language fallback system. Interpretations are designed with emotional storytelling and professional tarot book methodologies, including situation-specific analysis, card interaction analysis, and timing predictions.

### Feature Specifications
-   **Tarot Reading**: Interactive 4-card spread with intuitive card selection and detailed, multi-language interpretations.
-   **Daily Fortune**: A free, unlimited single-card reading feature for quick daily guidance.
-   **Card Gallery**: A comprehensive gallery displaying the full 79-card deck with visual categorization by Major Arcana and four Minor Arcana suits.
-   **Multi-language Support**: Full UI and interpretation support for Korean, English, Japanese, and Chinese.
-   **Payment System**: Hybrid pricing model offering credit-based packages and subscription tiers, supporting Korean (KakaoPay, NaverPay, TossPay, Credit Card) and global payment methods (Stripe, PayPal, regional options).
-   **PWA**: Progressive Web App capabilities for mobile installation and offline functionality.

## External Dependencies

### Frontend Dependencies
-   **UI Framework**: React ecosystem, Radix UI, shadcn/ui
-   **Styling**: Tailwind CSS, PostCSS
-   **Animation**: Framer Motion
-   **HTTP Client**: Native fetch with TanStack Query
-   **Icons**: Lucide React
-   **Date Handling**: date-fns

### Backend Dependencies
-   **Database**: Neon Database (PostgreSQL serverless driver)
-   **ORM**: Drizzle ORM, Drizzle-kit
-   **Validation**: Zod with Drizzle-Zod
-   **AI Integration**: OpenAI API (GPT-4o)
-   **Payment Gateways**: KakaoPay, NaverPay, TossPay, Stripe, PayPal
-   **Development**: tsx (for TypeScript execution)

### Development Tools
-   **Build**: Vite, esbuild
-   **Language**: TypeScript
-   **Linting**: ESLint