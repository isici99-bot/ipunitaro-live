import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import WelcomeSection from "@/components/welcome-section";
import CardSelection from "@/components/card-selection";
import ReadingResults from "@/components/reading-results";
import SubscriptionModal from "@/components/subscription-modal";
import QuestionInput from "@/components/question-input";
import SituationSelector from "@/components/situation-selector";
import InstallPrompt from "@/components/install-prompt";
import { TarotCard, SelectedCard, ReadingSituation } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";
import { apiRequest } from "@/lib/queryClient";
import { useSubscription } from "@/hooks/use-subscription";

import { useReadingAnalytics } from "@/hooks/use-reading-analytics";
import { useToast } from "@/hooks/use-toast";

type AppStep = 'welcome' | 'question' | 'situation' | 'selection' | 'results';

export default function TarotReading() {
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCard[]>([]);
  const [selectedSituation, setSelectedSituation] = useState<ReadingSituation | null>(null);
  const [userQuestion, setUserQuestion] = useState<string>('');
  const [questionCategory, setQuestionCategory] = useState<string>('');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [, setLocation] = useLocation();
  const { subscriptionStatus, canPerformReading, recordReading, subscribe, getRemainingReadings } = useSubscription();
  const { addReading } = useReadingAnalytics();
  const { toast } = useToast();

  const startReading = () => {
    setCurrentStep('question');
  };

  const handleQuestionSubmit = (question: string, category: string) => {
    setUserQuestion(question);
    setQuestionCategory(category);
    // 질문이 있으면 바로 카드 선택으로
    setShuffledDeck(shuffleCards(TAROT_CARDS));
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
    setShuffledDeck(shuffleCards(TAROT_CARDS));
    setCurrentStep('selection');
  };

  const proceedWithSituation = () => {
    if (!selectedSituation) return;
    
    const shuffled = shuffleCards(TAROT_CARDS);
    setShuffledDeck(shuffled);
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

  const revealCards = () => {
    // If no situation selected (question-based reading), use general
    const situation = selectedSituation || 'general';
    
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
    
    const timestamp = new Date().toISOString();
    const interpretation = generateOverallReading(selectedCards, subscriptionStatus.isSubscribed);
    
    // Save the reading to database
    const readingData = {
      userId: null, // For now, no user authentication
      cards: selectedCards.slice(0, 4), // Ensure exactly 4 cards
      interpretation,
      situation: situation,
      question: userQuestion || null, // 질문 내용 저장
      createdAt: timestamp,
    };
    
    // Add to analytics
    addReading({
      cards: selectedCards,
      situation: situation,
      timestamp
    });
    
    saveReadingMutation.mutate(readingData);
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
    <div className="mystical-bg min-h-screen text-white">
      {/* Header */}
      <header className="relative p-6 text-center border-b border-gray-700/50">
        <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/20 to-royal-purple/20"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="w-20"></div>
            <motion.h1 
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cosmic-gold to-warm-amber bg-clip-text text-transparent"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
sw타로
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex gap-2"
            >
              <Button 
                onClick={() => setLocation('/gallery')}
                variant="outline"
                size="sm"
                className="border-purple-400 text-purple-300 hover:bg-purple-400/20"
              >
                카드 갤러리
              </Button>
              <Button 
                onClick={() => setLocation('/analytics')}
                variant="outline"
                size="sm"
                className="border-green-400 text-green-300 hover:bg-green-400/20"
              >
                통계
              </Button>
              <Button 
                onClick={() => setLocation('/reading-history')}
                variant="outline"
                size="sm"
                className="border-indigo-400 text-indigo-300 hover:bg-indigo-400/20"
              >
                리딩 기록
              </Button>
            </motion.div>
          </div>
          <motion.p 
            className="text-gray-300 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            당신의 영혼을 위한 타로 리딩
          </motion.p>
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
                onSkip={skipQuestion}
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
                overallReading={overallReading}
                onNewReading={resetReading}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-700/50 text-center text-gray-400">
        <div className="container mx-auto px-4">
          <p className="mb-2">sw tarot</p>
          <p className="text-sm">© since2025 sw타로. 모든 해석은 전통적인 타로 의미를 바탕으로 합니다.</p>
        </div>
      </footer>
    </div>
  );
}
