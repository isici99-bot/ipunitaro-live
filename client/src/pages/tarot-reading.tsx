import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function TarotReading() {
  const [currentStep, setCurrentStep] = React.useState('welcome');

  const handleStartReading = () => {
    setCurrentStep('question');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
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
        {currentStep === 'welcome' && (
          <div className="text-center space-y-8">
            <div className="ghibli-card p-8 max-w-2xl mx-auto">
              <h2 className="ghibli-title text-2xl mb-6 text-amber-800">
                신비로운 타로 여행을 시작해보세요
              </h2>
              <p className="ghibli-text text-amber-700 mb-8">
                4장의 카드로 과거, 현재, 미래, 결론을 알아보는<br />
                마법같은 시간이 기다리고 있어요
              </p>
              <Button 
                onClick={handleStartReading}
                className="ghibli-button text-lg px-8 py-4"
              >
                🔮 마법의 여행 시작하기
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'question' && (
          <div className="text-center space-y-8">
            <div className="ghibli-card p-8 max-w-2xl mx-auto">
              <h2 className="ghibli-title text-2xl mb-6 text-amber-800">
                무엇이 궁금하신가요?
              </h2>
              <p className="ghibli-text text-amber-700 mb-8">
                타로 카드를 통해 답을 찾아보세요
              </p>
              <Button 
                onClick={() => setCurrentStep('welcome')}
                className="ghibli-button text-lg px-8 py-4"
              >
                돌아가기
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}