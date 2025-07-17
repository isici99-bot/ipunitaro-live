import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { getRandomWelcomeCard } from "@/lib/welcome-cards";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import ImageModal from "./image-modal";
import SubscriptionModal from './subscription-modal';
import { useSubscription } from '../hooks/useSubscription';


interface WelcomeSectionProps {
  onStart: () => void;
}

export default function WelcomeSection({ onStart }: WelcomeSectionProps) {
  const [, setLocation] = useLocation();
  const [randomCard, setRandomCard] = useState(() => getRandomWelcomeCard());
  const { packageUsage, remainingReadings, showUpgradeModal, setShowUpgradeModal } = useSubscription();
  const [modalImage, setModalImage] = useState<{
    isOpen: boolean;
    imageUrl: string;
    cardName: string;
    cardMeaning: string;
  }>({
    isOpen: false,
    imageUrl: '',
    cardName: '',
    cardMeaning: ''
  });

  useEffect(() => {
    // Generate a new random card on each visit
    setRandomCard(getRandomWelcomeCard());

    // Set up automatic card rotation every 9 seconds
    const interval = setInterval(() => {
      setRandomCard(getRandomWelcomeCard());
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const handleImageClick = () => {
    setModalImage({
      isOpen: true,
      imageUrl: randomCard.imageUrl,
      cardName: randomCard.nameKo,
      cardMeaning: randomCard.uprightMeaning
    });
  };

  const closeModal = () => {
    setModalImage(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="text-center py-16 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          className="ghibli-title text-5xl md:text-7xl font-bold mb-4 text-amber-700 glow-pulse"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Ipuni's Tarot World
        </motion.h1>
        
        <motion.h2 
          className="ghibli-text text-xl md:text-2xl text-amber-600 mb-6 font-medium"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          마법 같은 카드로 알아보는 당신의 이야기
        </motion.h2>
        
        {/* Random Tarot Card Display */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.5 }}
        >
          <div className="relative cursor-pointer group" onClick={handleImageClick}>
            <img
              src={randomCard.imageUrl}
              alt={randomCard.nameKo}
              className="w-48 h-auto rounded-2xl shadow-2xl ghibli-card hover:scale-105 hover:-translate-y-2 transition-transform duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                <div className="text-white text-2xl">🔍</div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.p 
          className="ghibli-text text-amber-700/80 mb-8 max-w-2xl mx-auto leading-relaxed text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          따뜻한 바람이 불어오는 언덕에서, 신비로운 타로카드들이 당신을 기다리고 있어요.
          4장의 카드로 현재 상황부터 미래 결과까지 완벽한 인사이트를 얻어보세요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mb-12 space-y-6"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onStart}
              className="ghibli-button text-white font-medium py-6 px-12 rounded-full text-xl shadow-lg border-0 ghibli-text relative overflow-hidden"
            >
              <span className="relative z-10">🌟 마법의 여행 시작하기 🌟</span>
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={() => setLocation('/daily-fortune')}
                variant="outline"
                className="ghibli-button bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 border-purple-300 hover:from-pink-200 hover:to-purple-200 font-medium py-4 px-8 rounded-full text-lg shadow-md ghibli-text"
              >
                🌙 오늘의 운세
              </Button>
            </motion.div>
          </motion.div>

          {/* Package Status Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200"
          >
            {packageUsage === 0 ? (
              <>
                <p className="ghibli-text text-amber-700 text-sm">
                  💫 무료 체험: 오늘 {remainingReadings}회 남음 • 갤러리 접근 불가
                </p>
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="mt-2 px-4 py-2 bg-purple-500 text-white rounded-full text-sm font-bold hover:bg-purple-600 transition-colors"
                >
                  패키지 구매하고 모든 기능 이용하기 ✨
                </button>
              </>
            ) : (
              <>
                <p className="ghibli-text text-amber-700 text-sm">
                  💎 패키지 이용중: {packageUsage}회 남음 • 갤러리 접근 가능
                </p>
                <button
                  onClick={() => setLocation('/gallery')}
                  className="mt-2 px-4 py-2 bg-emerald-500 text-white rounded-full text-sm font-bold hover:bg-emerald-600 transition-colors"
                >
                  카드 갤러리 보기 🎨
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={modalImage.isOpen}
        onClose={closeModal}
        imageUrl={modalImage.imageUrl}
        cardName={modalImage.cardName}
        cardMeaning={modalImage.cardMeaning}
      />

      <SubscriptionModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </div>
  );
}
