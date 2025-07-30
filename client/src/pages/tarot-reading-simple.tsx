import { useState } from 'react';
import QuestionInput from "@/components/question-input";
import CardSelection from "@/components/card-selection";
import ReadingResults from "@/components/reading-results";
import { generateOverallReading } from "@/lib/tarot-interpretation";
import { TAROT_CARDS } from "@/lib/tarot-cards";
import { SelectedCard, TarotCard } from "@shared/schema";

type AppStep = 'welcome' | 'question' | 'selection' | 'results';

export default function TarotReading() {
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCard[]>([]);
  const [question, setQuestion] = useState<string>('');
  const [situation, setSituation] = useState<string>('');
  const [overallReading, setOverallReading] = useState<string>('');

  const startReading = () => {
    setCurrentStep('question');
  };

  const handleQuestionSubmit = (inputQuestion: string, inputSituation: string) => {
    setQuestion(inputQuestion);
    setSituation(inputSituation);
    
    // 카드 섞기
    const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5);
    setShuffledDeck(shuffled.slice(0, 12));
    setCurrentStep('selection');
  };

  const selectCard = (card: TarotCard, index: number) => {
    if (selectedCards.length < 4) {
      const selectedCard: SelectedCard = {
        card,
        position: ['past', 'present', 'future', 'conclusion'][selectedCards.length] as any,
        isReversed: false
      };
      setSelectedCards([...selectedCards, selectedCard]);
    }
  };

  const revealCards = async () => {
    if (selectedCards.length === 4) {
      const reading = generateOverallReading(selectedCards);
      setOverallReading(reading);
      setCurrentStep('results');
    }
  };

  const resetReading = () => {
    setCurrentStep('welcome');
    setSelectedCards([]);
    setShuffledDeck([]);
    setQuestion('');
    setSituation('');
    setOverallReading('');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#f3f4f6', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          textAlign: 'center', 
          marginBottom: '2rem',
          color: '#b45309'
        }}>
          ipunitaro.com 타로앱
        </h1>

        {currentStep === 'welcome' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'white', 
              padding: '40px', 
              borderRadius: '8px', 
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ 
                fontSize: '1.8rem', 
                fontWeight: 'bold', 
                marginBottom: '20px',
                color: '#b45309'
              }}>
                이푸니타로에 오신 것을 환영합니다!
              </h2>
              <p style={{ 
                color: '#666', 
                marginBottom: '30px',
                fontSize: '1rem'
              }}>
                신비로운 타로 카드의 세계로 여행을 떠나보세요
              </p>
              <button 
                onClick={startReading}
                style={{
                  background: '#d97706',
                  color: 'white',
                  padding: '12px 32px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                타로 리딩 시작하기
              </button>
            </div>
          </div>
        )}

        {currentStep === 'question' && (
          <QuestionInput onSubmit={handleQuestionSubmit} />
        )}

        {currentStep === 'selection' && shuffledDeck.length > 0 && (
          <CardSelection
            cards={shuffledDeck}
            selectedCards={selectedCards}
            onCardSelect={selectCard}
            onRevealCards={revealCards}
            isRevealing={false}
            question={question}
            situation={situation}
          />
        )}

        {currentStep === 'results' && selectedCards.length === 4 && (
          <ReadingResults
            selectedCards={selectedCards}
            overallReading={overallReading}
            onReset={resetReading}
            question={question}
            situation={situation}
          />
        )}
      </div>
    </div>
  );
}