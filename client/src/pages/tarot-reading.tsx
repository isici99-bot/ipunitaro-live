import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import WelcomeSection from "@/components/welcome-section";
import CardSelection from "@/components/card-selection";
import ReadingResults from "@/components/reading-results";
import SubscriptionModal from "@/components/subscription-modal";
import PaymentRequired from "@/components/payment-required";
import QuestionInput from "@/components/question-input";
import SituationSelector from "@/components/situation-selector";
import InstallPrompt from "@/components/install-prompt";
import { TarotCard, SelectedCard, ReadingSituation } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";
import { apiRequest } from "@/lib/queryClient";
import { useSubscription } from "@/hooks/use-subscription";
import { usePayment } from "@/hooks/use-payment";


import { useToast } from "@/hooks/use-toast";

type AppStep = 'welcome' | 'question' | 'situation' | 'selection' | 'payment' | 'results';

export default function TarotReading() {
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCard[]>([]);
  const [selectedSituation, setSelectedSituation] = useState<ReadingSituation | null>(null);
  const [userQuestion, setUserQuestion] = useState<string>('');
  const [questionCategory, setQuestionCategory] = useState<string>('');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [aiInterpretation, setAiInterpretation] = useState<string>('');
  const [, setLocation] = useLocation();
  const { subscriptionStatus, canPerformReading, recordReading, subscribe, getRemainingReadings } = useSubscription();
  const { canViewResults, useCredit } = usePayment();

  const { toast } = useToast();

  const startReading = () => {
    setCurrentStep('question');
  };

  const handleQuestionSubmit = (question: string, category: string) => {
    setUserQuestion(question);
    setQuestionCategory(category);
    // 질문이 있으면 바로 카드 선택으로 (12장 랜덤 선택)
    const shuffled = shuffleCards(TAROT_CARDS);
    setShuffledDeck(shuffled.slice(0, 12));
    setCurrentStep('selection');
  };

  const skipQuestion = () => {
    setUserQuestion('');
    setQuestionCategory('');
    // 질문이 없으면 상황 선택으로
    setCurrentStep('situation');
  };

  const handleCategorySelect = (category: string) => {
    setUserQuestion(`${category} 관련 질문`);
    setQuestionCategory(category);
    const shuffled = shuffleCards(TAROT_CARDS);
    setShuffledDeck(shuffled.slice(0, 12));
    setCurrentStep('selection');
  };

  const proceedWithSituation = () => {
    if (!selectedSituation) return;
    
    const shuffled = shuffleCards(TAROT_CARDS);
    setShuffledDeck(shuffled.slice(0, 12));
    setCurrentStep('selection');
  };

  const selectCard = (card: TarotCard, index: number) => {
    if (selectedCards.length >= 4) return;
    
    const position = generateRandomPosition();
    const positionNames = ['현재 상황', '장애물', '조언', '미래 결과'];
    
    const selectedCard: SelectedCard = {
      ...card,
      position,
      positionIndex: selectedCards.length
    };

    setSelectedCards(prev => [...prev, selectedCard]);
  };

  const aiInterpretationMutation = useMutation({
    mutationFn: async ({ cards, userQuestion, situation }: { cards: SelectedCard[], userQuestion?: string, situation?: string }) => {
      const response = await fetch("/api/tarot/ai-interpretation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cards, userQuestion, situation }),
      });
      if (!response.ok) {
        throw new Error("Failed to generate AI interpretation");
      }
      return response.json();
    },
  });

  const saveReadingMutation = useMutation({
    mutationFn: async (readingData: any) => {
      const response = await fetch("/api/tarot/reading", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(readingData),
      });
      if (!response.ok) {
        throw new Error("Failed to save reading");
      }
      return response.json();
    },
  });

  const revealCards = async () => {
    // 결제 여부 확인
    if (!canViewResults()) {
      setCurrentStep('payment');
      return;
    }

    // 크레딧 사용
    useCredit();
    
    // If no situation selected (question-based reading), use general
    const situation = selectedSituation || 'general';
    
    setCurrentStep('results');
    
    // Scroll to top first, then scroll to current situation card (browser only)
    if (typeof window !== 'undefined') {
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
    }
    
    const timestamp = new Date().toISOString();
    
    // Try to generate AI interpretation first
    try {
      const aiResult = await aiInterpretationMutation.mutateAsync({
        cards: selectedCards.slice(0, 4),
        userQuestion: userQuestion || undefined,
        situation: situation
      });
      
      // Set AI interpretation for display
      setAiInterpretation(aiResult.interpretation);
      
      // Save the reading to database with AI interpretation
      const readingData = {
        userId: null,
        cards: selectedCards.slice(0, 4),
        interpretation: aiResult.interpretation,
        situation: situation,
        question: userQuestion || null,
        createdAt: timestamp,
      };
      
      saveReadingMutation.mutate(readingData);
    } catch (error) {
      console.error("AI 해석 생성 실패:", error);
      toast({
        title: "해석 생성 실패",
        description: "기본 해석을 사용합니다.",
        variant: "destructive",
      });
      
      // Fallback to original interpretation
      const interpretation = generateOverallReading(selectedCards, subscriptionStatus.isSubscribed);
      setAiInterpretation(interpretation);
      
      const readingData = {
        userId: null,
        cards: selectedCards.slice(0, 4),
        interpretation,
        situation: situation,
        question: userQuestion || null,
        createdAt: timestamp,
      };
      
      saveReadingMutation.mutate(readingData);
    }
  };

  const resetReading = () => {
    setCurrentStep('welcome');
    setSelectedCards([]);
    setShuffledDeck([]);
    setSelectedSituation(null);
    setUserQuestion('');
    setQuestionCategory('');
  };

  const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
    try {
      // In a real app, you would integrate with a payment processor here
      subscribe(plan);
      setShowSubscriptionModal(false);
      
      toast({
        title: "구독 완료!",
        description: `${plan === 'monthly' ? '월간' : '연간'} 프리미엄 플랜이 활성화되었습니다. 이제 무제한 리딩을 즐겨보세요!`,
      });
    } catch (error) {
      toast({
        title: "구독 실패",
        description: "구독 처리 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive"
      });
    }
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
            Ipuni's Tarot World
          </motion.h1>
          <p className="ghibli-text text-amber-600/80 text-sm">
            Ipuni's Tarot World since2025 • 따뜻한 마음으로 전하는 타로 이야기
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-8">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.5 }}
            >
              <WelcomeSection onStart={startReading} />
            </motion.div>
          )}

          {currentStep === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.5 }}
            >
              <QuestionInput 
                onSubmitQuestion={handleQuestionSubmit}
                onCategorySelect={handleCategorySelect}
              />
            </motion.div>
          )}

          {currentStep === 'situation' && (
            <motion.div
              key="situation"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.5 }}
            >
              <SituationSelector
                selectedSituation={selectedSituation}
                onSelectSituation={setSelectedSituation}
                onContinue={proceedWithSituation}
              />
            </motion.div>
          )}

          {currentStep === 'selection' && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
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

          {currentStep === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <PaymentRequired selectedCardsCount={selectedCards.length} />
            </motion.div>
          )}

          {currentStep === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <ReadingResults
                selectedCards={selectedCards}
                overallReading={aiInterpretation}
                onNewReading={resetReading}
                isLoadingAI={aiInterpretationMutation.isPending}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <div className="ghibli-card bg-white/90 backdrop-blur-sm rounded-2xl border-2 border-amber-200 shadow-lg py-8 px-6 inline-block">
            <p className="ghibli-title text-2xl text-amber-700 mb-3">Ipuni's Tarot World</p>
            <p className="ghibli-text text-amber-600/80 text-sm leading-relaxed">
              © since2025 Ipuni's Tarot World<br/>
              모든 이야기는 따뜻한 마음과 전통적인 타로 의미를 바탕으로 전해집니다 ✨
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
