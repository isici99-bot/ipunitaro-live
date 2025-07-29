import { useReducer, useEffect } from "react";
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

interface AppState {
  currentStep: AppStep;
  selectedCards: SelectedCard[];
  shuffledDeck: TarotCard[];
  aiInterpretation: string;
  question: string;
  situation: string;
}

type AppAction = 
  | { type: 'SET_STEP'; step: AppStep }
  | { type: 'SET_CARDS'; cards: SelectedCard[] }
  | { type: 'SET_DECK'; deck: TarotCard[] }
  | { type: 'SET_AI_INTERPRETATION'; interpretation: string }
  | { type: 'SET_QUESTION'; question: string }
  | { type: 'SET_SITUATION'; situation: string }
  | { type: 'ADD_CARD'; card: SelectedCard }
  | { type: 'RESET' };

const initialState: AppState = {
  currentStep: 'welcome',
  selectedCards: [],
  shuffledDeck: [],
  aiInterpretation: '',
  question: '',
  situation: ''
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.step };
    case 'SET_CARDS':
      return { ...state, selectedCards: action.cards };
    case 'SET_DECK':
      return { ...state, shuffledDeck: action.deck };
    case 'SET_AI_INTERPRETATION':
      return { ...state, aiInterpretation: action.interpretation };
    case 'SET_QUESTION':
      return { ...state, question: action.question };
    case 'SET_SITUATION':
      return { ...state, situation: action.situation };
    case 'ADD_CARD':
      return { ...state, selectedCards: [...state.selectedCards, action.card] };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export default function TarotReading() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const subscription = useSubscription();
  const language = useLanguage();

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
    dispatch({ type: 'SET_STEP', step: 'question' });
  };

  const handleQuestionSubmit = (inputQuestion: string, inputSituation: string) => {
    dispatch({ type: 'SET_QUESTION', question: inputQuestion });
    dispatch({ type: 'SET_SITUATION', situation: inputSituation });
    
    if (!TAROT_CARDS || TAROT_CARDS.length === 0) {
      toast({
        title: t('error'),
        description: "카드 데이터 오류",
        variant: "destructive",
      });
      return;
    }
    
    const shuffled = shuffleCards(TAROT_CARDS);
    dispatch({ type: 'SET_DECK', deck: shuffled.slice(0, 12) });
    dispatch({ type: 'SET_STEP', step: 'selection' });
  };

  const selectCard = (card: TarotCard) => {
    if (state.selectedCards.length >= 4) return;

    const newSelectedCard: SelectedCard = {
      ...card,
      position: generateRandomPosition(),
      positionIndex: state.selectedCards.length
    };

    dispatch({ type: 'ADD_CARD', card: newSelectedCard });
  };

  const revealCards = () => {
    if (state.selectedCards.length !== 4) {
      toast({
        title: t('error'),
        description: "4장의 카드를 선택해주세요",
        variant: "destructive",
      });
      return;
    }

    useReading();
    dispatch({ type: 'SET_STEP', step: 'results' });
  };

  const resetReading = () => {
    dispatch({ type: 'RESET' });
  };

  const overallReading = generateOverallReading(state.selectedCards);

  const aiInterpretationMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/tarot/ai-interpretation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selectedCards: state.selectedCards,
          question: state.question,
          situation: state.situation,
          language: language.language
        }),
      });
      
      if (!response.ok) {
        throw new Error('AI interpretation failed');
      }
      
      const data = await response.json();
      return data.interpretation;
    },
    onSuccess: (interpretation) => {
      dispatch({ type: 'SET_AI_INTERPRETATION', interpretation });
    },
    onError: (error) => {
      console.error('AI interpretation error:', error);
    },
  });

  useEffect(() => {
    if (state.currentStep === 'results' && state.selectedCards.length === 4 && !state.aiInterpretation) {
      aiInterpretationMutation.mutate();
    }
  }, [state.currentStep, state.selectedCards.length, state.aiInterpretation]);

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
          {state.currentStep === 'welcome' && (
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

          {state.currentStep === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <QuestionInput
                onSubmit={handleQuestionSubmit}
              />
            </motion.div>
          )}

          {state.currentStep === 'selection' && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <CardSelection
                shuffledDeck={state.shuffledDeck}
                selectedCards={state.selectedCards}
                onSelectCard={selectCard}
                onRevealCards={revealCards}
              />
            </motion.div>
          )}

          {state.currentStep === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <ReadingResults
                selectedCards={state.selectedCards}
                overallReading={state.aiInterpretation || overallReading}
                onNewReading={resetReading}
                isLoadingAI={aiInterpretationMutation.isPending}
                question={state.question}
                situation={state.situation}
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