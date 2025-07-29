import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export default function TarotReading() {
  const [currentStep, setCurrentStep] = useState('welcome');

  const handleStartReading = () => {
    setCurrentStep('question');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-800 mb-4">
            ✨ ipunitaro.com ✨
          </h1>
          <p className="text-lg text-amber-700 mb-8">
            이푸니타로 - 신비로운 고양이 타로의 세계
          </p>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-xl">
            <h2 className="text-2xl font-bold text-amber-800 mb-6">
              신비로운 타로 여행을 시작해보세요
            </h2>
            <p className="text-amber-700 mb-8">
              4장의 카드로 과거, 현재, 미래, 결론을 알아보는<br />
              마법같은 시간이 기다리고 있어요
            </p>
            
            <Button 
              onClick={handleStartReading}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              🔮 마법의 여행 시작하기
            </Button>

            {currentStep === 'question' && (
              <div className="mt-8 p-6 bg-white rounded-lg">
                <h3 className="text-xl font-bold text-amber-800 mb-4">질문을 입력해주세요</h3>
                <textarea 
                  placeholder="무엇이 궁금하신가요?"
                  className="w-full p-3 border border-amber-200 rounded-lg"
                  rows={3}
                />
                <Button className="mt-4 bg-amber-600 hover:bg-amber-700 text-white">
                  다음 단계로
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}