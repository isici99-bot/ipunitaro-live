import { motion } from "framer-motion";
import * as React from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { TAROT_CARDS, generateRandomPosition } from "@/lib/tarot-cards";
import { TarotCard } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import ImageModal from "@/components/image-modal";
import { useLanguage } from "@/hooks/useLanguage";

// 감성적이고 몰입감 있는 한 장 카드 리딩 메시지 생성
function generateDailyFortuneMessage(card: TarotCard, position: 'upright' | 'reversed', language: string): string {
  if (language === 'ko') {
    const openings = [
      "지금 당신에게 필요한 특별한 메시지가 도착했어요.",
      "우주가 당신에게 보내는 따뜻한 신호입니다.",
      "당신의 마음에 필요한 소중한 이야기예요.",
      "마음을 밝혀줄 지혜로운 메시지를 받아보세요.",
      "타로의 에너지가 당신에게 속삭이는 말씀입니다."
    ];

    const metaphors = [
      `마치 ${card.nameKo}의 빛이 당신의 하루를 환하게 비추고 있는 것 같아요.`,
      `${card.nameKo}가 가진 특별한 에너지가 오늘 하루 동안 당신을 보호해줄 거예요.`,
      `오늘은 ${card.nameKo}의 지혜가 당신의 걸음걸음을 인도할 날입니다.`,
      `${card.nameKo}의 축복이 당신의 하루에 새로운 가능성을 열어줄 것 같네요.`
    ];

    const advice = [
      "마음을 열고 새로운 기회들을 받아들여보세요.",
      "내면의 목소리에 귀 기울이며 지혜를 찾아보세요.",
      "작은 순간들 속에서도 특별한 의미를 발견해보세요.",
      "긍정적인 에너지로 이 순간을 채워보시는 건 어떨까요?",
      "지금 만나는 모든 순간들이 당신에게 선물이 될 거예요."
    ];

    const closings = [
      "당신답게, 아름답게 빛나는 시간이 되길 바라요. ✨",
      "따뜻한 미소로 가득한 순간들이 함께하길 바라요. 🌸",
      "작은 행복들이 당신을 찾아갈 특별한 시간이 될 것 같아요. 🌟",
      "당신만의 빛깔로 이 순간을 물들여보세요. 🎋"
    ];

    const opening = openings[Math.floor(Math.random() * openings.length)];
    const metaphor = metaphors[Math.floor(Math.random() * metaphors.length)];
    const dailyAdvice = advice[Math.floor(Math.random() * advice.length)];
    const closing = closings[Math.floor(Math.random() * closings.length)];

    return `${opening}\n\n${metaphor}\n\n${dailyAdvice}\n\n${closing}`;
  } else {
    // English messages
    const openings = [
      "Here's a special message just for you today.",
      "The universe is sending you a warm signal.",
      "This is a precious story your heart needs to hear.",
      "Receive this wise message to brighten your soul.",
      "The tarot's energy whispers these words to you."
    ];

    const metaphors = [
      `It feels like ${card.name}'s light is illuminating your entire day.`,
      `The special energy of ${card.name} will protect you throughout today.`,
      `Today is a day when ${card.name}'s wisdom will guide your every step.`,
      `${card.name}'s blessing seems to open new possibilities in your day.`
    ];

    const advice = [
      "Open your heart and embrace new opportunities.",
      "Listen to your inner voice and seek wisdom.",
      "Find special meaning even in small moments.",
      "How about filling this moment with positive energy?",
      "Every moment you encounter today will be a gift to you."
    ];

    const closings = [
      "May this be a time for you to shine beautifully, just as you are. ✨",
      "May moments filled with warm smiles be with you. 🌸",
      "This seems to be a special time when small joys will find you. 🌟",
      "Color this moment with your own unique light. 🎋"
    ];

    const opening = openings[Math.floor(Math.random() * openings.length)];
    const metaphor = metaphors[Math.floor(Math.random() * metaphors.length)];
    const dailyAdvice = advice[Math.floor(Math.random() * advice.length)];
    const closing = closings[Math.floor(Math.random() * closings.length)];

    return `${opening}\n\n${metaphor}\n\n${dailyAdvice}\n\n${closing}`;
  }
}

export function DailyFortune() {
  const [selectedCard, setSelectedCard] = React.useState<TarotCard | null>(null);
  const [cardPosition, setCardPosition] = React.useState<'upright' | 'reversed' | null>(null);
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [showImageModal, setShowImageModal] = React.useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t, language } = useLanguage();

  const drawCard = () => {
    // 오늘의 운세는 무료로 제공 - 구독 체크 없이 바로 실행
    const randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
    const card = TAROT_CARDS[randomIndex];
    const position = generateRandomPosition();
    
    setSelectedCard(card);
    setCardPosition(position);
    setIsRevealed(true);
  };



  const handleCardClick = () => {
    if (selectedCard) {
      setShowImageModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="ghibli-title text-5xl md:text-6xl mb-4 text-amber-900">
            🌟 {t('singleCardReading')} 🌟
          </h1>
          <p className="ghibli-text text-xl text-amber-700 mb-6">
            {t('dailyFortuneMessage')}
          </p>
        </motion.div>

        {!isRevealed ? (
          /* 카드 뽑기 섹션 */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.div
              className="mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div 
                className="ghibli-card w-64 h-96 mx-auto mb-8 p-8 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br from-amber-100 to-orange-100 border-2 border-amber-200 hover:shadow-xl transition-all duration-300"
                onClick={drawCard}
                data-testid="card-select"
              >
                <div className="text-6xl mb-4">🎴</div>
                <p className="ghibli-text text-amber-700 text-center text-lg">
                  {t('mysticalCardWaiting')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                onClick={drawCard}
                className="ghibli-button text-xl px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                data-testid="button-start-reading"
              >
                ✨ {t('dailyFortuneButton')} ✨
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          /* 결과 표시 섹션 */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* 선택된 카드 */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="inline-block"
              >
                <div
                  className="ghibli-card w-64 h-96 mx-auto cursor-pointer hover:shadow-xl transition-shadow duration-300"
                  onClick={handleCardClick}
                >
                  <img
                    src={selectedCard?.imageUrl}
                    alt={selectedCard?.nameKo}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="ghibli-title text-2xl text-amber-800 mt-4"
                >
                  {selectedCard ? (language === 'ko' ? selectedCard.nameKo : selectedCard.name) : ''}
                </motion.p>
              </motion.div>
            </div>

            {/* 해석 */}
            {selectedCard && cardPosition && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="ghibli-card p-8 bg-white/90 backdrop-blur-sm"
              >
                <h3 className="ghibli-title text-2xl text-amber-800 mb-4 text-center">
                  🌸 {t('todaysMessage')} 🌸
                </h3>
                <div className="ghibli-text text-amber-700 text-lg leading-relaxed space-y-4">
                  <p className="ghibli-title text-center text-xl font-semibold mb-4">
                    {cardPosition === 'upright' ? 
                      (language === 'ko' ? selectedCard.uprightMeaning : selectedCard.keywords.join(', ')) : 
                      (language === 'ko' ? selectedCard.reversedMeaning : selectedCard.keywords.join(', '))}
                  </p>
                  <div className="space-y-3">
                    {generateDailyFortuneMessage(selectedCard, cardPosition, language).split('\n').map((line, index) => (
                      <p key={index} className="ghibli-text text-center leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 액션 버튼들 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-center space-y-4"
            >
              <Button
                onClick={() => setLocation('/')}
                className="ghibli-button text-xl px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                🌟 {t('startJourney')} 🌟
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* 이미지 모달 */}
        {selectedCard && (
          <ImageModal
            isOpen={showImageModal}
            onClose={() => setShowImageModal(false)}
            imageUrl={selectedCard.imageUrl}
            cardName={language === 'ko' ? selectedCard.nameKo : selectedCard.name}
            cardMeaning={cardPosition === 'upright' ? 
              (language === 'ko' ? selectedCard.uprightMeaning : selectedCard.keywords.join(', ')) : 
              (language === 'ko' ? selectedCard.reversedMeaning : selectedCard.keywords.join(', '))}
          />
        )}
        

      </div>
    </div>
  );
}