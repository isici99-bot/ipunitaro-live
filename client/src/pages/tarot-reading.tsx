import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import WelcomeSection from "@/components/welcome-section";
import QuestionInput from "@/components/question-input";
import CardSelection from "@/components/card-selection";
import ReadingResults from "@/components/reading-results";
import HybridSubscriptionModal from "@/components/hybrid-subscription-modal";
import { LanguageSelector } from "@/components/language-selector";
import { localeHome } from "@/lib/locale";
import { TarotCard, SelectedCard } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";
import { useToast } from "@/hooks/use-toast";
import { useSubscription, accountCanRead, accountCanReadDeep } from "@/hooks/useSubscription";
import { useLanguage } from "@/hooks/useLanguage";
import { READING_UI_COPY } from "@/lib/reading-ui-copy";
import { getEnabledProduct, FOUR_CARD_READING, DEEP_READING, type ProductCode } from "@shared/products";

type AppStep = 'welcome' | 'question' | 'selection' | 'results';

const APP_NAME: Record<string, string> = {
  ko: "이푸니타로",
  en: "Ipunitaro",
  ja: "イプニタロ",
  zh: "伊普尼塔罗",
};

export default function TarotReading() {
  const [currentStep, setCurrentStep] = React.useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = React.useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = React.useState<TarotCard[]>([]);
  const [aiInterpretation, setAiInterpretation] = React.useState<string>('');
  const [question, setQuestion] = React.useState<string>('');
  const [situation, setSituation] = React.useState<string>('');
  const [productCode, setProductCode] = React.useState<ProductCode>('SINGLE_1');
  const [, setLocation] = useLocation();
  const currentProduct = getEnabledProduct(productCode) ?? FOUR_CARD_READING;
  const isDeep = currentProduct.code === DEEP_READING.code;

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
        setProductCode(pending.productCode === 'DEEP_1' ? 'DEEP_1' : 'SINGLE_1');
        setSelectedCards(pending.cards);
        setQuestion(pending.question);
        setSituation(pending.situation);
        setShuffledDeck(pending.cards);
        setCurrentStep("selection");
      } else {
        const saved = JSON.parse(sessionStorage.getItem("completed-reading") || "null");
        if (saved) {
          setProductCode(saved.productCode === 'DEEP_1' ? 'DEEP_1' : 'SINGLE_1');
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

  const startReading = async (code: ProductCode = 'SINGLE_1') => {
    if (starting.current) return;
    starting.current = true;
    const account = await refreshAccount();
    starting.current = false;
    if (!account) {
      toast({ title: t('error'), description: READING_UI_COPY[language].accountUnavailable, variant: "destructive" });
      return;
    }
    const canRead = code === 'DEEP_1' ? accountCanReadDeep(account) : accountCanRead(account);
    if (!canRead) {
      setProductCode(code);
      setShowUpgradeModal(true);
      return;
    }
    setProductCode(code);
    setCurrentStep('question');
  };

  // /?startReading=1 (4장) 또는 /?startReading=1&product=DEEP_1 (7장 심층)
  const startRequestHandled = React.useRef(false);
  React.useEffect(() => {
    if (startRequestHandled.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('startReading') !== '1') return;
    if (!accountReady) return;
    startRequestHandled.current = true;
    const requested: ProductCode = params.get('product') === 'DEEP_1' ? 'DEEP_1' : 'SINGLE_1';
    window.history.replaceState({}, '', window.location.pathname);
    void startReading(requested);
  }, [verifiedAccount, accountReady]);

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
    if (selectedCards.length >= currentProduct.cardCount) return; // 4장 또는 7장 고정
    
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
          language: language,
          productCode,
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
    sessionStorage.setItem("pending-reading", JSON.stringify({ requestId: requestId.current, cards: selectedCards, question, situation, productCode }));
    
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
      sessionStorage.setItem("completed-reading", JSON.stringify({ cards: selectedCards, question, situation, interpretation: aiResult.interpretation, productCode: aiResult.productCode || productCode }));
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
    sessionStorage.removeItem("pending-reading");
    requestId.current = crypto.randomUUID();
    setProductCode('SINGLE_1');
    setCurrentStep('welcome');
    setSelectedCards([]);
    setShuffledDeck([]);
    setAiInterpretation('');
  };

  const overallReading = !isDeep && selectedCards.length === 4 ? generateOverallReading(selectedCards) : '';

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
      
      {/* 상단 바: 로고 1회 + 간결한 언어 선택 드롭다운 */}
      <header className="relative z-30">
        <div className="container mx-auto flex items-center justify-between gap-3 px-4 pt-4 pb-1">
          <Link
            href={localeHome(language)}
            className="inline-flex items-center gap-2 rounded-full pr-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
            data-testid="link-home-logo"
          >
            <img src="/ipuni-new-192.png" alt="" className="h-9 w-9 rounded-full object-cover shadow-sm" />
            <span className="ghibli-title text-lg md:text-xl font-bold text-amber-800">
              {APP_NAME[language] ?? "Ipunitaro"}
            </span>
          </Link>
          <LanguageSelector />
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
              <WelcomeSection onStartReading={() => startReading('SINGLE_1')} onStartDeep={() => startReading('DEEP_1')} />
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
                maxCards={currentProduct.cardCount}
                productCode={currentProduct.code}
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
                productCode={productCode}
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