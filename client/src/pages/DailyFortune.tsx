import { motion } from "framer-motion";
import * as React from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { TAROT_CARDS, generateRandomPosition } from "@/lib/tarot-cards";
import { TarotCard } from "@shared/schema";
import ImageModal from "@/components/image-modal";
import { useLanguage } from "@/hooks/useLanguage";
import { getDailyCardContent } from "@/lib/daily-fortune-message";
import { DAILY_COPY, dailyLanguage } from "@/lib/daily-fortune-copy";
import { FUNNEL_COPY } from "@/lib/funnel-copy";
import ShareReading from "@/components/share-reading";
import "./daily-fortune.css";
import { trackAnalyticsAction } from "@/lib/analytics";

export function DailyFortune() {
  const [selectedCard, setSelectedCard] = React.useState<TarotCard | null>(null);
  const [cardPosition, setCardPosition] = React.useState<'upright' | null>(null);
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [showImageModal, setShowImageModal] = React.useState(false);
  const [, setLocation] = useLocation();
  const { t, language } = useLanguage();
  const lang = dailyLanguage(language);
  const copy = DAILY_COPY[lang];
  const funnel = FUNNEL_COPY[lang];
  const reading = selectedCard ? getDailyCardContent(selectedCard, lang) : null;

  const drawCard = () => {
    trackAnalyticsAction("free_reading_start", lang);
    // 오늘의 운세는 무료로 제공 - 구독 체크 없이 바로 실행
    const randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
    const card = TAROT_CARDS[randomIndex];
    const position = generateRandomPosition();
    
    setSelectedCard(card);
    setCardPosition(position);
    setIsRevealed(true);
  };

  React.useEffect(() => {
    if (isRevealed && selectedCard && reading) {
      trackAnalyticsAction("free_reading_complete", lang);
    }
  }, [isRevealed, selectedCard]);



  const handleCardClick = () => {
    if (selectedCard) {
      setShowImageModal(true);
    }
  };

  return (
    <div lang={lang === "zh" ? "zh-Hans" : lang} className="daily-fortune-page min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="ghibli-title text-5xl md:text-6xl mb-4 text-amber-900">
            🌟 {t('singleCardReading')} 🌟
          </h1>
          <p className="ghibli-text text-xl text-amber-700 mb-6">
            {copy.intro}
          </p>
        </motion.div>

        {!isRevealed ? (
          /* 카드 뽑기 섹션 */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.div
              className="mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div 
                className="ghibli-card w-64 h-96 mx-auto mb-8 p-8 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br from-amber-100 to-orange-100 border-2 border-amber-200 hover:shadow-xl transition-all duration-300"
                onClick={drawCard}
                data-testid="card-select"
              >
                <div className="text-6xl mb-4">🎴</div>
                <p className="ghibli-text text-amber-700 text-center text-lg">
                  {t('mysticalCardWaiting')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                onClick={drawCard}
                className="ghibli-button text-xl px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                data-testid="button-start-reading"
              >
                ✨ {t('dailyFortuneButton')} ✨
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          /* 결과 표시 섹션 */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* 선택된 카드 */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                <div
                  className="ghibli-card w-64 h-96 mx-auto cursor-pointer hover:shadow-xl transition-shadow duration-300"
                  onClick={handleCardClick}
                >
                  <img
                    src={selectedCard?.imageUrl}
                    alt={reading?.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="ghibli-title text-2xl text-amber-800 mt-4"
                >
                  {reading?.name}
                </motion.p>
              </motion.div>
            </div>

            {/* 해석 */}
            {selectedCard && cardPosition && reading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="daily-reading ghibli-card p-8 bg-white/90 backdrop-blur-sm"
                data-testid="daily-reading-result"
              >
                <h3 className="ghibli-title text-2xl text-amber-800 mb-4 text-center">
                  🌸 {t('todaysMessage')} 🌸
                </h3>
                <div className="daily-reading-body ghibli-text text-amber-700 text-lg leading-relaxed space-y-4">
                  <h4 className="text-center font-semibold">{copy.core}</h4>
                  <p className="ghibli-title text-center text-xl font-semibold mb-4">
                    {reading.keywords}
                  </p>
                  <div className="space-y-6">
                    {(["meaning", "advice", "caution"] as const).map((section) => (
                      <section key={section}>
                        <h4 className="font-semibold mb-2">{copy[section]}</h4>
                        <p className="ghibli-text leading-relaxed">{reading[section]}</p>
                      </section>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 유료 리딩 업셀: 4장 맞춤 리딩 + 7장 심층 리딩 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="ghibli-card bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 border-2 border-amber-200 rounded-2xl p-7 text-center"
              data-testid="upsell-four-card"
            >
              <p className="ghibli-text text-xs font-bold tracking-wide text-purple-700 mb-2">
                ✨ {funnel.upsell.eyebrow}
              </p>
              <h3 className="ghibli-title text-xl md:text-2xl font-bold text-amber-800 mb-3">
                {funnel.upsell.title}
              </h3>
              <p className="ghibli-text text-amber-700 leading-relaxed mb-5">
                {funnel.upsell.body}
              </p>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={() => {
                    trackAnalyticsAction("upsell_click", lang);
                    setLocation("/?startReading=1");
                  }}
                  className="ghibli-button text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg border-0"
                  data-testid="button-upsell-four-card"
                >
                  🔮 {funnel.upsell.cta} →
                </Button>
              </motion.div>
              <p className="ghibli-text text-xs text-amber-700/80 mt-3">{funnel.upsell.priceNote}</p>

              <div className="mt-6 pt-6 border-t border-purple-200/70">
                <h3 className="ghibli-title text-xl md:text-2xl font-bold text-purple-800 mb-2">
                  {funnel.upsell.deepTitle}
                </h3>
                <p className="ghibli-text text-purple-800/80 leading-relaxed mb-4">
                  {funnel.upsell.deepBody}
                </p>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    onClick={() => {
                      trackAnalyticsAction("upsell_click", lang);
                      setLocation("/?startReading=1&product=DEEP_1");
                    }}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg border-0"
                    data-testid="button-upsell-deep"
                  >
                    🔮 {funnel.upsell.deepCta} →
                  </Button>
                </motion.div>
                <p className="ghibli-text text-xs text-purple-900/70 mt-3">{funnel.upsell.deepPriceNote}</p>
              </div>
            </motion.div>

            {/* 공유 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="rounded-2xl bg-white/70 border border-amber-200 p-6"
              data-testid="share-block"
            >
              <ShareReading cardName={reading?.name} />
            </motion.div>

            {/* 액션 버튼들 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-center space-y-4"
            >
              <Button
                onClick={() => setLocation('/')}
                className="ghibli-button text-xl px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                🌟 {copy.home} 🌟
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* 이미지 모달 */}
        {selectedCard && (
          <ImageModal
            isOpen={showImageModal}
            onClose={() => setShowImageModal(false)}
            imageUrl={selectedCard.imageUrl}
            cardName={reading?.name}
            cardMeaning={reading?.keywords}
          />
        )}
        

      </div>
    </div>
  );
}