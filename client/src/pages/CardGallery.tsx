import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COMPLETE_TAROT_DECK } from '@/lib/tarot-cards';
import { TarotCard } from '@shared/schema';
import ImageModal from '@/components/image-modal';
import { useSubscription } from '@/hooks/useSubscription';
import SubscriptionModal from '@/components/subscription-modal';

interface GallerySection {
  title: string;
  description: string;
  cards: TarotCard[];
  color: string;
  icon: string;
}

export function CardGallery() {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const { hasGalleryAccess, showUpgradeModal, setShowUpgradeModal } = useSubscription();

  // 카드들을 타입과 슈트별로 분류
  const majorArcana = COMPLETE_TAROT_DECK.filter(card => card.type === "major");
  const cups = COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "cups");
  const pentacles = COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "pentacles");
  const swords = COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "swords");
  const wands = COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "wands");

  const gallerySections: GallerySection[] = [
    {
      title: "메이저 아르카나",
      description: "인생의 큰 주제와 영적 여정을 담은 22장의 카드",
      cards: majorArcana,
      color: "from-purple-400 to-pink-400",
      icon: "✨"
    },
    {
      title: "컵 (Cups)",
      description: "감정, 사랑, 인간관계, 직관의 영역",
      cards: cups,
      color: "from-blue-400 to-cyan-400",
      icon: "💧"
    },
    {
      title: "펜타클 (Pentacles)",
      description: "물질, 돈, 건강, 실용적인 영역",
      cards: pentacles,
      color: "from-green-400 to-emerald-400",
      icon: "💰"
    },
    {
      title: "소드 (Swords)",
      description: "지성, 소통, 갈등, 진실의 영역",
      cards: swords,
      color: "from-gray-400 to-slate-400",
      icon: "⚔️"
    },
    {
      title: "완드 (Wands)",
      description: "열정, 창의성, 에너지, 의지의 영역",
      cards: wands,
      color: "from-orange-400 to-red-400",
      icon: "🔥"
    }
  ];

  const totalCards = COMPLETE_TAROT_DECK.length;

  const handleCardClick = (card: TarotCard) => {
    setSelectedCard(card);
  };

  // 무료 사용자 갤러리 접근 제한
  if (!hasGalleryAccess()) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <h1 className="ghibli-title text-5xl md:text-6xl mb-8 text-amber-900">
              🔒 구독하고 카드 갤러리 보기
            </h1>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-amber-200 mb-8">
              <div className="text-6xl mb-6">🌟</div>
              
              <h2 className="ghibli-text text-2xl text-amber-800 mb-4">
                구독 시 전체 갤러리 무제한 이용 가능
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-green-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-green-800 mb-2">하루구독 ₩990</h3>
                  <p className="text-green-700">24시간 무제한 갤러리</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-blue-800 mb-2">1주구독 ₩5,900</h3>
                  <p className="text-blue-700">7일 무제한 갤러리</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-purple-800 mb-2">한달구독 ₩19,900</h3>
                  <p className="text-purple-700">30일 무제한 갤러리</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-amber-800 mb-2">1년구독 ₩99,900</h3>
                  <p className="text-amber-700">365일 무제한 갤러리</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <motion.button
                  onClick={() => setShowUpgradeModal(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ✨ 구독하고 갤러리 보기 ✨
                </motion.button>
                
                <div className="text-sm text-amber-600">
                  ₩990부터 시작 • 무제한 갤러리 이용
                </div>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a href="/" className="inline-flex items-center text-amber-700 hover:text-amber-900 transition-colors">
                ← 타로 리딩으로 돌아가기
              </a>
            </motion.div>
          </motion.div>
        </div>
        
        <SubscriptionModal
          isOpen={showUpgradeModal}
          onClose={() => setShowUpgradeModal(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="ghibli-title text-5xl md:text-6xl mb-6 text-amber-900">
            이푸니의 타로 갤러리
          </h1>
          <p className="ghibli-text text-xl text-amber-700 max-w-3xl mx-auto mb-8">
            {totalCards}장의 완전한 타로 덱을 둘러보세요. 각 카드의 의미와 상징을 깊이 있게 탐험할 수 있습니다.
          </p>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-amber-200 shadow-lg inline-block">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-purple-600">✨</span>
                <span className="text-amber-800">{majorArcana.length}장 메이저 아르카나</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-600">💧</span>
                <span className="text-amber-800">{cups.length}장 컵</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600">💰</span>
                <span className="text-amber-800">{pentacles.length}장 펜타클</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">⚔️</span>
                <span className="text-amber-800">{swords.length}장 소드</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-600">🔥</span>
                <span className="text-amber-800">{wands.length}장 완드</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Gallery Sections */}
        <div className="space-y-12">
          {gallerySections.map((section, sectionIndex) => (
            <motion.section
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-amber-200"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${section.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {section.icon}
                </div>
                <div>
                  <h2 className="ghibli-title text-3xl text-amber-900 mb-2">
                    {section.title}
                  </h2>
                  <p className="ghibli-text text-amber-700">
                    {section.description} ({section.cards.length}장)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {section.cards.map((card, cardIndex) => (
                  <motion.div
                    key={`${card.name}-${card.suit || 'major'}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: cardIndex * 0.05 }}
                    className="group cursor-pointer"
                    onClick={() => handleCardClick(card)}
                  >
                    <div className="relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group-hover:scale-105">
                      <div className="aspect-[2/3] bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center text-4xl">
                        {card.imageUrl ? (
                          <img
                            src={card.imageUrl}
                            alt={card.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="text-amber-400">🔮</div>
                        )}
                      </div>
                      
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-2xl">
                          🔍
                        </div>
                      </div>
                      
                      <div className="p-3 border-t border-amber-200">
                        <h3 className="ghibli-title font-semibold text-amber-900 text-sm mb-1 truncate">
                          {card.name}
                        </h3>
                        <p className="ghibli-text text-amber-700 text-xs truncate">
                          {card.keywords.slice(0, 2).join(", ")}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Back to Reading */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 pb-8"
        >
          <a 
            href="/" 
            className="inline-flex items-center gap-2 ghibli-text text-amber-700 hover:text-amber-900 transition-colors text-lg"
          >
            ← 타로 리딩으로 돌아가기
          </a>
        </motion.div>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={selectedCard !== null}
        onClose={() => setSelectedCard(null)}
        imageUrl={selectedCard?.imageUrl || ''}
        cardName={selectedCard?.nameKo || ''}
        cardMeaning={selectedCard?.uprightMeaning || ''}
      />
      
      <SubscriptionModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </div>
  );
}

export default CardGallery;