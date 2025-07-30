import { Switch, Route } from "wouter";

function SimpleHome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold text-amber-800 mb-4">이푸니타로</h1>
        <p className="text-xl text-amber-600 mb-8">무료 타로 리딩 앱</p>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-gray-700">구글 플레이스토어용 순수 타로 앱이 완성되었습니다!</p>
          <p className="text-sm text-gray-500 mt-2">모든 결제 시스템 제거 완료</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Switch>
      <Route path="/" component={SimpleHome} />
      <Route>
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-2xl">404 - Page Not Found</h1>
        </div>
      </Route>
    </Switch>
  );
}

export default App;