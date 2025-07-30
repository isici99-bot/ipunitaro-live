import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import WelcomeSection from "@/components/welcome-section";
import QuestionInput from "@/components/question-input";
import CardSelection from "@/components/card-selection";
import ReadingResults from "@/components/reading-results";

import { TarotCard, SelectedCard } from "@shared/schema";
import { TAROT_CARDS, shuffleCards, generateRandomPosition, generateOverallReading } from "@/lib/tarot-cards";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/hooks/useSubscription";
import { useLanguage } from "@/hooks/useLanguage";

type AppStep = 'welcome' | 'question' | 'selection' | 'results';

export default function TarotReading() {
  console.log('📱 TarotReading 컴포넌트 렌더링 시작');
  
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome');
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCard[]>([]);
  const [aiInterpretation, setAiInterpretation] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [situation, setSituation] = useState<string>('');
  const [, setLocation] = useLocation();

  const { toast } = useToast();
  const { useReading } = useSubscription();
  const { t, language } = useLanguage();
  
  console.log('📱 현재 단계:', currentStep);

  const startReading = () => {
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
      const subscriptionStatus = true; // 모든 사용자 프리미엄
      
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

  // 테스트용 간단한 렌더링
  if (currentStep === 'welcome') {
    console.log('📱 Welcome 단계 렌더링');
  }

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
        
        <div style={{ 
          background: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <p style={{ fontSize: '1.2rem', margin: '0 0 10px 0' }}>현재 단계: {currentStep}</p>
          <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>TarotReading 컴포넌트가 정상 작동 중입니다</p>
        </div>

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

        {/* 기존 코드들... */}
        {currentStep === 'question' && (
          <div style={{ background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#b45309' }}>질문 입력</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>궁금한 것을 물어보세요</p>
            <button 
              onClick={() => setCurrentStep('selection')}
              style={{
                background: '#2563eb',
                color: 'white',
                padding: '10px 24px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              다음 단계로
            </button>
          </div>
        )}

        {currentStep === 'selection' && (
          <div style={{ background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#b45309' }}>카드 선택</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>카드를 선택해주세요</p>
            <button 
              onClick={() => setCurrentStep('results')}
              style={{
                background: '#16a34a',
                color: 'white',
                padding: '10px 24px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              결과 보기
            </button>
          </div>
        )}

        {currentStep === 'results' && (
          <div style={{ background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#b45309' }}>타로 결과</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>여기에 타로 결과가 표시됩니다</p>
            <button 
              onClick={() => setCurrentStep('welcome')}
              style={{
                background: '#9333ea',
                color: 'white',
                padding: '10px 24px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              처음으로
            </button>
          </div>
        )}
      </div>
    </div>
  );
}