import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TarotCard } from "@shared/schema";

interface CardSelectionProps {
  shuffledDeck: TarotCard[];
  selectedCards: TarotCard[];
  onSelectCard: (card: TarotCard, index: number) => void;
  onComplete: () => void;
}

export default function CardSelection({ 
  shuffledDeck, 
  selectedCards, 
  onSelectCard, 
  onComplete 
}: CardSelectionProps) {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const handleCardClick = (card: TarotCard, index: number) => {
    if (selectedCards.length >= 4) return;
    
    // 카드 뒤집기 애니메이션
    setFlippedCards(prev => new Set(Array.from(prev).concat(index)));
    
    // 잠시 후 카드 선택
    setTimeout(() => {
      onSelectCard(card, index);
    }, 400);
  };

  const isCardSelected = (cardId: number) => {
    return selectedCards.some(selected => selected.id === cardId);
  };

  return (
    <motion.div 
      className="max-w-4xl mx-auto p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="ghibli-title text-3xl mb-6 text-center text-amber-700">
        🔮 마음이 이끄는 카드 4장을 선택하세요 🔮
      </h2>
      
      <div className="text-center mb-6">
        <div className="ghibli-text text-amber-600">
          선택된 카드: {selectedCards.length}/4
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {shuffledDeck.slice(0, 9).map((card, index) => (
          <motion.div
            key={`${card.id}-${index}`}
            className={`
              relative cursor-pointer transform transition-all duration-300
              ${isCardSelected(card.id) ? 'scale-105 ring-4 ring-amber-400' : 'hover:scale-105'}
              ${selectedCards.length >= 4 && !isCardSelected(card.id) ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            onClick={() => handleCardClick(card, index)}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative w-full h-64 perspective-1000">
              <motion.div
                className="relative w-full h-full transition-transform duration-500 transform-style-preserve-3d"
                animate={{ 
                  rotateY: flippedCards.has(index) ? 180 : 0 
                }}
              >
                {/* 카드 뒷면 */}
                <div className="absolute inset-0 w-full h-full backface-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-purple-800 to-indigo-900 rounded-xl border-4 border-gold flex items-center justify-center">
                    <div className="text-4xl">✨</div>
                  </div>
                </div>
                
                {/* 카드 앞면 */}
                <div className="absolute inset-0 w-full h-full backface-hidden" style={{transform: 'rotateY(180deg)'}}>
                  <img
                    src={card.imageUrl}
                    alt={card.nameKo}
                    className="w-full h-full object-cover rounded-xl ghibli-card"
                  />
                  {isCardSelected(card.id) && (
                    <div className="absolute inset-0 bg-amber-400/20 rounded-xl flex items-center justify-center">
                      <div className="text-4xl">✓</div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCards.length === 4 && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Button
              onClick={onComplete}
              className="ghibli-button text-xl px-8 py-4 glow-pulse"
            >
              🌟 카드 제출하기 🌟
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}