import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { signOutUser } from '@/lib/firebase';
import { useLocation } from 'wouter';

export default function Home() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = async () => {
    try {
      await signOutUser();
    } catch (error) {
      console.error('로그아웃 중 오류:', error);
    }
  };

  const handleStartReading = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <Card className="ghibli-card bg-white/95 backdrop-blur-sm border-2 border-amber-200 shadow-2xl">
          <CardHeader className="text-center pb-6">
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <div className="text-6xl mb-4">🏠</div>
            </motion.div>
            <CardTitle className="ghibli-title text-2xl text-amber-700 mb-2">
              환영합니다, {user?.displayName || user?.email}님!
            </CardTitle>
            <p className="ghibli-text text-amber-600">
              마법의 타로 세계에 오신 것을 환영합니다
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-3">
              <p className="ghibli-text text-amber-700 text-sm">
                ✨ 개인화된 타로 리딩이 준비되었습니다
              </p>
              <p className="ghibli-text text-amber-700 text-sm">
                📚 과거 리딩 기록을 확인하세요
              </p>
              <p className="ghibli-text text-amber-700 text-sm">
                🎯 특별한 질문으로 맞춤 리딩을 받아보세요
              </p>
            </div>
            
            <div className="space-y-3">
              <Button
                onClick={handleStartReading}
                className="w-full ghibli-button bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold py-3 rounded-full transition-all duration-300"
              >
                🔮 타로 리딩 시작하기
              </Button>
              
              <Button
                onClick={() => navigate('/reading-history')}
                variant="outline"
                className="w-full ghibli-button bg-white/90 text-amber-700 border-amber-300 hover:bg-amber-50"
              >
                📚 내 리딩 기록 보기
              </Button>
              
              <Button
                onClick={() => navigate('/gallery')}
                variant="outline"
                className="w-full ghibli-button bg-white/90 text-amber-700 border-amber-300 hover:bg-amber-50"
              >
                🎨 카드 갤러리 보기
              </Button>
            </div>
            
            <div className="pt-4 border-t border-amber-200">
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="w-full text-amber-600 hover:text-amber-700 hover:bg-amber-50"
              >
                로그아웃
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}