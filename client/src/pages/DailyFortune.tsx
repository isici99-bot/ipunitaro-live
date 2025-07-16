import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TAROT_CARDS, generateRandomPosition, getCardInterpretation } from "@/lib/tarot-cards";
import { TarotCard } from "@shared/schema";
import ImageModal from "@/components/image-modal";

export function DailyFortune() {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [cardPosition, setCardPosition] = useState<'upright' | 'reversed' | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);

  const drawCard = () => {
    const randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
    const card = TAROT_CARDS[randomIndex];
    const position = generateRandomPosition();
    
    setSelectedCard(card);
    setCardPosition(position);
    setIsRevealed(true);
  };

  const resetReading = () => {
    setSelectedCard(null);
    setCardPosition(null);
    setIsRevealed(false);
  };

  const handleCardClick = () => {
    if (selectedCard) {
      setShowImageModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="ghibli-title text-5xl md:text-6xl mb-4 text-amber-900">
            🌟 오늘의 운세 🌟
          </h1>
          <p className="ghibli-text text-xl text-amber-700 mb-6">
            하루를 시작하는 특별한 메시지를 받아보세요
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
              <div className="ghibli-card w-64 h-96 mx-auto mb-8 p-8 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br from-amber-100 to-orange-100 border-2 border-amber-200 hover:shadow-xl transition-all duration-300">
                <div className="text-6xl mb-4">🎴</div>
                <p className="ghibli-text text-amber-700 text-center text-lg">
                  신비로운 카드가<br />
                  당신을 기다리고 있어요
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
              >
                ✨ 오늘의 카드 뽑기 ✨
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
                    alt={selectedCard?.nameKo}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="ghibli-title text-2xl text-amber-800 mt-4"
                >
                  {selectedCard?.nameKo}
                </motion.p>
              </motion.div>
            </div>

            {/* 해석 */}
            {selectedCard && cardPosition && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="ghibli-card p-8 bg-white/90 backdrop-blur-sm"
              >
                <h3 className="ghibli-title text-2xl text-amber-800 mb-4 text-center">
                  🌸 오늘의 메시지 🌸
                </h3>
                <div className="ghibli-text text-amber-700 text-lg leading-relaxed space-y-4">
                  <p className="text-center text-xl font-semibold">
                    {cardPosition === 'upright' ? selectedCard.uprightMeaning : selectedCard.reversedMeaning}
                  </p>
                  <p className="text-center">
                    {getCardInterpretation(selectedCard, cardPosition)}
                  </p>
                </div>
              </motion.div>
            )}

            {/* 새로 뽑기 버튼 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-center"
            >
              <Button
                onClick={resetReading}
                className="ghibli-button text-lg px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                🔄 새로운 카드 뽑기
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
            cardName={selectedCard.nameKo}
            cardMeaning={cardPosition === 'upright' ? selectedCard.uprightMeaning : selectedCard.reversedMeaning}
          />
        )}
      </div>
    </div>
  );
}