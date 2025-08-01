import React from 'react';
import { motion } from 'framer-motion';
import { TarotCard } from '@shared/schema';
import { OptimizedImage } from './optimized-image';
import { getCardTranslation } from '@shared/tarot-translations';

interface CardGridItemProps {
  card: TarotCard;
  index: number;
  onClick: (card: TarotCard) => void;
  language: string;
}

export const CardGridItem = React.memo<CardGridItemProps>(({ 
  card, 
  index, 
  onClick, 
  language 
}) => {
  const cardName = getCardTranslation(card, language as any);

  return (
    <motion.div
      className="group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        delay: index * 0.05, 
        duration: 0.4,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        rotateX: 5,
        z: 50
      }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(card)}
      style={{ perspective: '1000px' }}
    >
      <div className="aspect-[2/3] relative">
        <OptimizedImage
          src={card.imageUrl}
          alt={cardName}
          className="w-full h-full"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Card name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-bold text-sm leading-tight drop-shadow-lg">
            {cardName}
          </h3>
          {card.type === 'major' && (
            <p className="text-amber-300 text-xs mt-1">
              {card.number}. Major Arcana
            </p>
          )}
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </motion.div>
  );
});

CardGridItem.displayName = 'CardGridItem';