import * as React from "react";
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
import { useSubscription, accountCanRead } from "@/hooks/useSubscription";
import { useLanguage } from "@/hooks/useLanguage";
import { READING_UI_COPY } from "@/lib/reading-ui-copy";

type AppStep = 'welcome' | 'question' | 'selection' | 'results';

export default function TarotReading() {
  const [currentStep, setCurrentStep] = React.useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = React.useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = React.useState<TarotCard[]>([]);
  const [aiInterpretation, setAiInterpretation] = React.useState<string>('');
  const [question, setQuestion] = React.useState<string>('');
  const [situation, setSituation] = React.useState<string>('');
  const [, setLocation] = useLocation();

  const { toast } = useToast();
  const { subscription, verifiedAccount, accountReady, canUseService, refreshAccount, showUpgradeModal, setShowUpgradeModal, getCurrentTier } = useSubscription();
  const starting = React.useRef(false);
  const requestId = React.useRef(crypto.randomUUID());
  const inFlight = React.useRef(false);
  React.useEffect(() => {
    try {
      const pending = JSON.parse(sessionStorage.getItem("pending-reading") || "null");
      if (pending) {
        requestId.current = pending.requestId;
        setSelectedCards(pending.cards);
        setQuestion(pending.question);
        setSituation(pending.situation);
        setShuffledDeck(pending.cards);
        setCurrentStep("selection");
      } else {
        const saved = JSON.parse(sessionStorage.getItem("completed-reading") || "null");
        if (saved) {
          setSelectedCards(saved.cards);
          setQuestion(saved.question);
          setSituation(saved.situation);
          setAiInterpretation(saved.interpretation);
          setCurrentStep("results");
        }
      }
    } catch { sessionStorage.removeItem("pending-reading"); }
  }, []);
  const { t, language } = useLanguage();

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('startReading') !== '1' || !canUseService()) return;

    setCurrentStep('question');
    window.history.replaceState({}, '', window.location.pathname);
  }, [verifiedAccount, accountReady]);

  const startReading = async () => {
    if (starting.current) return;
    starting.current = true;
    const account = await refreshAccount();
    starting.current = false;
    if (!account) {
      toast({ title: t('error'), description: READING_UI_COPY[language].accountUnavailable, variant: "destructive" });
      return;
    }
    if (!accountCanRead(account)) {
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
          requestId: requestId.current,
          cards, 
          situation: situation || 'general',
          userQuestion: question,
          isSubscribed: subscriptionStatus,
          language: language
        }),
      });
      if (!response.ok) {
        throw Object.assign(new Error("Failed to generate AI interpretation"), { status: response.status });
      }
      return response.json();
    },
  });

  const revealCards = async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    sessionStorage.setItem("pending-reading", JSON.stringify({ requestId: requestId.current, cards: selectedCards, question, situation }));
    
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
      sessionStorage.setItem("completed-reading", JSON.stringify({ cards: selectedCards, question, situation, interpretation: aiResult.interpretation }));
      sessionStorage.removeItem("pending-reading");
      await refreshAccount();
      window.dispatchEvent(new Event("reading-account-updated"));
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (status === 402) {
        await refreshAccount();
        setShowUpgradeModal(true);
      }
      // AI 해석 생성 실패 시 기본 해석 사용
      toast({
        title: READING_UI_COPY[language].failed,
        description: status === 402 ? READING_UI_COPY[language].ticketRequired :
          status === 429 ? READING_UI_COPY[language].busy : READING_UI_COPY[language].retry,
        variant: "destructive",
      });
      
      // Fallback to basic interpretation
      setCurrentStep('selection');
    } finally {
      inFlight.current = false;
    }
  };

  const resetReading = () => {
    sessionStorage.removeItem("completed-reading");
    requestId.current = crypto.randomUUID();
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