import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { TarotCard } from '@shared/schema';
import { getCardTranslation } from '@shared/tarot-translations';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  card?: TarotCard;
  cardName?: string;
  cardMeaning?: string;
}

export default function ImageModal({ isOpen, onClose, imageUrl, card, cardName, cardMeaning }: ImageModalProps) {
  const { language } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-4xl max-h-[90vh] w-full mx-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 z-10 text-white hover:text-amber-300 transition-colors"
            >
              <X size={32} />
            </button>

            {/* Image */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={card ? (language === 'ko' ? card.nameKo : card.name) : cardName || "타로 카드"}
                  className="w-full h-auto max-h-[70vh] object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/300x500.png?text=Image+Not+Found";
                  }}
                />
              ) : (
                <div className="w-full h-[300px] flex items-center justify-center text-gray-500 bg-gray-100">
                  이미지가 없습니다
                </div>
              )}

              {/* Card info below image */}
              {(card || cardName) && (
                <div className="p-6 bg-gradient-to-b from-amber-50 to-white">
                  <h3 className="text-amber-800 text-2xl font-bold mb-2 ghibli-title text-center">
                    {card ? getCardTranslation(card.name, language).name : cardName}
                  </h3>
                  {(card || cardMeaning) && (
                    <p className="text-amber-600 text-lg ghibli-text text-center">
                      {card ? getCardTranslation(card.name, language).keywords.join(' • ') : cardMeaning}
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
