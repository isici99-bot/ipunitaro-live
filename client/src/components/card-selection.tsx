import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TarotCard, SelectedCard } from "@shared/schema";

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

      <motion.div 
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {shuffledDeck.map((card, index) => {
          const isSelected = selectedCards.some(sc => sc.id === card.id);
          
          return (
            <motion.div
              key={`${card.id}-${index}`}
              className={`relative cursor-pointer ${
                isSelected 
                  ? 'pointer-events-none' 
                  : 'hover:scale-105 hover:shadow-xl hover:-translate-y-2'
              }`}
              initial={{ opacity: 0, y: 30, rotateY: 10 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                delay: index * 0.03, 
                duration: 0.8,
                ease: "easeOut"
              }}
              whileHover={{ scale: isSelected ? 1 : 1.08, y: isSelected ? 0 : -8 }}
              onClick={() => !isSelected && onSelectCard(card, index)}
              style={{ animationDelay: `${index * 0.03}s`, perspective: '1000px' }}
            >
              <motion.div
                className="relative w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ 
                  rotateY: isSelected ? 180 : 0 
                }}
                transition={{ 
                  duration: 0.8,
                  ease: "easeInOut"
                }}
              >
                {/* Card Back */}
                <div 
                  className="absolute inset-0 ghibli-card tarot-back rounded-xl aspect-[2/3] flex items-center justify-center border-3 border-amber-300 shadow-lg overflow-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  {/* Decorative patterns */}
                  <div className="absolute inset-3 border border-white/40 rounded-lg"></div>
                  <div className="absolute inset-6 border border-white/20 rounded-md"></div>
                  
                  <div className="text-white text-center relative z-10">
                    <div className="text-3xl mb-2 gentle-bounce">✨</div>
                    <div className="ghibli-text text-xs font-bold tracking-wider">TAROT</div>
                  </div>
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 shimmer opacity-20"></div>
                </div>

                {/* Card Front */}
                <div 
                  className="absolute inset-0 rounded-xl aspect-[2/3] shadow-lg overflow-hidden"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <img
                    src={card.imageUrl}
                    alt={card.nameKo}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {selectedCards.length === 4 && (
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
              🌸 카드의 비밀을 확인하기 🌸
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-300 to-amber-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Button>
        </motion.div>
      )}
    </div>
  );
}