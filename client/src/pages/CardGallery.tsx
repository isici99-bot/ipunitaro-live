import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { COMPLETE_TAROT_DECK } from '@/lib/tarot-cards';
import { TarotCard } from '@shared/schema';
import ImageModal from '@/components/image-modal';
import { useLanguage } from '@/hooks/useLanguage';
import { getCardTranslation } from '@shared/tarot-translations';
import { OptimizedImage } from '@/components/optimized-image';
import { useDebounce } from '@/hooks/useDebounce';

interface GallerySection {
  title: string;
  description: string;
  cards: TarotCard[];
  color: string;
  icon: string;
}

export function CardGallery() {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { t, language } = useLanguage();
  
  // 검색어 디바운싱
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // 카드들을 타입과 슈트별로 분류 (메모이제이션)
  const { majorArcana, cups, pentacles, swords, wands } = useMemo(() => ({
    majorArcana: COMPLETE_TAROT_DECK.filter(card => card.type === "major"),
    cups: COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "cups"),
    pentacles: COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "pentacles"),
    swords: COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "swords"),
    wands: COMPLETE_TAROT_DECK.filter(card => card.type === "minor" && card.suit === "wands")
  }), []);

  // 검색 필터링
  const filteredCards = useMemo(() => {
    if (!debouncedSearchTerm) return { majorArcana, cups, pentacles, swords, wands };
    
    const searchLower = debouncedSearchTerm.toLowerCase();
    const filterCards = (cards: TarotCard[]) => cards.filter(card => 
      card.nameKo.toLowerCase().includes(searchLower) ||
      card.nameEn.toLowerCase().includes(searchLower) ||
      card.nameJa.toLowerCase().includes(searchLower) ||
      card.nameZh.toLowerCase().includes(searchLower)
    );

    return {
      majorArcana: filterCards(majorArcana),
      cups: filterCards(cups),
      pentacles: filterCards(pentacles),
      swords: filterCards(swords),
      wands: filterCards(wands)
    };
  }, [debouncedSearchTerm, majorArcana, cups, pentacles, swords, wands]);

  const gallerySections: GallerySection[] = useMemo(() => [
    {
      title: t('majorArcanaTitle'),
      description: t('majorArcanaDesc'),
      cards: filteredCards.majorArcana,
      color: "from-purple-400 to-pink-400",
      icon: "✨"
    },
    {
      title: t('cupsTitle'),
      description: t('cupsDesc'),
      cards: filteredCards.cups,
      color: "from-blue-400 to-cyan-400",
      icon: "💧"
    },
    {
      title: t('pentaclesTitle'),
      description: t('pentaclesDesc'),
      cards: filteredCards.pentacles,
      color: "from-green-400 to-emerald-400",
      icon: "💰"
    },
    {
      title: t('swordsTitle'),
      description: t('swordsDesc'),
      cards: filteredCards.swords,
      color: "from-gray-400 to-slate-400",
      icon: "⚔️"
    },
    {
      title: t('wandsTitle'),
      description: t('wandsDesc'),
      cards: filteredCards.wands,
      color: "from-orange-400 to-red-400",
      icon: "🔥"
    }
  ], [t, filteredCards]);

  const totalCards = COMPLETE_TAROT_DECK.length;

  const handleCardClick = (card: TarotCard) => {
    setSelectedCard(card);
  };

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
            {t('cardGalleryTitle')}
          </h1>
          <p className="ghibli-text text-xl text-amber-700 max-w-3xl mx-auto mb-8">
            {t('cardGallerySubtitle').replace('{total}', totalCards.toString())}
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
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {section.cards.map((card, cardIndex) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: sectionIndex * 0.1 + cardIndex * 0.02 }}
                    className="group cursor-pointer"
                    onClick={() => handleCardClick(card)}
                  >
                    <div className="relative bg-white rounded-2xl p-3 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-amber-200 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative">
                        <img
                          src={card.imageUrl}
                          alt={card.nameKo}
                          className="w-full aspect-[3/4] object-cover rounded-xl mb-3"
                        />
                        
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                            <div className="text-amber-800 text-2xl">🔍</div>
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <h3 className="ghibli-text font-medium text-amber-900 text-sm mb-1">
                            {getCardTranslation(card.name, language).name}
                          </h3>
                          <p className="ghibli-text text-xs text-amber-600 leading-tight">
                            {getCardTranslation(card.name, language).keywords.slice(0, 2).join(' • ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <a href="/" className="inline-flex items-center text-amber-700 hover:text-amber-900 transition-colors text-lg">
            ← {t('backToReading')}
          </a>
        </motion.div>
      </div>

      {/* Image Modal */}
      {selectedCard && (
        <ImageModal
          isOpen={true}
          onClose={() => setSelectedCard(null)}
          imageUrl={selectedCard.imageUrl}
          card={selectedCard}
        />
      )}
    </div>
  );
}

export default CardGallery;