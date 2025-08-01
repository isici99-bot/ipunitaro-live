# 빠른 시작 가이드

## Replit에서 새 프로젝트 만들기

### 1단계: 파일 준비
현재 `google-play-version` 폴더가 준비되어 있습니다.

### 2단계: 새 Replit 생성
1. https://replit.com 접속
2. "Create Repl" 클릭
3. "Import from GitHub" 또는 "Upload folder" 선택

### 3단계: 파일 업로드 방법

#### 방법 A: 직접 업로드
1. `google-play-version` 폴더를 압축 (node_modules 제외)
2. 새 Replit에 드래그 앤 드롭
3. 압축 해제

#### 방법 B: GitHub 사용 (추천)
```bash
# 현재 터미널에서 실행
cd google-play-version
git init
git add .
git commit -m "Android version initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```

그 다음 Replit에서:
1. "Import from GitHub" 선택
2. 저장소 URL 입력
3. 프로젝트 이름: "ipunitaro-android" (또는 원하는 이름)

### 4단계: Replit 설정
새 Replit에서 자동으로 다음 파일들이 설정됩니다:
- `.replit` (이미 준비됨)
- `replit.nix` (이미 준비됨)
- `package.json` (Android용으로 수정됨)

### 5단계: 패키지 설치
```bash
npm install
```

### 6단계: 개발 서버 실행
```bash
npm run dev
```

### 7단계: 환경 변수 설정
Replit Secrets에서 설정:
- `DATABASE_URL`: 데이터베이스 연결 문자열
- `OPENAI_API_KEY`: OpenAI API 키
- `NODE_ENV`: development

### 8단계: 앱 이름 및 브랜딩 변경

#### 앱 이름 변경
```typescript
// capacitor.config.ts
const config: CapacitorConfig = {
  appId: 'com.yourcompany.newtarot',    // 새 패키지명
  appName: 'Your New Tarot App',        // 새 앱 이름
  webDir: 'dist/public'
};
```

#### 브랜딩 파일 수정
- `client/src/components/welcome-section.tsx`: 제목 변경
- `android/app/src/main/res/values/strings.xml`: Android 앱 이름
- `README.md`: 프로젝트 설명 업데이트

### 9단계: Android 빌드 준비 (로컬에서)
```bash
npm run build:android
npx cap open android  # Android Studio에서 열기
```

## 자주 묻는 질문

### Q: 기존 프로젝트와 완전히 독립적인가요?
A: 네, 별도의 Replit 프로젝트로 완전히 독립적입니다.

### Q: 데이터베이스도 별도로 필요한가요?
A: 네, 별도의 데이터베이스 인스턴스를 사용하는 것을 권장합니다.

### Q: 타로 카드 이미지는 어떻게 하나요?
A: 저작권이 없는 이미지를 직접 준비하거나 AI로 생성하세요.

### Q: Google Play Store 배포는 어떻게 하나요?
A: `GOOGLE_PLAY_SETUP.md` 가이드를 참조하세요.

## 다음 단계
1. 브랜딩 및 디자인 커스터마이징
2. 고유 기능 추가 개발
3. 테스트 및 최적화
4. Google Play Store 배포

---

더 자세한 정보는 `REPLIT_SETUP_GUIDE.md`를 참조하세요.