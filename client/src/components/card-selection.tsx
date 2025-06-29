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
    <div className="max-w-6xl mx-auto px-4 pt-1 pb-2 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-2"
      >
        <h2 className="ghibli-title text-2xl md:text-3xl font-bold text-amber-700 mb-1 leading-relaxed">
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
        className="grid grid-cols-3 gap-4 max-w-5xl mx-auto mb-2 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {shuffledDeck.map((card, index) => {
          const isSelected = selectedCards.some(sc => sc.id === card.id);
          
          return (
            <motion.div
              key={`${card.id}-${index}`}
              className={`relative cursor-pointer touch-manipulation ${
                isSelected 
                  ? 'pointer-events-none opacity-60' 
                  : 'hover:scale-105 hover:shadow-xl hover:-translate-y-2 active:scale-95'
              }`}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.6,
                ease: "easeOut"
              }}
              whileHover={{ scale: isSelected ? 1 : 1.05, y: isSelected ? 0 : -8 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                if (!isSelected) {
                  console.log(`Card ${index + 1} clicked:`, card.nameKo);
                  onSelectCard(card, index);
                }
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                if (!isSelected) {
                  console.log(`Card ${index + 1} touched:`, card.nameKo);
                  onSelectCard(card, index);
                }
              }}
              style={{ perspective: '1000px', minHeight: '120px' }}
            >
              {!isSelected ? (
                /* Card Back - Simple Version */
                <div className="w-full aspect-[2/3] ghibli-card tarot-back rounded-xl flex items-center justify-center border-3 border-amber-300 shadow-lg overflow-hidden bg-gradient-to-br from-purple-600 to-indigo-800">
                  <div className="absolute inset-3 border border-white/40 rounded-lg"></div>
                  <div className="absolute inset-6 border border-white/20 rounded-md"></div>
                  
                  <div className="text-white text-center relative z-10">
                    <div className="text-3xl mb-2">✨</div>
                    <div className="ghibli-text text-xs font-bold tracking-wider">TAROT</div>
                    <div className="text-xs mt-1">{index + 1}</div>
                  </div>
                  
                  <div className="absolute inset-0 shimmer opacity-20"></div>
                </div>
              ) : (
                /* Card Front - Simple Version */
                <motion.div 
                  className="w-full aspect-[2/3] rounded-xl shadow-lg overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={card.imageUrl}
                    alt={card.nameKo}
                    className="w-full h-full object-cover rounded-xl"
                    loading="eager"
                    onError={(e) => {
                      console.error('Image failed to load:', card.imageUrl);
                      if (typeof document !== 'undefined') {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const fallback = document.createElement('div');
                          fallback.className = "w-full h-full flex flex-col items-center justify-center text-amber-700 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl";
                          fallback.innerHTML = `
                            <div class="text-4xl mb-2">🎴</div>
                            <div class="text-xs font-bold text-center px-2">${card.nameKo}</div>
                          `;
                          parent.appendChild(fallback);
                        }
                      }
                    }}
                    onLoad={() => {
                      console.log('Image loaded successfully:', card.imageUrl);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2 text-center">
                    <div className="bg-black/50 text-white text-xs py-1 px-2 rounded backdrop-blur-sm">
                      {card.nameKo}
                    </div>
                  </div>
                </motion.div>
              )}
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