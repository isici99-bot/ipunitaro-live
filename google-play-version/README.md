# Ipunitaro Tarot - Google Play Store Version

![Ipunitaro Logo](https://ipunitaro.com/logo.png)

## Overview

This is the Android-optimized version of Ipunitaro, a professional tarot reading application designed specifically for Google Play Store distribution. Built with React, TypeScript, and Capacitor for native Android integration.

## Key Features

### 🔮 Complete Tarot Experience
- **79-card deck** including 78 traditional cards + 1 special Ipuni card
- **AI-powered interpretations** using GPT-4o for accurate readings
- **4-card spread** with Past/Present/Future/Conclusion layout
- **Multi-language support** (Korean, English, Japanese, Chinese)

### 📱 Android Optimizations
- **Native Android integration** with Capacitor
- **Google Play billing** for in-app purchases
- **Haptic feedback** for enhanced mobile experience
- **Android sharing capabilities**
- **Status bar and splash screen** customization
- **Offline functionality** for basic features

### 💎 Premium Features
- **Unlimited readings** with subscription
- **Credit-based system** for pay-per-use
- **Daily fortune** readings (free)
- **Card gallery** with detailed descriptions
- **Professional interpretations** with timing predictions

## Technical Architecture

### Frontend Stack
- **React 18** with TypeScript
- **Framer Motion** for smooth animations
- **Tailwind CSS** with Ghibli-inspired design
- **Wouter** for routing
- **TanStack Query** for state management

### Backend Integration
- **Express.js** server
- **PostgreSQL** with Drizzle ORM
- **OpenAI API** for AI interpretations
- **Multi-language content** system

### Android Integration
- **Capacitor** for native bridge
- **Google Play billing** API
- **Android permissions** management
- **Native device features** access

## Development Setup

### Prerequisites
- Node.js 18+
- Android Studio
- Android SDK
- Capacitor CLI

### Installation

1. **Clone and setup:**
```bash
cd google-play-version
npm install
```

2. **Initialize Capacitor:**
```bash
npm run cap:init
npm run cap:add:android
```

3. **Build and sync:**
```bash
npm run build:android
```

4. **Run on Android:**
```bash
npm run android:dev
```

### Build Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run build:android` - Build and sync Android
- `npm run android:dev` - Run with live reload
- `npm run android:build` - Build release APK

## Google Play Store Preparation

### App Information
- **Package Name:** `com.ipunitaro.tarot`
- **App Name:** "Ipunitaro Tarot"
- **Content Rating:** Everyone 10+
- **Category:** Entertainment / Lifestyle

### Store Listing
- **Short Description:** Professional tarot readings with AI interpretations
- **Full Description:** [See STORE_LISTING.md]
- **Keywords:** tarot, fortune, cards, divination, spiritual, AI
- **Screenshots:** High-res Android screenshots included

### Compliance Features
- ✅ Privacy policy integration
- ✅ Terms of service
- ✅ Age-appropriate content
- ✅ Google Play billing compliance
- ✅ Data collection transparency
- ✅ Content rating suitable for global distribution

## Release Process

### Internal Testing
1. Build release APK
2. Upload to Google Play Console
3. Internal testing with team
4. Bug fixes and optimizations

### Production Release
1. Store listing optimization
2. Screenshot and metadata upload
3. Staged rollout (10% → 50% → 100%)
4. Monitor crash reports and user feedback

## Monetization

### Google Play Billing Products
- **Credits:** 10, 30, 100 reading credits
- **Monthly:** Premium subscription ₩9,900/month
- **Yearly:** Premium subscription ₩99,000/year (2 months free)

### Payment Processing
- Google Play billing for all Android purchases
- Automatic subscription management
- Regional pricing optimization

## Performance Optimizations

### Mobile-Specific
- Image lazy loading optimized for mobile
- Touch gesture optimizations
- Battery usage minimization
- Memory management for low-end devices

### Network
- Offline card gallery
- Cached interpretations
- Progressive data loading
- Network status awareness

## Security & Privacy

### Data Protection
- Encrypted user preferences
- Secure API communications
- No personal data collection without consent
- GDPR and privacy law compliance

### Google Play Security
- App signing by Google Play
- Runtime security checks
- Malware protection
- Regular security updates

## Support & Documentation

### User Guide
- In-app tutorial
- Help section
- FAQ integration
- Contact support

### Developer Resources
- API documentation
- Contributing guidelines
- Issue templates
- Development roadmap

## Contributing

Please read [CONTRIBUTING.md] for development guidelines and submission process.

## License

This project is licensed under the MIT License - see [LICENSE] file for details.

## Contact

- **Website:** https://ipunitaro.com
- **Support:** support@ipunitaro.com
- **Developer:** dev@ipunitaro.com

---

**Version:** 1.0.0  
**Build:** Google Play Store Release  
**Last Updated:** August 2025