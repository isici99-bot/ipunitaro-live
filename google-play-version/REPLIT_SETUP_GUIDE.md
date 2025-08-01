# Replit에서 별도 프로젝트로 설정하는 방법

## 1단계: 새 Replit 프로젝트 생성

### 방법 A: 파일 직접 업로드
1. **새 Replit 생성**
   - replit.com 접속
   - "Create Repl" 클릭
   - Template: "Node.js" 선택
   - Name: "ipunitaro-android" 또는 원하는 이름
   - "Create Repl" 클릭

2. **파일 업로드**
   - 현재 `google-play-version` 폴더의 모든 파일을 압축
   - 새 Replit에서 파일 드래그 앤 드롭으로 업로드
   - 또는 GitHub 연동 사용

### 방법 B: GitHub를 통한 방법 (권장)
1. **GitHub 저장소 생성**
   ```bash
   # 로컬에서 실행
   cd google-play-version
   git init
   git add .
   git commit -m "Initial commit for Android version"
   git branch -M main
   git remote add origin https://github.com/yourusername/ipunitaro-android.git
   git push -u origin main
   ```

2. **Replit에서 GitHub 프로젝트 가져오기**
   - Replit 대시보드에서 "Import from GitHub" 클릭
   - 저장소 URL 입력
   - 프로젝트 이름 설정

## 2단계: Replit 설정 파일 구성

### .replit 파일 설정
```
hidden = [".config", "tsconfig.json", "tsconfig.tsbuildinfo", "dist", "node_modules"]

[gitHubImport]
requiredFiles = [".replit", "replit.nix"]

[nix]
channel = "stable-23.05"

[unitTest]
language = "nodejs"

[deployment]
run = ["sh", "-c", "npm run build && npm start"]
deploymentTarget = "cloudrun"
ignorePorts = false

[languages.typescript]
pattern = "**/{*.ts,*.tsx}"
[languages.typescript.languageServer]
start = "typescript-language-server --stdio"

[languages.javascript]
pattern = "**/{*.js,*.jsx}"
[languages.javascript.languageServer]
start = "typescript-language-server --stdio"
```

### replit.nix 파일 생성
```nix
{ pkgs }: {
  deps = [
    pkgs.nodejs-18_x
    pkgs.nodePackages.typescript
    pkgs.nodePackages.typescript-language-server
    pkgs.android-studio
    pkgs.openjdk17
  ];
  
  env = {
    LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [
      pkgs.android-studio
    ];
  };
}
```

## 3단계: 패키지 및 환경 설정

### package.json 업데이트
```json
{
  "name": "ipunitaro-android",
  "version": "1.0.0",
  "description": "Ipunitaro Tarot - Android App",
  "main": "server/index.ts",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "vite build",
    "build:android": "npm run build && npx cap sync android",
    "start": "NODE_ENV=production node dist/index.js",
    "setup": "npm install && npx cap init && npx cap add android"
  }
}
```

### 환경 변수 설정
Replit Secrets에서 다음 환경 변수 추가:
- `DATABASE_URL`: PostgreSQL 연결 문자열
- `OPENAI_API_KEY`: OpenAI API 키
- `NODE_ENV`: production

## 4단계: Android 개발 환경 설정

### Capacitor 초기화
```bash
# Replit Shell에서 실행
npm install
npx cap init "Ipunitaro Tarot" "com.ipunitaro.tarot"
npx cap add android
```

### Android Studio 연동 (로컬에서)
```bash
# 로컬 개발환경에서
git clone https://github.com/yourusername/ipunitaro-android.git
cd ipunitaro-android
npm install
npm run build:android
npx cap open android
```

## 5단계: 배포 설정

### Replit 배포 설정
1. Deploy 탭에서 "Autoscale" 선택
2. 환경 변수 확인
3. Build 명령어: `npm run build`
4. Start 명령어: `npm start`

### Google Play Console 준비
1. `npm run build:android` 실행
2. Android Studio에서 signed APK 생성
3. Google Play Console에 업로드

## 6단계: 프로젝트 이름 변경

### 애플리케이션 이름 변경
```typescript
// capacitor.config.ts
const config: CapacitorConfig = {
  appId: 'com.yourcompany.tarot',  // 원하는 패키지명
  appName: 'Your Tarot App',       // 원하는 앱 이름
  webDir: 'dist/public'
};
```

### 브랜딩 업데이트
- `client/src/components/welcome-section.tsx`: 앱 제목 변경
- `android/app/src/main/res/values/strings.xml`: 안드로이드 앱 이름
- `attached_assets/`: 로고 및 아이콘 교체
- `README.md`: 프로젝트 설명 업데이트

## 7단계: 독립적인 기능 개발

### 차별화 요소 추가
- 고유한 카드 덱 디자인
- 특별한 해석 스타일
- 독자적인 기능 (예: 타로 일기, 카드 학습 모드)
- 자체 결제 시스템

### UI/UX 커스터마이징
- 색상 테마 변경 (`tailwind.config.ts`)
- 폰트 변경 (`client/src/index.css`)
- 애니메이션 스타일 수정

## 주의사항

### 라이선스 및 저작권
- 타로 카드 이미지는 별도로 준비하거나 라이선스 확인
- 원본 코드의 MIT 라이선스 준수
- 독자적인 브랜딩 및 콘텐츠 개발

### 데이터베이스
- 별도의 데이터베이스 인스턴스 사용
- 스키마는 동일하게 유지하되 데이터는 독립적으로 관리

### API 키
- OpenAI API 키는 별도 계정으로 관리
- 각종 결제 시스템 API도 독립적으로 설정

## 지원 및 문서

### 개발 가이드
- `GOOGLE_PLAY_SETUP.md`: 구글 플레이 배포 가이드
- `DEPLOYMENT_CHECKLIST.md`: 배포 체크리스트
- `README.md`: 프로젝트 개요 및 설치 방법

### 커뮤니티
- Replit Discord 커뮤니티
- Capacitor 공식 문서
- React Native 커뮤니티 (유사한 이슈들)

---

이 가이드를 따라하시면 완전히 독립적인 타로 앱을 Replit에서 개발하고 Google Play Store에 배포할 수 있습니다.