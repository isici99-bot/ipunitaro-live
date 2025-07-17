import { motion } from "framer-motion";
import { useState } from "react";
import { TAROT_CARDS } from "@/lib/tarot-cards";
import { TarotCard } from "@shared/schema";
import ImageModal from "@/components/image-modal";
import { useSubscription } from "@/hooks/useSubscription";
import SubscriptionModal from "@/components/subscription-modal";

interface GallerySection {
  title: string;
  description: string;
  cards: TarotCard[];
  color: string;
  icon: string;
}

export function CardGallery() {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const { subscription, showUpgradeModal, setShowUpgradeModal } = useSubscription();

  // 카드들을 타입과 슈트별로 분류
  const majorArcana = TAROT_CARDS.filter(card => card.type === "major");
  const cups = TAROT_CARDS.filter(card => card.type === "minor" && card.suit === "cups");
  const pentacles = TAROT_CARDS.filter(card => card.type === "minor" && card.suit === "pentacles");
  const swords = TAROT_CARDS.filter(card => card.type === "minor" && card.suit === "swords");
  const wands = TAROT_CARDS.filter(card => card.type === "minor" && card.suit === "wands");

  const gallerySections: GallerySection[] = [
    {
      title: "메이저 아르카나",
      description: "인생의 큰 여정과 영적 성장을 나타내는 카드들입니다. 각 카드는 중요한 인생의 교훈과 깊은 의미를 담고 있습니다.",
      cards: majorArcana,
      color: "from-purple-500 to-indigo-600",
      icon: "👑"
    },
    {
      title: "컵 슈트 (Cups)",
      description: "감정, 사랑, 관계, 영성을 나타내는 물의 원소입니다. 마음의 세계와 감정적 경험을 다룹니다.",
      cards: cups,
      color: "from-blue-500 to-cyan-600",
      icon: "🏆"
    },
    {
      title: "펜타클 슈트 (Pentacles)",
      description: "물질, 돈, 건강, 실용성을 나타내는 땅의 원소입니다. 현실적인 성취와 물질적 풍요를 다룹니다.",
      cards: pentacles,
      color: "from-green-500 to-emerald-600",
      icon: "💰"
    },
    {
      title: "소드 슈트 (Swords)",
      description: "정신, 사고, 갈등, 커뮤니케이션을 나타내는 공기의 원소입니다. 지적 활동과 정신적 도전을 다룹니다.",
      cards: swords,
      color: "from-gray-500 to-slate-600",
      icon: "⚔️"
    },
    {
      title: "완드 슈트 (Wands)",
      description: "열정, 창의력, 에너지, 행동을 나타내는 불의 원소입니다. 영감과 의지력, 창조적 활동을 다룹니다.",
      cards: wands,
      color: "from-orange-500 to-red-600",
      icon: "🔥"
    }
  ];

  const totalCards = TAROT_CARDS.length;

  // 구독 등급별 갤러리 접근 제한
  if (!subscription.isSubscribed) {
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
                구독 등급별 차별화된 갤러리 경험
              </h2>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6 text-sm">
                <div className="bg-amber-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-amber-800 mb-2">기본형 ₩9,900</h3>
                  <p className="text-amber-700">메이저 아르카나 22장만</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-purple-800 mb-2">프리미엄 ₩19,900</h3>
                  <p className="text-purple-700">메이저 + 마이너 1개 슈트</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border">
                  <h3 className="font-bold text-emerald-800 mb-2">VIP ₩39,900</h3>
                  <p className="text-emerald-700">전체 79장 모든 카드</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <motion.button
                  onClick={() => setShowUpgradeModal(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ✨ 프리미엄 구독하고 갤러리 보기 ✨
                </motion.button>
                
                <div className="text-sm text-amber-600">
                  월 ₩9,900부터 시작 • 언제든 해지 가능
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

  // 기본형: 메이저 아르카나만
  const allowedSections = subscription.tier === 'basic' 
    ? gallerySections.slice(0, 1) // 메이저 아르카나만
    : subscription.tier === 'premium' 
    ? gallerySections.slice(0, 2) // 메이저 + 컵 슈트
    : gallerySections; // VIP: 모든 섹션

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 구독 등급 표시 */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-4"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full">
            <span className="text-purple-600 font-bold text-sm">
              {subscription.tier === 'basic' ? '🥉 기본형' : 
               subscription.tier === 'premium' ? '🥈 프리미엄' : '🥇 VIP'} 구독 중
            </span>
          </div>
        </motion.div>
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
              총 {totalCards}장의 신비로운 카드 컬렉션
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
              📊 카드 컬렉션 현황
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

        {/* 갤러리 섹션들 */}
        {allowedSections.map((section, sectionIndex) => (
          <motion.section
            key={section.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + sectionIndex * 0.2 }}
            className="mb-20"
          >
            {/* 섹션 헤더 */}
            <div className={`bg-gradient-to-r ${section.color} p-8 rounded-2xl mb-8 text-white shadow-xl`}>
              <div className="flex items-center gap-4 mb-3">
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
                {section.cards.map((card, cardIndex) => (
                  <motion.div
                    key={`${section.title}-${card.id}-${cardIndex}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + sectionIndex * 0.2 + cardIndex * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedCard(card)}
                  >
                    <div className="ghibli-card bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                      {/* 카드 이미지 */}
                      <div className="aspect-[2/3] overflow-hidden relative">
                        <img
                          src={card.imageUrl}
                          alt={card.nameKo}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        {/* 호버 오버레이 */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="text-white text-3xl">🔍</div>
                        </div>
                        {/* 클릭 힌트 */}
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-white/90 rounded-full p-1.5">
                            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </div>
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
                ))}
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
      </div>

      {/* 이미지 모달 */}
      {selectedCard && (
        <ImageModal
          isOpen={!!selectedCard}
          onClose={() => setSelectedCard(null)}
          imageUrl={selectedCard.imageUrl}
          cardName={selectedCard.nameKo}
          cardMeaning={selectedCard.uprightInterpretation}
        />
      )}
    </div>
  );
}