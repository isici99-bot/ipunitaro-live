# 이미지 없는 버전 - 빠른 설정 가이드

## 📦 이 버전의 특징
- 이미지 파일 제외로 파일 크기 대폭 감소 (약 5MB)
- 모든 실행 코드와 설정 파일 포함
- 타로 카드 이미지는 별도로 추가 필요

## 🚀 새 Replit 프로젝트 설정

### 1단계: 새 Replit 생성
1. https://replit.com → "Create App"
2. "Node.js" 템플릿 선택
3. 앱 이름: 원하는 이름 입력

### 2단계: 파일 업로드
1. `google-play-version-lite.tar.gz` 다운로드
2. 새 Replit으로 드래그 앤 드롭
3. 자동 압축 해제

### 3단계: 패키지 설치
```bash
npm install
```

### 4단계: 환경 변수 설정 (Secrets)
- `DATABASE_URL`: PostgreSQL 연결 문자열
- `OPENAI_API_KEY`: OpenAI API 키
- `NODE_ENV`: development

### 5단계: 개발 서버 실행
```bash
npm run dev
```

## 🖼️ 타로 카드 이미지 추가하기

### 방법 1: 기존 이미지 사용
1. 원본 프로젝트의 `attached_assets` 폴더에서 카드 이미지들 복사
2. 새 프로젝트의 `attached_assets` 폴더에 붙여넣기

### 방법 2: 새로운 이미지 사용 (권장)
1. AI 이미지 생성 도구 활용 (DALL-E, Midjourney 등)
2. 무료 타로 카드 이미지 검색
3. 직접 디자인한 카드 이미지 사용

### 필요한 카드 이미지 목록
**Major Arcana (22장):**
- the fool, the magician, the high priestess, the empress, the emperor
- the hierophant, the lovers, the chariot, strength, the hermit
- wheel of fortune, justice, the hanged man, death, temperance
- the devil, the tower, the star, the moon, the sun, judgement, the world

**Minor Arcana (56장):**
- cups: ace-king (14장)
- pentacles: ace-king (14장) 
- swords: ace-king (14장)
- wands: ace-king (14장)

**Special Card:**
- ipuni (1장) - 고유 캐릭터 카드

## 🎨 브랜딩 변경

### 1. 앱 이름 변경
```typescript
// capacitor.config.ts
const config: CapacitorConfig = {
  appId: 'com.yourdomain.tarot',
  appName: 'Your Tarot App',
  webDir: 'dist/public'
};
```

### 2. 패키지 정보 변경
```json
// package.json
{
  "name": "your-tarot-app",
  "description": "Your Custom Tarot Reading App"
}
```

### 3. UI 텍스트 변경
```tsx
// client/src/components/welcome-section.tsx
<h1 className="ghibli-title">
  Your Tarot App ✨
</h1>
```

### 4. Android 설정 변경
`android-files/strings.xml` 파일 참조하여 Android Studio에서 설정

## 📱 Android 빌드 준비

### Capacitor 초기화
```bash
npx cap init "Your Tarot App" "com.yourdomain.tarot"
npx cap add android
```

### Android 파일 복사
`android-files/` 폴더의 파일들을 적절한 Android 프로젝트 위치에 복사:
- `AndroidManifest.xml` → `android/app/src/main/`
- `strings.xml` → `android/app/src/main/res/values/`
- `colors.xml` → `android/app/src/main/res/values/`

### 빌드 및 실행
```bash
npm run build:android
npx cap open android
```

## ✅ 확인사항

### 포함된 기능
- ✅ 완전한 타로 리딩 로직
- ✅ 다국어 지원 시스템
- ✅ AI 해석 기능
- ✅ 구글플레이 빌링 코드
- ✅ Android 최적화 컴포넌트
- ✅ 모든 UI 컴포넌트

### 별도 준비 필요
- 🖼️ 타로 카드 이미지 (79장)
- 🔑 OpenAI API 키
- 🔗 데이터베이스 설정
- 📱 Android Studio (빌드용)

## 🆘 문제 해결

**이미지 로딩 에러:**
- `attached_assets` 폴더에 모든 카드 이미지가 있는지 확인
- 파일명이 정확한지 확인 (소문자, 언더스코어 사용)

**빌드 에러:**
- `npm install` 재실행
- Node.js 버전 확인 (18+ 권장)

**더 자세한 가이드:**
- `NEW_PROJECT_STEPS.md`: 상세 설정 방법
- `GOOGLE_PLAY_SETUP.md`: 구글플레이 배포 가이드

---

**이제 가벼운 버전으로 빠르게 시작할 수 있습니다!**