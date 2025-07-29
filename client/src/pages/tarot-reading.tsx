import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { tarotCards } from "@/lib/tarot-cards";
import { useLanguage } from "@/hooks/useLanguage";

interface SelectedCard {
  card: any;
  position: string;
}

export default function TarotReading() {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [question, setQuestion] = useState('');
  const [situation, setSituation] = useState('');
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);
  const [isCardRevealed, setIsCardRevealed] = useState(false);
  const { t } = useLanguage();

  const situations = [
    { id: 'love', label: '💕 연애/사랑', icon: '💕' },
    { id: 'career', label: '💼 직장/진로', icon: '💼' },
    { id: 'money', label: '💰 금전/재물', icon: '💰' },
    { id: 'family', label: '👨‍👩‍👧‍👦 가족/인간관계', icon: '👨‍👩‍👧‍👦' },
    { id: 'health', label: '🌿 건강', icon: '🌿' },
    { id: 'study', label: '📚 학업/성장', icon: '📚' },
    { id: 'dreams', label: '🌟 꿈/영감', icon: '🌟' },
    { id: 'general', label: '🔮 일반운세', icon: '🔮' }
  ];

  const positions = [
    '과거 (Past)',
    '현재 (Present)', 
    '미래 (Future)',
    '결론 (Conclusion)'
  ];

  const handleStartReading = () => {
    setCurrentStep('question');
  };

  const handleQuestionSubmit = () => {
    if (question.trim()) {
      setCurrentStep('cardSelection');
    } else {
      setCurrentStep('situationSelection');
    }
  };

  const handleSituationSelect = (situationId: string) => {
    setSituation(situationId);
    setCurrentStep('cardSelection');
  };

  const shuffledCards = React.useMemo(() => {
    const majorArcana = tarotCards.filter(card => card.suit === 'major');
    return [...majorArcana].sort(() => Math.random() - 0.5).slice(0, 12);
  }, []);

  const handleCardSelect = (card: any) => {
    if (selectedCards.length < 4) {
      const newSelection = {
        card,
        position: positions[selectedCards.length]
      };
      setSelectedCards([...selectedCards, newSelection]);
    }
  };

  const handleRevealCards = () => {
    if (selectedCards.length === 4) {
      setIsCardRevealed(true);
      setCurrentStep('results');
    }
  };

  const getCardInterpretation = (card: any, position: string) => {
    return `**${position}**: ${card.nameKo} - ${card.uprightInterpretation}`;
  };

  const generateComprehensiveReading = () => {
    if (selectedCards.length !== 4) return '';
    
    const cards = selectedCards.map(sc => sc.card);
    return `과거의 ${cards[0].nameKo}에서 현재의 ${cards[1].nameKo}로 이어지는 흐름을 보면, 
앞으로의 ${cards[2].nameKo}를 통해 ${cards[3].nameKo}의 결과를 얻게 될 것입니다.

이 카드들이 전하는 메시지는 현재 상황을 받아들이고, 
지혜롭게 대처하여 긍정적인 미래를 만들어가라는 것입니다.`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['🌸', '🍃', '✨', '🌟', '🦋'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <motion.h1 
                className="ghibli-title text-5xl mb-4 text-amber-800"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ✨ ipunitaro.com ✨
              </motion.h1>
              
              <motion.p 
                className="ghibli-text text-xl text-amber-700 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                이푸니타로 - 신비로운 고양이 타로의 세계에 오신 것을 환영합니다
              </motion.p>

              <motion.div 
                className="ghibli-card max-w-2xl mx-auto p-8"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h2 className="ghibli-title text-3xl mb-6 text-amber-800">
                  신비로운 타로 여행을 시작해보세요
                </h2>
                <p className="ghibli-text text-amber-700 mb-8 text-lg leading-relaxed">
                  4장의 카드로 과거, 현재, 미래, 결론을 알아보는<br />
                  마법같은 시간이 기다리고 있어요
                </p>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={handleStartReading}
                    className="ghibli-button text-xl px-12 py-4 rounded-full shadow-lg"
                  >
                    🔮 마법의 여행 시작하기
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}

          {currentStep === 'question' && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-2xl mx-auto"
            >
              <div className="ghibli-card p-8">
                <h2 className="ghibli-title text-3xl mb-6 text-amber-800 text-center">
                  궁금한 것을 물어보세요
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="ghibli-text block text-lg text-amber-700 mb-3">
                      타로에게 묻고 싶은 질문을 적어주세요 (선택사항)
                    </label>
                    <textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="예: 새로운 직장에서 어떻게 해야 할까요?"
                      className="w-full p-4 border-2 border-amber-200 rounded-xl focus:border-amber-400 focus:outline-none ghibli-text resize-none"
                      rows={4}
                    />
                  </div>

                  <div className="flex gap-4 justify-center">
                    <Button 
                      onClick={handleQuestionSubmit}
                      className="ghibli-button px-8 py-3"
                    >
                      {question.trim() ? '질문으로 리딩하기' : '상황 선택하기'}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'situationSelection' && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-4xl mx-auto"
            >
              <div className="ghibli-card p-8">
                <h2 className="ghibli-title text-3xl mb-8 text-amber-800 text-center">
                  어떤 분야가 궁금하신가요?
                </h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {situations.map((sit) => (
                    <motion.button
                      key={sit.id}
                      onClick={() => handleSituationSelect(sit.id)}
                      className="ghibli-card p-6 text-center hover:shadow-lg transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-3xl mb-2">{sit.icon}</div>
                      <div className="ghibli-text text-amber-700 font-medium">
                        {sit.label}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'cardSelection' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto"
            >
              <div className="text-center mb-8">
                <h2 className="ghibli-title text-3xl mb-4 text-amber-800">
                  직감으로 4장의 카드를 선택해주세요
                </h2>
                <p className="ghibli-text text-amber-700">
                  선택된 카드: {selectedCards.length}/4
                </p>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-6 mb-8">
                {shuffledCards.map((card, index) => (
                  <motion.div
                    key={`${card.id}-${index}`}
                    className="cursor-pointer"
                    onClick={() => handleCardSelect(card)}
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="ghibli-card aspect-[2/3] p-2 relative overflow-hidden group">
                      <div className="w-full h-full bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 rounded-lg flex items-center justify-center relative">
                        {/* Tarot card back design */}
                        <div className="absolute inset-2 border-2 border-white/30 rounded-lg"></div>
                        <div className="absolute inset-4 border border-white/20 rounded-lg"></div>
                        <div className="text-white/80 text-lg">✨</div>
                        
                        {/* Sparkle effects */}
                        <div className="absolute inset-0">
                          {[...Array(8)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="absolute w-1 h-1 bg-white rounded-full opacity-60"
                              style={{
                                left: `${20 + (i % 3) * 30}%`,
                                top: `${20 + Math.floor(i / 3) * 25}%`,
                              }}
                              animate={{
                                opacity: [0.3, 1, 0.3],
                                scale: [0.5, 1, 0.5],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.3,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      
                      {selectedCards.some(sc => sc.card.id === card.id) && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 ring-4 ring-yellow-400 rounded-lg"
                        />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {selectedCards.length === 4 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <Button 
                    onClick={handleRevealCards}
                    className="ghibli-button text-xl px-12 py-4"
                  >
                    🎴 카드 제출하기
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {currentStep === 'results' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto"
            >
              <div className="text-center mb-8">
                <h2 className="ghibli-title text-4xl mb-4 text-amber-800">
                  🔮 타로 리딩 결과
                </h2>
                {question && (
                  <div className="ghibli-card p-4 mb-6 max-w-2xl mx-auto">
                    <h3 className="ghibli-text text-lg text-amber-700 font-medium">
                      질문: {question}
                    </h3>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {selectedCards.map((selectedCard, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, rotateY: 180 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    className="text-center"
                  >
                    <div className="ghibli-card p-4 mb-4">
                      <h3 className="ghibli-title text-lg mb-3 text-amber-800">
                        {selectedCard.position}
                      </h3>
                      <div className="aspect-[2/3] mb-3 rounded-lg overflow-hidden">
                        <img 
                          src={selectedCard.card.imageUrl} 
                          alt={selectedCard.card.nameKo}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="ghibli-title text-amber-800 font-bold mb-2">
                        {selectedCard.card.nameKo}
                      </h4>
                      <p className="ghibli-text text-sm text-amber-700">
                        {selectedCard.card.keywords.join(', ')}
                      </p>
                    </div>
                    
                    <div className="ghibli-card p-4">
                      <p className="ghibli-text text-amber-700 text-sm leading-relaxed">
                        {selectedCard.card.uprightInterpretation}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="ghibli-card p-6">
                <h3 className="ghibli-title text-xl mb-4 text-amber-800">
                  종합 해석
                </h3>
                <div className="ghibli-text text-amber-700 whitespace-pre-line">
                  {generateComprehensiveReading()}
                </div>
              </div>

              <div className="text-center mt-8">
                <Button 
                  onClick={() => {
                    setCurrentStep('welcome');
                    setSelectedCards([]);
                    setQuestion('');
                    setSituation('');
                    setIsCardRevealed(false);
                  }}
                  className="ghibli-button px-8 py-3"
                >
                  새로운 리딩 시작하기
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}