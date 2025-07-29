import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import WelcomeSection from "@/components/welcome-section";
import QuestionInput from "@/components/question-input";
import CardSelection from "@/components/card-selection";
import ReadingResults from "@/components/reading-results";
import HybridSubscriptionModal from "@/components/hybrid-subscription-modal";
import { TarotCard, SelectedCard } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/hooks/useSubscription";
import { useLanguage } from "@/hooks/useLanguage";

type AppStep = 'welcome' | 'question' | 'selection' | 'results';

function TarotReading() {
  // 모든 useState를 명시적 초기값으로 안전하게 초기화
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCard[]>([]);
  const [aiInterpretation, setAiInterpretation] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [situation, setSituation] = useState<string>('');
  
  // 모든 hooks를 최상단에서 조건 없이 호출
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const subscription = useSubscription();
  const language = useLanguage();
  
  // 로딩 상태 처리
  if (!subscription || !language) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }
  
  const { canUseService, useReading, showUpgradeModal, setShowUpgradeModal, getCurrentTier } = subscription;
  const { t } = language;

  const startReading = () => {
    if (!canUseService()) {
      setShowUpgradeModal(true);
      return;
    }
    
    setCurrentStep('question');
  };

  const handleQuestionSubmit = (inputQuestion: string, inputSituation: string) => {
    setQuestion(inputQuestion);
    setSituation(inputSituation);
    
    // 타로 카드 배열 확인 및 초기화
    if (!TAROT_CARDS || TAROT_CARDS.length === 0) {
      toast({
        title: t('error'),
        description: t('cardDataError'),
        variant: "destructive",
      });
      return;
    }
    
    const shuffled = shuffleCards(TAROT_CARDS);
    setShuffledDeck(shuffled.slice(0, 12));
    setCurrentStep('selection');
  };

  const selectCard = (card: TarotCard, index: number) => {
    if (selectedCards.length >= 4) return; // 4장 고정
    
    const position = generateRandomPosition();
    
    const selectedCard: SelectedCard = {
      ...card,
      position,
      positionIndex: selectedCards.length
    };

    setSelectedCards(prev => [...prev, selectedCard]);
  };

  const aiInterpretationMutation = useMutation({
    mutationFn: async ({ cards }: { cards: SelectedCard[] }) => {
      const currentTier = getCurrentTier();
      const subscriptionStatus = currentTier === 'subscribed';
      
      // 언어 설정 디버그
      console.log('🌐 클라이언트 언어 설정:', language);
      
      const response = await fetch("/api/tarot/ai-interpretation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          cards, 
          situation: situation || 'general',
          userQuestion: question,
          isSubscribed: subscriptionStatus,
          language: language
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to generate AI interpretation");
      }
      return response.json();
    },
  });

  const revealCards = async () => {
    // 사용량 차감 처리
    if (!useReading()) {
      // 사용권이 부족할 때 모달 표시
      return;
    }
    
    setCurrentStep('results');
    
    // Scroll to top first, then scroll to current situation card
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const currentSituationElement = document.getElementById('current-situation-card');
      if (currentSituationElement) {
        currentSituationElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      }
    }, 1000);
    
    // Try to generate AI interpretation first
    try {
      const aiResult = await aiInterpretationMutation.mutateAsync({
        cards: selectedCards
      });
      
      // Set AI interpretation for display
      setAiInterpretation(aiResult.interpretation);
    } catch (error) {
      // AI 해석 생성 실패 시 기본 해석 사용
      toast({
        title: "해석 생성 실패",
        description: "기본 해석을 사용합니다.",
        variant: "destructive",
      });
      
      // Fallback to basic interpretation
      const interpretation = generateOverallReading(selectedCards);
      setAiInterpretation(interpretation);
    }
  };

  const resetReading = () => {
    setCurrentStep('welcome');
    setSelectedCards([]);
    setShuffledDeck([]);
    setAiInterpretation('');
  };

  const overallReading = selectedCards.length === 4 ? generateOverallReading(selectedCards) : '';

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating magical elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          >
            {['🌸', '🍃', '✨', '🌟', '🦋'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>
      
      {/* Header */}
      <header className="text-center py-8 relative z-10">
        <div className="container mx-auto px-4">
          <motion.h1 
            className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 glow-pulse mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            ✨ ipunitaro.com ✨
          </motion.h1>
          
          <motion.p 
            className="ghibli-text text-lg text-amber-600 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            이푸니타로
          </motion.p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 relative z-10">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <WelcomeSection onStartReading={startReading} />
            </motion.div>
          )}

          {currentStep === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <QuestionInput onSubmit={handleQuestionSubmit} />
            </motion.div>
          )}

          {currentStep === 'selection' && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <CardSelection
                shuffledDeck={shuffledDeck}
                selectedCards={selectedCards}
                onSelectCard={selectCard}
                onRevealCards={revealCards}
              />
            </motion.div>
          )}

          {currentStep === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <ReadingResults
                selectedCards={selectedCards}
                overallReading={aiInterpretation || overallReading}
                onNewReading={resetReading}
                isLoadingAI={aiInterpretationMutation.isPending}
                question={question}
                situation={situation}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <HybridSubscriptionModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </div>
  );
}

export default TarotReading;