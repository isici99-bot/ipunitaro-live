import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import ImageModal from "./image-modal";
import HybridSubscriptionModal from './hybrid-subscription-modal';
import { useSubscription } from '../hooks/useSubscription';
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
  const [randomCard, setRandomCard] = React.useState(() => getRandomWelcomeCard());
  const { remainingReadings, showUpgradeModal, setShowUpgradeModal, hasGalleryAccess } = useSubscription();
  const { t } = useLanguage();
  const [modalImage, setModalImage] = React.useState<{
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

  React.useEffect(() => {
    // Generate a new random card on each visit
    setRandomCard(getRandomWelcomeCard());

    // Set up automatic card rotation every 9 seconds
    const interval = setInterval(() => {
      setRandomCard(getRandomWelcomeCard());
    }, 9000);

    // 결제 성공 시 구독 정보 처리
    const urlParams = new URLSearchParams(window.location.search);
    const paymentIntentId = urlParams.get('payment_intent');
    const paymentIntentClientSecret = urlParams.get('payment_intent_client_secret');
    
    if (paymentIntentId && paymentIntentClientSecret) {
      // 결제 정보 확인 및 구독 활성화
      const verifyPayment = async () => {
        try {
          const response = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ paymentIntentId }),
          });
          
          const result = await response.json();
          
          if (result.success) {
            alert(`결제가 성공적으로 완료되었습니다! 구독 서비스를 이용해보세요.`);
          } else {
            alert('결제 확인 중 오류가 발생했습니다.');
          }
        } catch (error) {
          alert('결제 확인 중 오류가 발생했습니다.');
        }
        
        // URL 파라미터 정리
        const newUrl = window.location.pathname;
        window.history.replaceState({}, '', newUrl);
      };
      
      verifyPayment();
    }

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
            <p className="ghibli-text text-amber-700/80 text-sm mt-3" data-testid="text-credit-usage-notice">
              🪙 4카드 리딩 1회당 <strong>크레딧 4개</strong> 사용 · 일일 단일카드는 무료
            </p>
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

          {/* Subscription Status Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200"
          >
            {!hasGalleryAccess() ? (
              <>
                <p className="ghibli-text text-amber-700 text-sm">
                  💫 {t('freeLimit').replace('0', remainingReadings.toString())}
                </p>
                <div className="mt-2 flex gap-2 justify-center flex-wrap">
                  <button
                    onClick={() => setLocation('/credit-history')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-bold hover:bg-blue-600 transition-colors"
                    data-testid="button-credit-history"
                  >
                    💳 크레딧 내역
                  </button>
                  <button
                    onClick={() => setShowUpgradeModal(true)}
                    className="px-4 py-2 bg-purple-500 text-white rounded-full text-sm font-bold hover:bg-purple-600 transition-colors"
                  >
                    {t('unlimitedMagicalFeatures')}
                  </button>
                  <button
                    onClick={() => setLocation('/subscription')}
                    className="px-4 py-2 bg-gray-500 text-white rounded-full text-sm font-bold hover:bg-gray-600 transition-colors"
                  >
                    {t('subscribeNow')} 💰
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="ghibli-text text-amber-700 text-sm">
                  💎 {t('premiumActive')}
                </p>
                <div className="mt-2 flex gap-2 justify-center flex-wrap">
                  <button
                    onClick={() => setLocation('/credit-history')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-bold hover:bg-blue-600 transition-colors"
                    data-testid="button-credit-history"
                  >
                    💳 크레딧 내역
                  </button>
                  <button
                    onClick={() => setLocation('/gallery')}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-full text-sm font-bold hover:bg-emerald-600 transition-colors"
                  >
                    {t('viewGallery')} 🎨
                  </button>
                  <button
                    onClick={() => setLocation('/subscription')}
                    className="px-4 py-2 bg-amber-500 text-white rounded-full text-sm font-bold hover:bg-amber-600 transition-colors"
                  >
                    {t('subscribeNow')} 💰
                  </button>
                </div>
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

      <HybridSubscriptionModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </div>
  );
}
