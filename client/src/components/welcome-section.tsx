import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import ImageModal from "./image-modal";
import { useLanguage } from '../hooks/useLanguage';
import { LanguageSelector } from './language-selector';
import { TAROT_CARDS } from "@/lib/tarot-cards";

// 랜덤 카드 선택 함수
function getRandomWelcomeCard() {
  const majorArcanaCards = TAROT_CARDS.filter(card => card.type === 'major');
  const randomIndex = Math.floor(Math.random() * majorArcanaCards.length);
  return majorArcanaCards[randomIndex];
}

interface WelcomeSectionProps {
  onStartReading: () => void;
}

export default function WelcomeSection({ onStartReading }: WelcomeSectionProps) {
  const [, setLocation] = useLocation();
  const [randomCard, setRandomCard] = useState(() => getRandomWelcomeCard());
  const { t } = useLanguage();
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
      <LanguageSelector />
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          className="ghibli-title text-3xl md:text-5xl lg:text-7xl font-bold mb-4 text-amber-700 glow-pulse"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          ✨ {t('appTitle')} ✨
        </motion.h1>
        

        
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
          className="ghibli-text text-amber-700/80 mb-8 max-w-2xl mx-auto leading-relaxed text-sm md:text-base lg:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {t('welcomeSubtitle')} 🌸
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
              onClick={onStartReading}
              className="ghibli-button text-white font-medium py-6 px-12 rounded-full text-xl shadow-lg border-0 ghibli-text relative overflow-hidden"
            >
              <span className="relative z-10">🌟 {t('startJourney')} 🌟</span>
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
                🔮 {t('singleCardReading')}
              </Button>
            </motion.div>
          </motion.div>

          {/* Gallery Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-8"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={() => setLocation('/gallery')}
                variant="outline"
                className="ghibli-button bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border-emerald-300 hover:from-emerald-200 hover:to-teal-200 font-medium py-4 px-8 rounded-full text-lg shadow-md ghibli-text"
              >
                🎨 {t('viewGallery')}
              </Button>
            </motion.div>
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


    </div>
  );
}
