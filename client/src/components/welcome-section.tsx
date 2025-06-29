import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { getRandomWelcomeCard } from "@/lib/welcome-cards";
import { useState, useEffect } from "react";
import ImageModal from "./image-modal";


interface WelcomeSectionProps {
  onStart: () => void;
}

export default function WelcomeSection({ onStart }: WelcomeSectionProps) {
  const [randomCard, setRandomCard] = useState(() => getRandomWelcomeCard());
  const [debugLog, setDebugLog] = useState<string[]>([]);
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
      imageUrl: randomCard.image,
      cardName: randomCard.nameKo,
      cardMeaning: randomCard.name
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
          마법 같은 4장의 카드로 알아보는 당신의 이야기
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
              src={randomCard.image}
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
          현재 상황, 장애물, 조언, 그리고 미래의 결과를 함께 확인해보세요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="mb-12"
        >
          <Button 
            onClick={(e) => {
              e.preventDefault();
              const logMsg = "Start button clicked";
              console.log(logMsg);
              setDebugLog(prev => [...prev.slice(-4), logMsg]);
              onStart();
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              const logMsg = "Start button touched";
              console.log(logMsg);
              setDebugLog(prev => [...prev.slice(-4), logMsg]);
              onStart();
            }}
            className="ghibli-button text-white font-medium py-6 px-12 rounded-full text-xl shadow-lg border-0 ghibli-text relative overflow-hidden touch-manipulation active:scale-95"
          >
            <span className="relative z-10">🌟 마법의 여행 시작하기 🌟</span>
          </Button>
        </motion.div>

        {/* Debug Log Display */}
        {debugLog.length > 0 && (
          <div className="mt-8 p-4 bg-red-100 border border-red-300 rounded-lg">
            <h4 className="font-bold text-red-800 mb-2">디버깅 정보:</h4>
            {debugLog.map((log, index) => (
              <div key={index} className="text-sm text-red-700 mb-1">
                {index + 1}. {log}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={modalImage.isOpen}
        onClose={closeModal}
        imageUrl={modalImage.imageUrl}
        cardName={modalImage.cardName}
        cardMeaning={modalImage.cardMeaning}
      />
    </div>
  );
}
