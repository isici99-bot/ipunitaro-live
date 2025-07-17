import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TarotCard, SelectedCard } from "@shared/schema";
import { useState } from "react";
import { useSubscription } from "@/hooks/useSubscription";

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
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const { subscription } = useSubscription();

  // 구독 등급별 카드 수 결정
  const getMaxCards = () => {
    if (!subscription.isSubscribed) return 3;
    if (subscription.tier === 'basic') return 3;
    if (subscription.tier === 'premium') return 5;
    return 7; // VIP
  };

  // 9장의 카드만 표시
  const displayCards = shuffledDeck.slice(0, 9);
  
  // Card back design - elegant mystical pattern
  const cardBackDesign = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='300' viewBox='0 0 200 300'%3E%3Cdefs%3E%3CradialGradient id='grad' cx='50%25' cy='50%25' r='70%25'%3E%3Cstop offset='0%25' style='stop-color:%23f59e0b;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23b45309;stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='200' height='300' fill='url(%23grad)' rx='15'/%3E%3Ccircle cx='100' cy='150' r='75' fill='none' stroke='%23fef3c7' stroke-width='2' opacity='0.8'/%3E%3Ccircle cx='100' cy='150' r='55' fill='none' stroke='%23fef3c7' stroke-width='1' opacity='0.6'/%3E%3Cpath d='M100 100 L115 130 L145 130 L125 150 L135 180 L100 165 L65 180 L75 150 L55 130 L85 130 Z' fill='%23fef3c7' opacity='0.7'/%3E%3Ctext x='100' y='220' text-anchor='middle' font-family='serif' font-size='16' fill='%23fef3c7' opacity='0.8'%3EIpuni%3C/text%3E%3Ctext x='100' y='240' text-anchor='middle' font-family='serif' font-size='12' fill='%23fef3c7' opacity='0.6'%3ETarot%3C/text%3E%3C/svg%3E";

  const handleCardClick = (card: TarotCard, index: number) => {
    if (selectedCards.some(sc => sc.id === card.id)) return;
    if (selectedCards.length >= getMaxCards()) return;
    
    // 카드 뒤집기 애니메이션 시작
    setFlippedCards(prev => new Set(prev).add(index));
    
    // 0.6초 후 카드 선택 처리 (애니메이션 완료 후)
    setTimeout(() => {
      onSelectCard(card, index);
    }, 600);
  };


  return (
    <div className="max-w-6xl mx-auto px-4 pt-1 pb-2 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-2"
      >
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full">
            <span className="text-purple-600 font-bold text-sm">
              {!subscription.isSubscribed ? '🆓 무료 체험' :
               subscription.tier === 'basic' ? '🥉 기본형' : 
               subscription.tier === 'premium' ? '🥈 프리미엄' : '🥇 VIP'} 
              • {getMaxCards()}장 카드 선택
            </span>
          </div>
        </div>

        <h2 className="ghibli-title text-2xl md:text-3xl font-bold text-amber-700 mb-1 leading-relaxed">
          {selectedCards.length === 0 && `마음이 이끄는 대로 ${getMaxCards()}장의 카드를 선택해주세요 ✨`}
          {selectedCards.length === 1 && getMaxCards() > 3 && `훌륭해요! ${getMaxCards()-1}장 더 선택해주세요 🌸`}
          {selectedCards.length === 1 && getMaxCards() === 3 && "훌륭해요! 2장 더 선택해주세요 🌸"}
          {selectedCards.length === 2 && getMaxCards() > 3 && `좋습니다! ${getMaxCards()-2}장 더 선택해주세요 🍃`}
          {selectedCards.length === 2 && getMaxCards() === 3 && "거의 다 왔어요! 마지막 1장을 선택해주세요 🌟"}
          {selectedCards.length === 3 && getMaxCards() > 3 && `좋습니다! ${getMaxCards()-3}장 더 선택해주세요 🍃`}
          {selectedCards.length === 3 && getMaxCards() === 3 && "완벽합니다! 이제 카드를 공개해보세요 🎋"}
          {selectedCards.length === 4 && "좋습니다! 마지막 카드들을 선택해주세요 🌟"}
          {selectedCards.length === 5 && getMaxCards() > 5 && "거의 다 왔어요! 마지막 카드들을 선택해주세요 🌟"}
          {selectedCards.length === 5 && getMaxCards() === 5 && "완벽합니다! 이제 카드를 공개해보세요 🎋"}
          {selectedCards.length === 6 && "마지막 1장을 선택해주세요 🌟"}
          {selectedCards.length === 7 && "완벽합니다! 이제 카드를 공개해보세요 🎋"}
        </h2>
        <div className="ghibli-card inline-block px-6 py-3 rounded-full border-2 border-amber-200 bg-white/90 backdrop-blur-sm">
          <p className="ghibli-text text-amber-600 font-medium">
            선택한 카드: {selectedCards.length}/{getMaxCards()}
          </p>
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-3 gap-4 max-w-5xl mx-auto mb-2 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {displayCards.map((card, index) => {
          const isSelected = selectedCards.some(sc => sc.id === card.id);
          const isFlipped = flippedCards.has(index) || isSelected;
          
          return (
            <motion.div
              key={`${card.id}-${index}`}
              className={`relative cursor-pointer ${
                isSelected 
                  ? 'pointer-events-none' 
                  : 'hover:scale-105 hover:shadow-xl hover:-translate-y-2'
              }`}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.6,
                ease: "easeOut"
              }}
              whileHover={{ scale: isSelected ? 1 : 1.05, y: isSelected ? 0 : -8 }}
              onClick={() => !isSelected && handleCardClick(card, index)}
              style={{ perspective: '1000px' }}
            >
              <div className="relative w-full aspect-[2/3] rounded-xl shadow-lg preserve-3d">
                <AnimatePresence mode="wait">
                  {!isFlipped ? (
                    // Card Back (화살표 표시 제거)
                    <motion.div
                      key="back"
                      className="absolute inset-0 w-full h-full backface-hidden ghibli-card"
                      initial={{ rotateY: 0 }}
                      animate={{ rotateY: 0 }}
                      exit={{ rotateY: 180 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <img
                        src={cardBackDesign}
                        alt="Card Back"
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 via-transparent to-amber-600/30 rounded-xl"></div>
                      {/* 화살표 표시 제거 - 깔끔한 카드 뒷면만 표시 */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-amber-100 text-4xl opacity-80">
                          ✨
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    // Card Front
                    <motion.div
                      key="front"
                      className="absolute inset-0 w-full h-full backface-hidden ghibli-card"
                      initial={{ rotateY: -180 }}
                      animate={{ rotateY: 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <img
                        src={card.imageUrl}
                        alt={card.nameKo}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                      {isSelected && (
                        <motion.div
                          className="absolute inset-0 bg-amber-400/20 border-4 border-amber-400 rounded-xl"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.3 }}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {selectedCards.length === getMaxCards() && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Button 
            onClick={onRevealCards}
            className="ghibli-button ghibli-text text-white font-bold py-6 px-12 rounded-full text-xl shadow-xl border-0 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              🌸 {getMaxCards()}장의 카드가 전하는 따뜻한 메시지를 확인해보세요 🌸
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-300 to-amber-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Button>
        </motion.div>
      )}
    </div>
  );
}