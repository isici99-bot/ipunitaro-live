import { READING_UI_COPY, readingPolicyText } from "@/lib/reading-ui-copy";
import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import ImageModal from "./image-modal";
import HybridSubscriptionModal from './hybrid-subscription-modal';
import { accountCanRead, useSubscription } from '../hooks/useSubscription';
import { useLanguage } from '../hooks/useLanguage';
import { LanguageSelector } from './language-selector';
import { TAROT_CARDS } from "@/lib/tarot-cards";
import { HOMEPAGE_COPY } from "@/lib/homepage-copy";
import { deepUiCopy } from "@shared/deep-reading";
import { getCardTranslation } from "@shared/tarot-translations";

// 랜덤 카드 선택 함수
function getRandomWelcomeCard() {
  const majorArcanaCards = TAROT_CARDS.filter(card => card.type === 'major');
  const randomIndex = Math.floor(Math.random() * majorArcanaCards.length);
  return majorArcanaCards[randomIndex];
}

interface WelcomeSectionProps {
  onStartReading: () => void;
  onStartDeep?: () => void;
}

export default function WelcomeSection({ onStartReading, onStartDeep }: WelcomeSectionProps) {
  const [, setLocation] = useLocation();
  const [randomCard, setRandomCard] = React.useState(() => getRandomWelcomeCard());
  const { verifiedAccount, showUpgradeModal, setShowUpgradeModal, hasGalleryAccess } = useSubscription();
  const { t, language } = useLanguage();
  const copy = HOMEPAGE_COPY[language];
  const deepCopy = deepUiCopy(language);
  const deepTickets = verifiedAccount?.deepCredits ?? 0;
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
            alert(`결제가 성공적으로 완료되었습니다! 타로 리딩을 이용해보세요.`);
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

  const cardTranslation = getCardTranslation(randomCard.name, language);
  const handleImageClick = () => {
    setModalImage({
      isOpen: true,
      imageUrl: randomCard.imageUrl,
      cardName: cardTranslation.name,
      cardMeaning: cardTranslation.meaning
    });
  };

  const closeModal = () => {
    setModalImage(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="text-center pt-2 pb-12 px-2 sm:px-4 relative z-10">
      <div className="mb-3 flex justify-end [&>div]:static md:mb-0 md:[&>div]:fixed">
        <LanguageSelector />
      </div>
      <div className="max-w-4xl mx-auto">
        <motion.p
          className="ghibli-title text-lg md:text-2xl font-bold mb-3 text-amber-700"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          ✨ {t('appTitle')} ✨
        </motion.p>
        

        
        <h1 className="ghibli-title mx-auto max-w-2xl text-2xl font-bold leading-snug text-amber-800 md:text-4xl">
          {copy.title}
        </h1>
        
        <motion.p 
          className="text-amber-800/90 mt-4 mb-5 max-w-xl mx-auto leading-relaxed text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {copy.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-8 space-y-4"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onStartReading}
              className="ghibli-button text-emerald-950 font-bold py-4 px-5 rounded-full text-base md:text-lg shadow-lg border-0 relative overflow-hidden w-full sm:w-auto max-w-full h-auto whitespace-normal"
            >
              <span className="relative z-10">{!verifiedAccount ? READING_UI_COPY[language].checking : accountCanRead(verifiedAccount) ? copy.primary : copy.purchase}</span>
            </Button>
            <p className="text-amber-800 text-xs sm:text-sm leading-relaxed mt-3" data-testid="text-credit-usage-notice">
              {copy.price}
            </p>
          </motion.div>

          {deepTickets > 0 && onStartDeep && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Button
                onClick={onStartDeep}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-full text-base shadow-lg border-0 max-w-full h-auto whitespace-normal"
                data-testid="button-start-deep-reading"
              >
                🔮 {language === 'en' ? `Start deep reading (${deepTickets})` :
                     language === 'ja' ? `深掘りリーディングを始める (${deepTickets})` :
                     language === 'zh' ? `开始深度解读 (${deepTickets})` :
                     `심층 리딩 시작하기 (${deepTickets}회)`}
              </Button>
              <p className="text-purple-800 text-xs sm:text-sm leading-relaxed mt-2">
                {deepCopy.modeNote}
              </p>
            </motion.div>
          )}
          
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={() => setLocation('/daily-fortune')}
                variant="outline"
                className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-800 border-purple-300 hover:from-pink-200 hover:to-purple-200 font-medium py-3 px-6 rounded-full text-sm shadow-sm max-w-full h-auto whitespace-normal"
              >
                {copy.secondary}
              </Button>
            </motion.div>
          </motion.div>

          {/* Artwork remains interactive and rotates through the existing deck. */}
          <div className="pt-5 pb-2">
            <button type="button" className="group relative inline-block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700" onClick={handleImageClick} aria-label={`${copy.artHint}: ${cardTranslation.name}`}>
              <img
                src={randomCard.imageUrl}
                alt={cardTranslation.name}
                className="w-36 md:w-48 h-auto rounded-2xl shadow-2xl ghibli-card group-hover:scale-105 group-hover:-translate-y-2 transition-transform duration-300"
              />
            </button>
            <p className="mt-3 text-xs leading-relaxed text-amber-800/80">{copy.artHint}</p>
          </div>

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
                  💫 {readingPolicyText(language, verifiedAccount)}
                </p>
                <div className="mt-2 flex gap-2 justify-center flex-wrap">
                  <button
                    onClick={() => setLocation('/credit-history')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-bold hover:bg-blue-600 transition-colors"
                    data-testid="button-credit-history"
                  >
                    💳 {READING_UI_COPY[language].history}
                  </button>
                  <button
                    onClick={() => setShowUpgradeModal(true)}
                    className="px-4 py-2 bg-purple-500 text-white rounded-full text-sm font-bold hover:bg-purple-600 transition-colors"
                  >
                    {t('unlimitedMagicalFeatures')}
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
                    💳 {READING_UI_COPY[language].history}
                  </button>
                  <button
                    onClick={() => setLocation('/gallery')}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-full text-sm font-bold hover:bg-emerald-600 transition-colors"
                  >
                    {t('viewGallery')} 🎨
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
