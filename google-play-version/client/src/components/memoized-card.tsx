import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TarotCard } from '@shared/schema';
import { OptimizedImage } from './optimized-image';

interface MemoizedCardProps {
  card: TarotCard;
  index: number;
  isSelected: boolean;
  isFlipped: boolean;
  onClick: (card: TarotCard, index: number) => void;
  cardBackDesign: string;
}

// 개별 카드 컴포넌트를 메모이즈하여 불필요한 리렌더링 방지
export const MemoizedCard = React.memo<MemoizedCardProps>(({
  card,
  index,
  isSelected,
  isFlipped,
  onClick,
  cardBackDesign
}) => {
  return (
    <motion.div
      key={`${card.id}-${index}`}
      className={`relative cursor-pointer gpu-accelerate ${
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
      onClick={() => !isSelected && onClick(card, index)}
      style={{ perspective: '1000px' }}
    >
      <div className="relative w-full aspect-[2/3] rounded-lg shadow-md preserve-3d max-w-[120px] md:max-w-[140px] mx-auto">
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            // Card Back
            <motion.div
              key="back"
              className="absolute inset-0 w-full h-full backface-hidden ghibli-card will-change-transform"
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
                loading="eager" // 카드 뒷면은 즉시 로드
              />
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 via-transparent to-amber-600/30 rounded-xl"></div>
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
              className="absolute inset-0 w-full h-full backface-hidden ghibli-card will-change-transform"
              initial={{ rotateY: -180 }}
              animate={{ rotateY: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <OptimizedImage
                src={card.imageUrl}
                alt={card.nameKo}
                className="w-full h-full rounded-xl"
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
});

MemoizedCard.displayName = 'MemoizedCard';