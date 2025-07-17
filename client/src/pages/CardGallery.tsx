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
  const [viewedCards, setViewedCards] = useState<Set<string>>(
    new Set(JSON.parse(localStorage.getItem('viewedCards') || '[]'))
  );
  const { hasPackageAccess, getGalleryAccess, showUpgradeModal, setShowUpgradeModal } = useSubscription();
  
  // 디버깅용 로그
  const packageType = localStorage.getItem('packageType') || '';
  const packageUsage = parseInt(localStorage.getItem('packageUsage') || '0');
  const galleryAccessData = getGalleryAccess();
  console.log('Gallery Access Debug:', { 
    packageType, 
    packageUsage, 
    hasAccess: hasPackageAccess(),
    galleryAccess: galleryAccessData
  });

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
    const galleryAccess = getGalleryAccess();
    
    // 10회 패키지 - 1회 제한 확인
    if (galleryAccess.viewLimit === 1) {
      const cardId = `${card.name}_${card.suit || 'major'}`;
      if (viewedCards.has(cardId)) {
        // 이미 본 카드는 접근 불가
        return;
      }
      // 새로운 카드 열람 시 viewedCards에 추가
      const newViewedCards = new Set(viewedCards);
      newViewedCards.add(cardId);
      setViewedCards(newViewedCards);
      localStorage.setItem('viewedCards', JSON.stringify(Array.from(newViewedCards)));
    }
    
    setSelectedCard(card);
  };

  // 무료 사용자 갤러리 접근 제한
  if (!hasPackageAccess()) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <h1 className="ghibli-title text-5xl md:text-6xl mb-8 text-amber-900">
              🔒 패키지 구매하고 카드 갤러리 보기
            </h1>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-amber-200 mb-8">
              <div className="text-6xl mb-6">🌟</div>
              
              <h2 className="ghibli-text text-2xl text-amber-800 mb-4">
                패키지 구매 시 전체 갤러리 이용 가능
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 text-sm">
                <div className="bg-amber-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-amber-800 mb-2">1회 패키지 ₩900</h3>
                  <p className="text-amber-700">컵 갤러리</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-blue-800 mb-2">3회 패키지 ₩2,500</h3>
                  <p className="text-blue-700">컵+펜타클 갤러리</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-indigo-800 mb-2">5회 패키지 ₩3,900</h3>
                  <p className="text-indigo-700">컵/펜타클/소드 갤러리</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-purple-800 mb-2">7회 패키지 ₩5,000</h3>
                  <p className="text-purple-700">컵/펜타클/소드/완즈 전체</p>
                </div>
                <div className="bg-pink-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-pink-800 mb-2">10회 패키지 ₩7,000</h3>
                  <p className="text-pink-700">메이저+마이너 전체 1회</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-emerald-800 mb-2">15회 패키지 ₩9,900</h3>
                  <p className="text-emerald-700">메이저+마이너 무제한</p>
                </div>
                <div className="bg-teal-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-teal-800 mb-2">30회 패키지 ₩15,000</h3>
                  <p className="text-teal-700">메이저+마이너 무제한</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <motion.button
                  onClick={() => setShowUpgradeModal(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ✨ 패키지 구매하고 갤러리 보기 ✨
                </motion.button>
                
                <div className="text-sm text-amber-600">
                  ₩900부터 시작 • 패키지별 차등 갤러리 이용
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

  // 패키지별 갤러리 접근 권한 확인
  const galleryAccess = getGalleryAccess();
  const allowedSections = gallerySections.filter(section => {
    const sectionType = section.cards[0]?.type === 'major' ? 'major' : 
                       section.cards[0]?.suit || 'unknown';
    return galleryAccess.sections.includes(sectionType);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
      <div className="max-w-7xl mx-auto px-4">        
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="ghibli-title text-5xl md:text-6xl mb-4 text-amber-900">
            🌟 타로 카드 갤러리 🌟
          </h1>
          <p className="ghibli-text text-xl text-amber-700 mb-4">
            Ipuni's Tarot World의 모든 카드를 만나보세요
          </p>
          <div className="inline-flex items-center gap-2 bg-amber-100 px-6 py-3 rounded-full">
            <span className="text-2xl">🎴</span>
            <span className="ghibli-text text-amber-800 font-semibold">
              {allowedSections.reduce((sum, section) => sum + section.cards.length, 0)}장 / {totalCards}장 이용 가능
            </span>
          </div>
        </motion.div>

        {/* 통계 개요 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8">
            <h3 className="ghibli-title text-2xl text-amber-800 text-center mb-6">
              📊 이용 가능한 카드 컬렉션
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {allowedSections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className={`bg-gradient-to-br ${section.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <span className="text-3xl">{section.icon}</span>
                  </div>
                  <p className="ghibli-text text-amber-800 font-semibold text-sm">
                    {section.title}
                  </p>
                  <p className="text-amber-600 text-sm">
                    {section.cards.length}장
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 카드 섹션들 */}
        {allowedSections.map((section, sectionIndex) => (
          <motion.section
            key={section.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + sectionIndex * 0.2 }}
            className="mb-20"
          >
            {/* 섹션 헤더 */}
            <div className={`bg-gradient-to-r ${section.color} text-white rounded-3xl p-8 mb-12 shadow-2xl`}>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">{section.icon}</span>
                <h2 className="ghibli-title text-3xl md:text-4xl">{section.title}</h2>
              </div>
              <p className="ghibli-text text-lg opacity-90 mb-4">{section.description}</p>
              <div className="flex items-center gap-4 text-sm opacity-80">
                <span>총 {section.cards.length}장의 카드</span>
                {section.cards.length > 0 && (
                  <>
                    <span>•</span>
                    <span>클릭하여 상세 정보 확인</span>
                  </>
                )}
              </div>
            </div>

            {/* 카드 그리드 */}
            {section.cards.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {section.cards.map((card, cardIndex) => {
                  const galleryAccess = getGalleryAccess();
                  const cardId = `${card.name}_${card.suit || 'major'}`;
                  const isViewed = viewedCards.has(cardId);
                  const isLimited = galleryAccess.viewLimit === 1;
                  const isBlocked = isLimited && isViewed;
                  
                  return (
                    <motion.div
                      key={`${section.title}-${card.id}-${cardIndex}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + sectionIndex * 0.2 + cardIndex * 0.05 }}
                      whileHover={{ scale: isBlocked ? 1 : 1.05, y: isBlocked ? 0 : -5 }}
                      className={`group ${isBlocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      onClick={() => handleCardClick(card)}
                    >
                      <div className={`ghibli-card bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${isBlocked ? 'opacity-50' : ''}`}>
                        {/* 카드 이미지 */}
                        <div className="aspect-[2/3] overflow-hidden relative">
                          <img
                            src={card.imageUrl}
                            alt={card.nameKo}
                            className={`w-full h-full object-cover transition-transform duration-300 ${isBlocked ? 'grayscale' : 'group-hover:scale-110'}`}
                          />
                          {/* 10회 패키지 제한 오버레이 */}
                          {isBlocked && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                              <div className="text-white text-center">
                                <div className="text-2xl mb-2">🔒</div>
                                <div className="text-sm font-bold">이미 열람함</div>
                              </div>
                            </div>
                          )}
                          {/* 일반 호버 오버레이 */}
                          {!isBlocked && (
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <div className="text-white text-3xl">🔍</div>
                            </div>
                          )}
                          {/* 클릭 힌트 */}
                          {!isBlocked && (
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="bg-white/90 rounded-full p-1.5">
                                <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                              </div>
                            </div>
                          )}
                          {/* 열람 완료 표시 */}
                          {isViewed && isLimited && (
                            <div className="absolute top-2 left-2">
                              <div className="bg-green-500 text-white rounded-full p-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* 카드 정보 */}
                        <div className="p-4">
                          <h3 className="ghibli-serif font-bold text-lg mb-2 text-amber-900 text-center">
                            {card.nameKo}
                          </h3>
                          <p className="ghibli-text text-sm text-amber-600 mb-3 text-center">
                            {card.name}
                          </p>
                          <div className="flex flex-wrap gap-1 justify-center">
                            {card.keywords.slice(0, 2).map((keyword, idx) => (
                              <span
                                key={idx}
                                className="text-xs px-2 py-1 bg-amber-100 text-amber-800 rounded-full"
                              >
                                {keyword}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + sectionIndex * 0.2 }}
                className="text-center py-16"
              >
                <div className="text-8xl mb-6">🌸</div>
                <h3 className="ghibli-title text-2xl text-amber-700 mb-3">
                  이 슈트의 카드들은 곧 추가될 예정이에요
                </h3>
                <p className="ghibli-text text-amber-600">
                  새로운 카드들을 기대해 주세요!
                </p>
              </motion.div>
            )}
          </motion.section>
        ))}

        {/* 하단 메시지 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center py-16"
        >
          <div className="ghibli-card bg-white/90 backdrop-blur-sm rounded-3xl p-10 mx-auto max-w-3xl shadow-xl">
            <div className="text-6xl mb-6">✨</div>
            <h3 className="ghibli-title text-3xl text-amber-900 mb-6">
              마법의 여정은 계속됩니다
            </h3>
            <p className="ghibli-text text-lg text-amber-700 leading-relaxed">
              각 카드에는 고유한 이야기와 지혜가 담겨 있습니다.<br/>
              카드를 클릭하여 더 자세한 의미를 확인하고, 나만의 타로 여행을 시작해보세요.<br/>
              <span className="text-amber-600 font-semibold">모든 카드가 당신만의 특별한 메시지를 전해드립니다.</span>
            </p>
            <div className="mt-8 flex justify-center space-x-4">
              <div className="text-2xl">🎴</div>
              <div className="text-2xl">🔮</div>
              <div className="text-2xl">⭐</div>
            </div>
          </div>
        </motion.div>

        {/* 새로운 모험 떠나기 배너 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
          className="pb-16"
        >
          <div className="ghibli-card bg-gradient-to-r from-amber-100 via-rose-100 to-purple-100 rounded-3xl border-2 border-amber-200 shadow-xl p-10 mx-auto max-w-4xl relative overflow-hidden">
            {/* 배경 장식 */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-200/30 via-rose-200/30 to-purple-200/30"></div>
            <div className="absolute top-6 left-6 text-amber-400 text-4xl gentle-bounce">🌟</div>
            <div className="absolute top-6 right-6 text-purple-400 text-4xl gentle-bounce" style={{ animationDelay: '0.5s' }}>✨</div>
            <div className="absolute bottom-6 left-6 text-rose-400 text-4xl gentle-bounce" style={{ animationDelay: '1s' }}>🌸</div>
            <div className="absolute bottom-6 right-6 text-amber-400 text-4xl gentle-bounce" style={{ animationDelay: '1.5s' }}>🍃</div>
            
            <div className="relative z-10 text-center">
              <h3 className="ghibli-title text-4xl font-bold text-amber-700 mb-6 glow-pulse">
                🌙 새로운 모험을 떠나보세요 🌙
              </h3>
              <p className="ghibli-text text-amber-600 text-xl mb-8 leading-relaxed">
                마법 같은 이야기가 또 다른 여행을 기다리고 있어요.<br />
                카드들이 전하는 새로운 메시지를 만나보세요.
              </p>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => window.location.href = '/'}
                  className="ghibli-button ghibli-text text-white font-bold py-6 px-16 rounded-full shadow-2xl border-0 text-2xl relative overflow-hidden group bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-4">
                    🎋 새로운 모험 떠나기 🎋
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </button>
              </motion.div>
            </div>
            
            <div className="absolute inset-0 shimmer opacity-5"></div>
          </div>
        </motion.div>
      </div>

      {/* 이미지 모달 */}
      {selectedCard && (
        <ImageModal
          isOpen={!!selectedCard}
          onClose={() => setSelectedCard(null)}
          imageUrl={selectedCard.imageUrl}
          cardName={selectedCard.nameKo}
          cardMeaning={selectedCard.uprightMeaning}
        />
      )}
    </div>
  );
}