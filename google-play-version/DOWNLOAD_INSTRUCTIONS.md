# 다운로드 및 새 프로젝트 생성 방법

## 📦 압축 파일 정보
- **파일명**: `ipunitaro-android-complete.tar.gz`
- **크기**: 129MB
- **포함 내용**: 구글플레이용 타로 앱의 완전한 소스코드

## 🚀 새 Replit 프로젝트 만들기

### 1단계: 압축 파일 다운로드
현재 프로젝트 루트에 있는 `ipunitaro-android-complete.tar.gz` 파일을 다운로드하세요.

### 2단계: 새 Replit 생성
1. https://replit.com 접속
2. "Create App" 클릭
3. "Node.js" 템플릿 선택
4. 앱 이름: 원하는 이름 입력 (예: "my-tarot-app")
5. "Create App" 클릭

### 3단계: 파일 업로드
1. 다운로드한 `ipunitaro-android-complete.tar.gz` 파일을 새 Replit으로 드래그 앤 드롭
2. Replit이 자동으로 압축을 해제합니다
3. 파일 트리에서 모든 파일이 정상적으로 보이는지 확인

### 4단계: 설정 완료
새 Replit의 Shell에서 실행:
```bash
npm install
```

환경 변수 설정 (Secrets 탭):
- `DATABASE_URL`: 새로운 데이터베이스 URL
- `OPENAI_API_KEY`: OpenAI API 키
- `NODE_ENV`: development

### 5단계: 개발 서버 실행
```bash
npm run dev
```

## 🎨 브랜딩 변경하기

### 앱 이름 변경
다음 파일들을 수정하세요:

**1. capacitor.config.ts**
```typescript
const config: CapacitorConfig = {
  appId: 'com.yourcompany.tarotapp',    // 새 패키지명
  appName: 'Your Tarot App',            // 새 앱 이름
  webDir: 'dist/public'
};
```

**2. package.json**
```json
{
  "name": "your-tarot-app",
  "description": "Your Custom Tarot Reading App"
}
```

**3. client/src/components/welcome-section.tsx**
타이틀 텍스트를 원하는 이름으로 변경

**4. android/app/src/main/res/values/strings.xml**
```xml
<string name="app_name">Your Tarot App</string>
```

## 📱 Android 빌드 준비

### 로컬 환경에서 (Android Studio 필요)
```bash
git clone <your-replit-git-url>
cd your-tarot-app
npm install
npm run build:android
npx cap open android
```

## ✅ 확인사항

### 포함된 주요 기능
- ✅ 완전한 타로 리딩 시스템
- ✅ 구글플레이 빌링 통합
- ✅ Android 네이티브 기능 (햅틱, 공유 등)
- ✅ 다국어 지원 (한/영/일/중)
- ✅ AI 기반 카드 해석
- ✅ 모바일 최적화 UI

### 독립성 확인
- ✅ 완전히 분리된 코드베이스
- ✅ 독자적인 패키지명 설정 가능
- ✅ 별도 데이터베이스 사용
- ✅ 고유한 브랜딩 적용 가능

## 🆘 문제 해결

**압축 해제 실패 시:**
- 파일이 완전히 다운로드되었는지 확인 (129MB)
- 다시 업로드 시도

**빌드 에러 시:**
- `npm install` 다시 실행
- 환경 변수 올바르게 설정되었는지 확인

**더 자세한 가이드:**
- `NEW_PROJECT_STEPS.md`: 빠른 시작
- `REPLIT_SETUP_GUIDE.md`: 상세 설정
- `GOOGLE_PLAY_SETUP.md`: 구글플레이 배포

---

**🎉 이제 완전히 독립적인 타로 앱을 만들 수 있습니다!**