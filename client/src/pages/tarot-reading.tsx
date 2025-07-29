import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TarotCard, SelectedCard } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";

interface TarotReadingState {
  currentStep: 'welcome' | 'question' | 'selection' | 'results';
  selectedCards: SelectedCard[];
  shuffledDeck: TarotCard[];
  question: string;
  situation: string;
}

class TarotReadingComponent {
  private state: TarotReadingState = {
    currentStep: 'welcome',
    selectedCards: [],
    shuffledDeck: [],
    question: '',
    situation: ''
  };

  private updateCallbacks: (() => void)[] = [];

  subscribe(callback: () => void) {
    this.updateCallbacks.push(callback);
    return () => {
      const index = this.updateCallbacks.indexOf(callback);
      if (index > -1) {
        this.updateCallbacks.splice(index, 1);
      }
    };
  }

  private notify() {
    this.updateCallbacks.forEach(callback => callback());
  }

  getState() {
    return { ...this.state };
  }

  setStep(step: TarotReadingState['currentStep']) {
    this.state.currentStep = step;
    this.notify();
  }

  setQuestion(question: string) {
    this.state.question = question;
    this.notify();
  }

  setSituation(situation: string) {
    this.state.situation = situation;
    this.notify();
  }

  shuffleDeck() {
    const shuffled = shuffleCards(TAROT_CARDS);
    this.state.shuffledDeck = shuffled.slice(0, 12);
    this.notify();
  }

  selectCard(card: TarotCard) {
    if (this.state.selectedCards.length >= 4) return;

    const newSelectedCard: SelectedCard = {
      ...card,
      position: generateRandomPosition(),
      positionIndex: this.state.selectedCards.length
    };

    this.state.selectedCards.push(newSelectedCard);
    this.notify();
  }

  reset() {
    this.state = {
      currentStep: 'welcome',
      selectedCards: [],
      shuffledDeck: [],
      question: '',
      situation: ''
    };
    this.notify();
  }
}

// 전역 인스턴스
const tarotInstance = new TarotReadingComponent();

export default function TarotReading() {
  // 간단한 forceUpdate 메커니즘
  const [, forceUpdate] = React.useReducer(x => x + 1, 0);

  React.useEffect(() => {
    const unsubscribe = tarotInstance.subscribe(() => {
      forceUpdate();
    });
    return unsubscribe;
  }, []);

  const state = tarotInstance.getState();

  const startReading = () => {
    tarotInstance.setStep('question');
  };

  const handleQuestionSubmit = (inputQuestion: string, inputSituation: string) => {
    tarotInstance.setQuestion(inputQuestion);
    tarotInstance.setSituation(inputSituation);
    tarotInstance.shuffleDeck();
    tarotInstance.setStep('selection');
  };

  const selectCard = (card: TarotCard) => {
    tarotInstance.selectCard(card);
  };

  const revealCards = () => {
    if (state.selectedCards.length !== 4) {
      alert("4장의 카드를 선택해주세요");
      return;
    }
    tarotInstance.setStep('results');
  };

  const resetReading = () => {
    tarotInstance.reset();
  };

  const overallReading = generateOverallReading(state.selectedCards);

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
              className="text-center space-y-8"
            >
              <div className="ghibli-card p-8 max-w-2xl mx-auto">
                <h2 className="ghibli-title text-2xl mb-6 text-amber-800">
                  신비로운 타로 여행을 시작해보세요
                </h2>
                <p className="ghibli-text text-amber-700 mb-8">
                  4장의 카드로 과거, 현재, 미래, 결론을 알아보는<br />
                  마법같은 시간이 기다리고 있어요
                </p>
                <Button 
                  onClick={startReading}
                  className="ghibli-button text-lg px-8 py-4"
                >
                  🔮 마법의 여행 시작하기
                </Button>
              </div>
            </motion.div>
          )}

          {state.currentStep === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <QuestionInputComponent onSubmit={handleQuestionSubmit} />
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
              <CardSelectionComponent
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
              <ReadingResultsComponent
                selectedCards={state.selectedCards}
                overallReading={overallReading}
                onNewReading={resetReading}
                question={state.question}
                situation={state.situation}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// 간단한 컴포넌트들
function QuestionInputComponent({ onSubmit }: { onSubmit: (q: string, s: string) => void }) {
  const [question, setQuestion] = React.useState('');
  const [situation, setSituation] = React.useState('');

  const handleSubmit = () => {
    onSubmit(question, situation);
  };

  const situations = [
    { id: 'love', name: '연애', icon: '💕' },
    { id: 'career', name: '직장/진로', icon: '💼' },
    { id: 'money', name: '금전/재물', icon: '💰' },
    { id: 'health', name: '건강', icon: '🌿' },
    { id: 'family', name: '가족/인간관계', icon: '👨‍👩‍👧‍👦' },
    { id: 'growth', name: '학업/성장', icon: '📚' },
    { id: 'general', name: '일반운세', icon: '🌟' },
    { id: 'dreams', name: '꿈/영감', icon: '🌙' }
  ];

  return (
    <div className="ghibli-card p-8">
      <h2 className="ghibli-title text-2xl mb-6 text-center text-amber-800">
        무엇이 궁금하신가요?
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="ghibli-text block mb-2 text-amber-700">질문을 입력해주세요 (선택사항)</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="예: 새로운 직장으로 이직해도 될까요?"
            className="w-full p-4 border border-amber-200 rounded-lg ghibli-text resize-none"
            rows={3}
          />
        </div>

        <div>
          <label className="ghibli-text block mb-4 text-amber-700">상황을 선택해주세요</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {situations.map((item) => (
              <button
                key={item.id}
                onClick={() => setSituation(item.id)}
                className={`ghibli-card p-4 text-center transition-all hover:scale-105 ${
                  situation === item.id ? 'ring-2 ring-amber-400 bg-amber-50' : ''
                }`}
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="ghibli-text text-sm text-amber-700">{item.name}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center pt-4">
          <Button 
            onClick={handleSubmit}
            disabled={!situation}
            className="ghibli-button px-8 py-3"
          >
            카드 선택하기 ✨
          </Button>
        </div>
      </div>
    </div>
  );
}

function CardSelectionComponent({ 
  shuffledDeck, 
  selectedCards, 
  onSelectCard, 
  onRevealCards 
}: {
  shuffledDeck: TarotCard[];
  selectedCards: SelectedCard[];
  onSelectCard: (card: TarotCard) => void;
  onRevealCards: () => void;
}) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="ghibli-title text-2xl mb-4 text-amber-800">
          직감으로 4장의 카드를 선택하세요
        </h2>
        <p className="ghibli-text text-amber-600">
          선택한 카드: {selectedCards.length}/4
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
        {shuffledDeck.map((card, index) => (
          <motion.div
            key={index}
            className={`aspect-[2/3] cursor-pointer ${
              selectedCards.some(sc => sc.id === card.id) ? 'opacity-50' : ''
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCard(card)}
          >
            <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-2xl mb-2">🔮</div>
                <div className="text-xs">TAROT</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {selectedCards.length === 4 && (
        <div className="text-center">
          <Button 
            onClick={onRevealCards}
            className="ghibli-button px-8 py-3 text-lg"
          >
            카드 제출하기 ✨
          </Button>
        </div>
      )}
    </div>
  );
}

function ReadingResultsComponent({
  selectedCards,
  overallReading,
  onNewReading,
  question,
  situation
}: {
  selectedCards: SelectedCard[];
  overallReading: string;
  onNewReading: () => void;
  question: string;
  situation: string;
}) {
  const positions = ['과거', '현재', '미래', '결론'];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="ghibli-title text-2xl mb-4 text-amber-800">
          타로 리딩 결과
        </h2>
        {question && (
          <p className="ghibli-text text-amber-600 mb-2">
            질문: {question}
          </p>
        )}
        {situation && (
          <p className="ghibli-text text-amber-600">
            상황: {situation}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {selectedCards.map((card, index) => (
          <div key={index} className="text-center">
            <h3 className="ghibli-text font-semibold mb-3 text-amber-700">
              {positions[index]}
            </h3>
            <div className="aspect-[2/3] mb-3">
              <img 
                src={card.imageUrl} 
                alt={card.nameKo}
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
            <h4 className="ghibli-title text-sm font-semibold text-amber-800">
              {card.nameKo}
            </h4>
            <p className="ghibli-text text-xs text-amber-600 mt-1">
              {card.uprightMeaning}
            </p>
          </div>
        ))}
      </div>

      <div className="ghibli-card p-6">
        <h3 className="ghibli-title text-xl mb-4 text-amber-800">
          종합 해석
        </h3>
        <div className="ghibli-text text-amber-700 whitespace-pre-line">
          {overallReading}
        </div>
      </div>

      <div className="text-center">
        <Button 
          onClick={onNewReading}
          className="ghibli-button px-8 py-3"
        >
          새로운 리딩 시작하기 🔮
        </Button>
      </div>
    </div>
  );
}