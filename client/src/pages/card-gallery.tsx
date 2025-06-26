import { motion, AnimatePresence } from "framer-motion";
import { TAROT_CARDS } from "@/lib/tarot-cards";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import type { TarotCard } from "@shared/schema";
import ImageModal from "@/components/image-modal";

export default function CardGallery() {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [, setLocation] = useLocation();
  const [modalImage, setModalImage] = useState<{
    isOpen: boolean;
    imageUrl: string;
    cardName: string;
    cardMeaning: string;
  }>({
    isOpen: false,
    imageUrl: '',
    cardName: '',
    cardMeaning: ''
  });

  const handleImageClick = (card: TarotCard) => {
    setModalImage({
      isOpen: true,
      imageUrl: card.imageUrl,
      cardName: card.nameKo,
      cardMeaning: card.uprightMeaning
    });
  };

  const closeModal = () => {
    setModalImage(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="mystical-bg min-h-screen text-white">
      {/* Header */}
      <header className="relative p-6 text-center border-b border-gray-700/50">
        <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/20 to-royal-purple/20"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <Button 
              onClick={() => setLocation('/')}
              variant="outline"
              className="border-cosmic-gold text-cosmic-gold hover:bg-cosmic-gold hover:text-mystic-purple"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              돌아가기
            </Button>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cosmic-gold to-warm-amber bg-clip-text text-transparent">
              타로 카드 갤러리
            </h1>
            <div className="w-20"></div>
          </div>
          <p className="text-gray-300">
            모든 타로 카드를 한 눈에 확인해보세요
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {TAROT_CARDS.filter(card => 
            card.type === 'major' && 
            // 제외할 메이저 아르카나 카드들 (연인, 탑, 힘 포함)
            !['The Fool', 'The High Priestess', 'The Emperor', 'The Hierophant', 'The Chariot', 'The Hermit', 'Justice', 'The Devil', 'Temperance', 'The Star', 'Judgement', 'The Lovers', 'The Tower', 'Strength'].includes(card.name)
          ).map((card, index) => (
            <motion.div
              key={`${card.id}-${card.name}-${index}`}
              className="card-container cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedCard(card)}
            >
              <div className="bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-2xl p-4 border border-purple-500/30 backdrop-blur-sm">
                <div className="rounded-xl aspect-[3/4] shadow-lg mb-3 overflow-hidden">
                  <img 
                    src={card.imageUrl} 
                    alt={card.nameKo}
                    className="w-full h-full object-cover rounded-xl hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-cosmic-gold mb-1">
                    {card.nameKo}
                  </h3>
                  <p className="text-xs text-gray-300 mb-2">
                    {card.name}
                  </p>
                  <div className="text-xs text-gray-400">
                    {card.type === 'major' ? '메이저 아르카나' : '마이너 아르카나'}
                    {card.suit && ` • ${card.suit}`}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Cards Count */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-2xl p-6 border border-purple-500/30 backdrop-blur-sm inline-block">
            <p className="text-gray-300">
              총 <span className="text-cosmic-gold font-semibold">{TAROT_CARDS.filter(card => 
                card.type === 'major' && 
                !['The Fool', 'The High Priestess', 'The Emperor', 'The Hierophant', 'The Chariot', 'The Hermit', 'Justice', 'The Devil', 'Temperance', 'The Star', 'Judgement', 'The Lovers', 'The Tower', 'Strength'].includes(card.name)
              ).length}</span>장의 고양이 타로 카드
            </p>
            <p className="text-sm text-gray-400 mt-2">
              더 많은 사진을 보려면 타로를 보세요
            </p>
          </div>
        </motion.div>
      </main>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
          >
            <motion.div
              className="relative max-w-2xl max-h-[90vh] bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-2xl border border-purple-500/30 backdrop-blur-sm overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
              >
                <X size={24} />
              </button>

              {/* Card Image */}
              <div className="aspect-[2/3] max-h-[70vh] overflow-hidden">
                <img
                  src={selectedCard.imageUrl}
                  alt={selectedCard.nameKo}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Info */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-cosmic-gold mb-2">
                  {selectedCard.nameKo}
                </h2>
                <p className="text-gray-300 text-lg mb-4">
                  {selectedCard.name}
                </p>
                <div className="bg-black/30 rounded-lg p-4">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedCard.uprightInterpretation}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}