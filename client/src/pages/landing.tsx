import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { signInWithGoogle } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import worldImage from "@assets/world_1750756404179.webp";
import empressImage from "@assets/empress_1750753399568.webp";
import moonImage from "@assets/moon_1750754236247.webp";
import starImage from "@assets/star_1750756185940.webp";
import deathImage from "@assets/death_1750753399567.webp";
import loversImage from "@assets/lovers_1750754236245.webp";
import magicianImage from "@assets/magician_1750754236247.webp";
import aceOfCupsImage from "@assets/ace of cups_1750753399566.webp";
import chariotImage from "@assets/chariot_1750753399567.webp";

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  
  const cardImages = [
    { src: worldImage, alt: "The World" },
    { src: empressImage, alt: "The Empress" },
    { src: moonImage, alt: "The Moon" },
    { src: starImage, alt: "The Star" },
    { src: deathImage, alt: "Death" },
    { src: loversImage, alt: "The Lovers" },
    { src: magicianImage, alt: "The Magician" },
    { src: aceOfCupsImage, alt: "Ace of Cups" }
  ];
  
  const handleLogin = async () => {
    try {
      console.log("로그인 버튼 클릭됨");
      await signInWithGoogle();
      console.log("로그인 완료");
    } catch (error) {
      console.error("로그인 실패:", error);
    }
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
              className="mb-6"
            >
              {/* 카드 갤러리 */}
              <div className="grid grid-cols-4 gap-2 mb-6 px-2">
                {cardImages.map((card, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="relative"
                  >
                    <motion.img
                      src={card.src}
                      alt={card.alt}
                      className="w-full h-20 object-cover rounded-lg shadow-lg border-2 border-amber-300"
                      whileHover={{ scale: 1.1, rotate: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                    {index === 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full flex items-center justify-center animate-glow-pulse">
                        <span className="text-xs">✨</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              
              <p className="text-center text-sm text-amber-600 ghibli-text mb-4">
                🐾 귀여운 이뿌니의 타로카드 컬렉션
              </p>
            </motion.div>
            <CardTitle className="ghibli-title text-2xl text-amber-700 mb-2">
              Ipuni's Tarot World
            </CardTitle>
            <p className="ghibli-text text-amber-600">
              당신만의 마법의 타로 세계로 떠나는 여행
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-3">
              <p className="ghibli-text text-amber-700 text-sm">
                ✨ 개인화된 타로 리딩
              </p>
              <p className="ghibli-text text-amber-700 text-sm">
                🎨 사랑스러운 고양이 테마 카드
              </p>
              <p className="ghibli-text text-amber-700 text-sm">
                🔍 AI 기반 전문 해석
              </p>
              <p className="ghibli-text text-amber-700 text-sm">
                📱 모바일 앱 설치 가능
              </p>
            </div>
            
            <Button
              onClick={handleLogin}
              className="w-full ghibli-button bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-3 rounded-full transition-all duration-300 text-lg"
            >
              🌟 타로 여행 시작하기
            </Button>
            
            <p className="text-center text-xs text-amber-500 ghibli-text">
              구글 계정으로 간편하게 로그인하고 시작해보세요
            </p>

            {/* Debug Info */}
            <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg text-xs">
              <p className="text-red-800 font-bold">디버깅 정보:</p>
              <p className="text-red-700">인증 상태: {isAuthenticated ? '로그인됨' : '로그아웃됨'}</p>
              <p className="text-red-700">사용자 ID: {user?.uid || '없음'}</p>
              <p className="text-red-700">화면 크기: {window.innerWidth}px</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}