# Google Play Store Setup Guide

## Prerequisites

1. **Google Play Console Account**
   - Registered developer account ($25 one-time fee)
   - Verified identity and payment methods

2. **Development Environment**
   - Android Studio installed
   - Android SDK (API level 21+)
   - Capacitor CLI installed globally

## Step 1: Initial Setup

### Configure App Details
```bash
# Initialize Capacitor
npx cap init "Ipunitaro Tarot" "com.ipunitaro.tarot"

# Add Android platform
npx cap add android
```

### Update Configuration
Edit `capacitor.config.ts`:
```typescript
const config: CapacitorConfig = {
  appId: 'com.ipunitaro.tarot',
  appName: 'Ipunitaro Tarot',
  webDir: 'dist/public',
  server: {
    androidScheme: 'https'
  }
};
```

## Step 2: Android Configuration

### Permissions Setup
Update `android/app/src/main/AndroidManifest.xml`:
```xml
<!-- Required permissions -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="com.android.vending.BILLING" />
```

### App Icons
Place app icons in:
- `android/app/src/main/res/mipmap-hdpi/`
- `android/app/src/main/res/mipmap-mdpi/`
- `android/app/src/main/res/mipmap-xhdpi/`
- `android/app/src/main/res/mipmap-xxhdpi/`
- `android/app/src/main/res/mipmap-xxxhdpi/`

### Splash Screen
Configure in `android/app/src/main/res/drawable/splash.xml`

## Step 3: Build Configuration

### Development Build
```bash
# Build web assets
npm run build

# Sync with Android
npx cap sync android

# Open in Android Studio
npx cap open android
```

### Release Build
```bash
# Generate signed APK
npm run android:build

# Or using Android Studio:
# Build > Generate Signed Bundle/APK
```

## Step 4: Google Play Console Setup

### Create New App
1. Go to Google Play Console
2. Click "Create App"
3. Fill in app details:
   - **App name:** Ipunitaro Tarot
   - **Default language:** Korean
   - **App or game:** App
   - **Free or paid:** Free (with in-app purchases)

### App Content
- **Content rating:** Complete questionnaire (Everyone 10+)
- **Target audience:** 13+ years old
- **Ads:** No ads
- **In-app purchases:** Yes

### Store Listing
- **App name:** Ipunitaro Tarot
- **Short description:** Professional tarot card readings with AI-powered interpretations
- **Full description:** [Detailed description in Korean and English]
- **App icon:** 512x512 PNG
- **Feature graphic:** 1024x500 PNG
- **Screenshots:** Phone (at least 2), Tablet (optional)

## Step 5: App Bundle Preparation

### Generate App Bundle
```bash
# In Android Studio
# Build > Generate Signed Bundle/APK > Android App Bundle
```

### Upload to Play Console
1. Go to "App releases"
2. Choose "Internal testing" first
3. Upload AAB file
4. Fill release details
5. Review and rollout

## Step 6: In-App Billing Setup

### Create Products
1. Go to "Monetize" > "Products" > "In-app products"
2. Create products:
   - `tarot_reading_credits_10` - ₩3,300
   - `tarot_reading_credits_30` - ₩8,900
   - `tarot_reading_credits_100` - ₩26,400

### Create Subscriptions
1. Go to "Monetize" > "Products" > "Subscriptions"
2. Create subscriptions:
   - `premium_monthly_subscription` - ₩9,900/month
   - `premium_yearly_subscription` - ₩99,000/year

## Step 7: Testing

### Internal Testing
1. Add test accounts in Play Console
2. Share internal testing link
3. Test all features including billing
4. Fix any issues found

### Closed Testing (Optional)
1. Create closed testing track
2. Invite beta testers
3. Gather feedback
4. Iterate based on feedback

## Step 8: Production Release

### Pre-launch Report
1. Enable pre-launch report in Play Console
2. Review automated testing results
3. Fix any critical issues

### Staged Rollout
1. Start with 10% rollout
2. Monitor crash reports and ratings
3. Increase to 50% if stable
4. Full rollout (100%)

## Step 9: Post-Launch

### Monitor Performance
- Crash reports (Firebase Crashlytics)
- ANR (Application Not Responding) reports
- User ratings and reviews
- Download and revenue analytics

### Updates
- Regular bug fixes and feature updates
- Seasonal content updates
- Performance optimizations

## Compliance Checklist

### Privacy
- [ ] Privacy policy linked in store listing
- [ ] Data collection disclosed
- [ ] User consent for data processing
- [ ] GDPR compliance for EU users

### Content
- [ ] Age-appropriate content
- [ ] No misleading claims about fortune telling
- [ ] Clear entertainment disclaimer
- [ ] Proper content rating

### Technical
- [ ] Target SDK 33+ (Android 13)
- [ ] 64-bit support
- [ ] App bundle format
- [ ] Proper signing configuration

### Monetization
- [ ] Google Play billing integration
- [ ] Clear subscription terms
- [ ] Proper product descriptions
- [ ] Cancellation policy

## Troubleshooting

### Common Issues
1. **Build failures:** Check Android SDK versions
2. **Billing issues:** Verify product IDs and test accounts
3. **Upload failures:** Check file size and format
4. **Policy violations:** Review content guidelines

### Support Resources
- Google Play Console Help
- Android Developer Documentation
- Capacitor Documentation
- Community Forums

## Maintenance Schedule

### Weekly
- Monitor crash reports
- Check user reviews
- Update test data

### Monthly
- Performance analysis
- User feedback review
- Competitor analysis

### Quarterly
- Major feature updates
- Security patches
- Store listing optimization

---

**Last Updated:** August 2025  
**Version:** 1.0.0  
**Platform:** Android (Google Play Store)