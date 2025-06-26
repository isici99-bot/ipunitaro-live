import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TarotCard, SelectedCard } from "@shared/schema";
import { Star, Eye } from "lucide-react";
import LazyImage from "@/components/ui/lazy-image";

interface CardSelectionProps {
  shuffledDeck: TarotCard[];
  selectedCards: SelectedCard[];
  onSelectCard: (card: TarotCard, index: number) => void;
  onRevealCards: () => void;
}

export default function CardSelection({ 
  shuffledDeck, 
  selectedCards, 
  onSelectCard, 
  onRevealCards 
}: CardSelectionProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-8"
      >
        <h2 className="ghibli-title text-2xl md:text-3xl font-bold text-amber-700 mb-6 leading-relaxed">
          {selectedCards.length === 0 && "마음이 이끄는 대로 4장의 카드를 선택해주세요 ✨"}
          {selectedCards.length === 1 && "훌륭해요! 3장 더 선택해주세요 🌸"}
          {selectedCards.length === 2 && "좋습니다! 2장 더 선택해주세요 🍃"}
          {selectedCards.length === 3 && "거의 다 왔어요! 마지막 1장을 선택해주세요 🌟"}
          {selectedCards.length === 4 && "완벽합니다! 이제 카드를 공개해보세요 🎋"}
        </h2>
        <div className="ghibli-card inline-block px-6 py-3 rounded-full border-2 border-amber-200 bg-white/90 backdrop-blur-sm">
          <p className="ghibli-text text-amber-600 font-medium">
            선택한 카드: {selectedCards.length}/4
          </p>
        </div>
      </motion.div>
          </Badge>
        </motion.div>
      </div>

      {/* Card Deck Display */}
      <motion.div 
        className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {shuffledDeck.slice(0, 24).map((card, index) => {
          const isFlipped = flippedCards.has(index);
          
          return (
            <motion.div
              key={`${card.id}-${index}`}
              className="card-container cursor-pointer transform transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (!isFlipped) {
                  setFlippedCards(prev => new Set(Array.from(prev).concat([index])));
                  setTimeout(() => {
                    onSelectCard(card, index);
                  }, 300);
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.05 }}
            >
              <div className="relative rounded-xl aspect-[3/4] shadow-xl border border-purple-400/50 hover:border-cosmic-gold/70 hover:shadow-cosmic-gold/25 hover:shadow-lg overflow-hidden group"
                   style={{ perspective: "1000px" }}>
                
                {/* Card Front (Image) */}
                <motion.div
                  className="absolute inset-0 w-full h-full backface-hidden"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: isFlipped ? "rotateY(0deg)" : "rotateY(180deg)"
                  }}
                  animate={{ 
                    rotateY: isFlipped ? 0 : 180 
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src={card.imageUrl} 
                    alt={card.nameKo}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl">
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-white text-xs font-semibold text-center drop-shadow-lg">
                        {card.nameKo}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Card Back */}
                <motion.div
                  className="absolute inset-0 w-full h-full card-back rounded-xl flex items-center justify-center backface-hidden"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                  }}
                  animate={{ 
                    rotateY: isFlipped ? 180 : 0 
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div 
                    className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                    animate={{ backgroundPosition: ['0% 0%', '100% 0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <Star className="text-cosmic-gold text-2xl relative z-10" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Selected Cards Display */}
      {selectedCards.length > 0 && (
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {selectedCards.map((card, index) => (
            <motion.div
              key={`selected-${card.id}-${index}`}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-2xl p-4 border border-purple-500/30 backdrop-blur-sm">
                <div className="rounded-xl aspect-[3/4] shadow-lg mb-3 overflow-hidden">
                  <img 
                    src={card.imageUrl} 
                    alt={card.nameKo}
                    className="w-full h-full object-cover rounded-xl"
                    style={{ 
                      transform: card.position === 'reversed' ? 'rotate(180deg)' : 'none'
                    }}
                  />
                </div>
                <h4 className="text-sm font-semibold text-cosmic-gold mb-1">
                  {positionNames[index]}
                </h4>
                <p className="text-xs text-gray-300">
                  {card.nameKo}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Empty slots */}
          {Array.from({ length: 4 - selectedCards.length }).map((_, index) => (
            <motion.div
              key={`empty-${index}`}
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
            >
              <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-600/30 backdrop-blur-sm">
                <div className="bg-gray-700/50 rounded-xl aspect-[3/4] shadow-lg mb-3 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-dashed border-gray-500 rounded"></div>
                </div>
                <h4 className="text-sm font-semibold text-gray-500">
                  {positionNames[selectedCards.length + index]}
                </h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: selectedCards.length === 4 ? 1 : 0.5,
            scale: selectedCards.length === 4 ? [1, 1.05, 1] : 1
          }}
          transition={{ 
            duration: selectedCards.length === 4 ? 1 : 0.3,
            repeat: selectedCards.length === 4 ? Infinity : 0,
            repeatType: "reverse"
          }}
        >
          <Button
            onClick={onRevealCards}
            disabled={selectedCards.length < 4}
            className="bg-gradient-to-r from-mystical-violet to-ethereal-blue text-white px-8 py-3 text-lg font-semibold hover:from-ethereal-blue hover:to-mystical-violet transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            size="lg"
          >
            <Eye className="mr-2 h-5 w-5" />
            카드 제출하기
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
