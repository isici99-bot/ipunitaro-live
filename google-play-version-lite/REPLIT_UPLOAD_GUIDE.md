# Replit 파일 업로드 가이드

## 📁 파일 업로드 위치

### Files 패널에 드래그 앤 드롭
1. **새 Replit 열기**
2. **왼쪽의 Files 패널 (파일 트리)에 드래그**
   - 파일 목록이 보이는 왼쪽 사이드바
   - 현재 `main.js`, `package.json` 등이 보이는 영역
3. `google-play-version-lite.tar.gz` 파일을 Files 패널로 드래그
4. 자동으로 압축 해제됨

### 업로드 과정
```
1. 새 Replit 생성 (Node.js 템플릿)
   ↓
2. Files 패널에 .tar.gz 파일 드래그
   ↓  
3. 자동 압축 해제
   ↓
4. 파일 트리에서 모든 폴더/파일 확인
```

### 업로드 후 확인사항
파일 트리에서 다음 항목들이 보여야 함:
- 📁 client/
- 📁 server/  
- 📁 shared/
- 📁 android-files/
- 📄 package.json
- 📄 capacitor.config.ts
- 📄 .replit
- 📄 replit.nix

## 🚀 업로드 후 실행 단계

### 1. Shell에서 설치
```bash
npm install
```

### 2. 환경 변수 설정 (Secrets 탭)
- `DATABASE_URL`
- `OPENAI_API_KEY`  
- `NODE_ENV`

### 3. 개발 서버 실행
```bash
npm run dev
```

## ❌ 주의사항

### 드래그하면 안 되는 곳
- ❌ Shell 창 - 명령어 입력 창이므로 파일 업로드 불가
- ❌ 코드 에디터 창 - 코드 편집 영역이므로 불가
- ❌ 웹뷰 창 - 실행 결과 보는 곳이므로 불가

### 올바른 드래그 위치
- ✅ Files 패널 (왼쪽 파일 트리)
- ✅ 파일 목록이 보이는 사이드바

## 🔄 대안 방법

### 업로드 버튼 사용
1. Files 패널 상단의 "+" 버튼 클릭
2. "Upload file" 선택
3. 파일 선택하여 업로드

### GitHub 연동 (권장)
1. 로컬에서 GitHub에 푸시
2. Replit에서 "Import from GitHub" 사용
3. 자동으로 프로젝트 가져오기

---

**Files 패널에 드래그하면 됩니다!**