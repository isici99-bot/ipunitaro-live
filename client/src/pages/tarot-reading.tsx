import React, { useEffect, useReducer } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TarotCard, SelectedCard } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";

// 매우 단순한 상태 타입
type Step = 'welcome' | 'question' | 'selection' | 'results';

// 상태 구조체
interface State {
  step: Step;
  cards: SelectedCard[];
  deck: TarotCard[];
  question: string;
  situation: string;
}

// 액션 타입
type Action = 
  | { type: 'GO_TO_STEP'; step: Step }
  | { type: 'SET_QUESTION'; question: string }
  | { type: 'SET_SITUATION'; situation: string }
  | { type: 'SET_DECK'; deck: TarotCard[] }
  | { type: 'ADD_CARD'; card: SelectedCard }
  | { type: 'RESET' };

// 초기 상태
const initialState: State = {
  step: 'welcome',
  cards: [],
  deck: [],
  question: '',
  situation: ''
};

// 리듀서 함수
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'GO_TO_STEP':
      return { ...state, step: action.step };
    case 'SET_QUESTION':
      return { ...state, question: action.question };
    case 'SET_SITUATION':
      return { ...state, situation: action.situation };
    case 'SET_DECK':
      return { ...state, deck: action.deck };
    case 'ADD_CARD':
      return { ...state, cards: [...state.cards, action.card] };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export default function TarotReading() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const startReading = () => {
    dispatch({ type: 'GO_TO_STEP', step: 'question' });
  };

  const handleQuestionSubmit = (inputQuestion: string, inputSituation: string) => {
    dispatch({ type: 'SET_QUESTION', question: inputQuestion });
    dispatch({ type: 'SET_SITUATION', situation: inputSituation });
    
    const shuffled = shuffleCards(TAROT_CARDS);
    dispatch({ type: 'SET_DECK', deck: shuffled.slice(0, 12) });
    dispatch({ type: 'GO_TO_STEP', step: 'selection' });
  };

  const selectCard = (card: TarotCard) => {
    if (state.cards.length >= 4) return;

    const newCard: SelectedCard = {
      ...card,
      position: generateRandomPosition(),
      positionIndex: state.cards.length
    };

    dispatch({ type: 'ADD_CARD', card: newCard });
  };

  const revealCards = () => {
    if (state.cards.length !== 4) {
      alert("4장의 카드를 선택해주세요");
      return;
    }
    dispatch({ type: 'GO_TO_STEP', step: 'results' });
  };

  const resetReading = () => {
    dispatch({ type: 'RESET' });
  };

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
          {state.step === 'welcome' && (
            <WelcomeView key="welcome" onStart={startReading} />
          )}

          {state.step === 'question' && (
            <QuestionView key="question" onSubmit={handleQuestionSubmit} />
          )}

          {state.step === 'selection' && (
            <SelectionView 
              key="selection" 
              deck={state.deck}
              cards={state.cards}
              onSelect={selectCard}
              onReveal={revealCards}
            />
          )}

          {state.step === 'results' && (
            <ResultsView 
              key="results"
              cards={state.cards}
              question={state.question}
              situation={state.situation}
              onReset={resetReading}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// 각 뷰 컴포넌트들
function WelcomeView({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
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
          onClick={onStart}
          className="ghibli-button text-lg px-8 py-4"
        >
          🔮 마법의 여행 시작하기
        </Button>
      </div>
    </motion.div>
  );
}

function QuestionView({ onSubmit }: { onSubmit: (q: string, s: string) => void }) {
  const [question, setQuestion] = React.useState('');
  const [situation, setSituation] = React.useState('');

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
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
              onClick={() => onSubmit(question, situation)}
              disabled={!situation}
              className="ghibli-button px-8 py-3"
            >
              카드 선택하기 ✨
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SelectionView({ 
  deck, 
  cards, 
  onSelect, 
  onReveal 
}: {
  deck: TarotCard[];
  cards: SelectedCard[];
  onSelect: (card: TarotCard) => void;
  onReveal: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="ghibli-title text-2xl mb-4 text-amber-800">
          직감으로 4장의 카드를 선택하세요
        </h2>
        <p className="ghibli-text text-amber-600">
          선택한 카드: {cards.length}/4
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
        {deck.map((card, index) => (
          <motion.div
            key={index}
            className={`aspect-[2/3] cursor-pointer ${
              cards.some(sc => sc.id === card.id) ? 'opacity-50' : ''
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(card)}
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

      {cards.length === 4 && (
        <div className="text-center">
          <Button 
            onClick={onReveal}
            className="ghibli-button px-8 py-3 text-lg"
          >
            카드 제출하기 ✨
          </Button>
        </div>
      )}
    </motion.div>
  );
}

function ResultsView({
  cards,
  question,
  situation,
  onReset
}: {
  cards: SelectedCard[];
  question: string;
  situation: string;
  onReset: () => void;
}) {
  const positions = ['과거', '현재', '미래', '결론'];
  const overallReading = generateOverallReading(cards);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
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
        {cards.map((card, index) => (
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
          onClick={onReset}
          className="ghibli-button px-8 py-3"
        >
          새로운 리딩 시작하기 🔮
        </Button>
      </div>
    </motion.div>
  );
}