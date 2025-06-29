# 🚨 긴급 복원 가이드

## 문제가 생겼을 때 즉시 실행할 명령들

### 1단계: Firebase 관련 제거
```bash
# Firebase import 제거
grep -r "firebase" client/src/ 
# 발견되면 해당 파일에서 import 삭제
```

### 2단계: App.tsx 복원
```typescript
// client/src/App.tsx의 Router 함수를 이것으로 교체:
function Router() {
  return (
    <Switch>
      <Route path="/home" component={Home} />
      <Route path="/" component={TarotReading} />
      <Route path="/gallery" component={CardGallery} />
      <Route path="/reading-history" component={ReadingHistory} />
      <Route path="/personalized-reading" component={PersonalizedReading} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/packages" component={PaymentPackages} />
      <Route component={NotFound} />
    </Switch>
  );
}
```

### 3단계: 인증 시스템 확인
- `/api/user` 엔드포인트가 있는지 확인
- useAuth가 TanStack Query 사용하는지 확인

### 4단계: 서버 재시작
```bash
npm run dev
```

## 마지막 수단: 완전 초기화
1. Replit History에서 June 30, 10:18 PM 시점으로 되돌리기
2. 또는 Fork한 백업본에서 전체 복사

## 현재 작동 상태 체크리스트
- [ ] 메인 페이지 로드 (DOM 오류 없음)
- [ ] 타로 카드 선택 가능
- [ ] 카드 해석 표시
- [ ] 페이지 네비게이션 작동
- [ ] 콘솔에 Firebase 오류 없음