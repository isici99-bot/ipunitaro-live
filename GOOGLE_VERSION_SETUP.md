# 구글 버전 새 Replit 프로젝트 설정 가이드

## 1단계: 새 Replit 프로젝트 생성

1. **새 Replit 생성**
   - Replit 홈페이지에서 "Create Repl" 클릭
   - Template: "Node.js" 선택
   - 프로젝트명: "ipunitaro-global" 또는 "google-tarot" 제안

## 2단계: 파일 이전

아래 압축 파일을 다운로드하여 새 프로젝트에 업로드하세요:
- `google-version-complete.tar.gz` (모든 이미지 파일 포함된 완전한 버전)

**이전할 주요 파일들:**
- `/client/` - 프론트엔드 코드
- `/server/` - 백엔드 코드  
- `/shared/` - 공유 스키마
- `package.json` - 의존성 설정
- `vite.config.ts` - 빌드 설정
- `tailwind.config.ts` - 스타일 설정
- 기타 설정 파일들

## 3단계: 구글 버전 커스터마이징 필요사항

### A. 즉시 수정 필요 (배포 전):
1. **프로젝트명 변경**
   ```json
   // package.json
   "name": "ipunitaro-global"
   ```

2. **결제 시스템 수정**
   - KakaoPay/NaverPay/TossPay 관련 코드 제거
   - Stripe/PayPal만 유지
   - 가격을 USD로 변경

3. **기본 언어 설정** ✅ (이미 완료)
   - 영어가 기본 언어로 설정됨

### B. 브랜딩 개선:
1. **앱 이름**
   - "ipunitaro.com" → "Ipunitaro Global" 또는 "Universal Tarot"
   
2. **색상 테마**
   - 글로벌 시장에 맞는 색상 조정

3. **SEO 최적화**
   - 영어 중심 메타태그
   - 구글 검색 최적화

## 4단계: 환경 설정

새 프로젝트에서 다음 환경 변수 설정:
```bash
# Secrets에 추가
OPENAI_API_KEY=your_openai_key
STRIPE_SECRET_KEY=your_stripe_key  
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## 5단계: 배포

1. **테스트 실행**
   ```bash
   npm install
   npm run dev
   ```

2. **배포 준비**
   - Replit Deployments 사용
   - 별도 도메인 연결 가능

## 참고사항

- **한국 버전**: 현재 프로젝트에서 계속 관리
- **구글 버전**: 새 프로젝트에서 독립적 관리
- **코드 동기화**: 필요시 수동으로 중요 업데이트 적용

## 다음 단계

1. 위 가이드대로 새 Replit 프로젝트 생성
2. `google-version-export.tar.gz` 파일 다운로드하여 새 프로젝트에 업로드
3. 커스터마이징 작업 진행
4. 테스트 및 배포

새 프로젝트 생성 후 추가 지원이 필요하시면 언제든 말씀해주세요!