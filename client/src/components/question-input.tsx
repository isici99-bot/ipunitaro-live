import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Briefcase, Home, DollarSign, BookOpen, Zap } from "lucide-react";

interface QuestionInputProps {
  onSubmitQuestion: (question: string, category: string) => void;
  onCategorySelect: (category: string) => void;
}

const questionCategories = [
  { id: 'love', name: '연애', icon: Heart },
  { id: 'career', name: '직장/진로', icon: Briefcase },
  { id: 'family', name: '가족/인간관계', icon: Home },
  { id: 'money', name: '금전/재물', icon: DollarSign },
  { id: 'study', name: '학업/성장', icon: BookOpen },
  { id: 'general', name: '일반운세', icon: Zap }
];

export default function QuestionInput({ onSubmitQuestion, onCategorySelect }: QuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [debugLog, setDebugLog] = useState<string[]>([]);

  const handleSubmit = () => {
    if (question.trim()) {
      onSubmitQuestion(question.trim(), selectedCategory || 'general');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 relative z-10 min-h-screen overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <h2 className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 mb-6 leading-relaxed glow-pulse">
          마음 속 깊은 이야기를 들려주세요 💫
        </h2>
        <div className="ghibli-card inline-block px-8 py-4 rounded-full border-2 border-amber-200 bg-white/90 backdrop-blur-sm mb-8">
          <p className="ghibli-text text-amber-600 text-lg">
            따뜻한 마음으로 귀 기울여 더 정확한 답변을 전해드릴게요
          </p>
        </div>

        <div className="ghibli-card bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-amber-200 shadow-xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-4 right-4 text-amber-300 text-xl gentle-bounce">✨</div>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="예: 새로운 사랑을 만날 수 있을까요? 🌸 / 이직을 해야 할 시기인가요? 🍃"
            className="ghibli-text w-full h-32 bg-transparent border-2 border-amber-200 rounded-xl px-6 py-4 text-amber-800 placeholder-amber-500/70 resize-none focus:outline-none focus:border-amber-400 transition-all duration-300 text-lg leading-relaxed"
          />
        </div>

        <div className="flex justify-center mb-12">
          <motion.div 
            className="w-full max-w-md"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={(e) => {
                e.preventDefault();
                if (question.trim()) {
                  console.log(`Question submitted: ${question}`);
                  onSubmitQuestion(question.trim(), '');
                }
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                if (question.trim()) {
                  console.log(`Question touched: ${question}`);
                  onSubmitQuestion(question.trim(), '');
                }
              }}
              className="ghibli-button ghibli-text text-white font-bold py-4 px-8 rounded-full w-full text-lg border-0 relative overflow-hidden group touch-manipulation active:scale-95"
              disabled={!question.trim()}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                🌸 질문으로 여행 시작하기 🌸
              </span>
            </Button>
          </motion.div>
        </div>

        <div className="mb-8">
          <div className="text-center mb-4">
            <div className="ghibli-title text-lg font-bold text-amber-700 mb-1">
              또는
            </div>
            <div className="ghibli-title text-base font-bold text-amber-700">
              마음이 끌리는 이야기를 선택해보세요 ✨
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto px-2">
            {questionCategories.map((category, index) => (
              <motion.div
                key={category.id}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="float-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    const logMsg = `Category clicked: ${category.name} (${category.id})`;
                    console.log(logMsg);
                    setDebugLog(prev => [...prev.slice(-4), logMsg]);
                    onCategorySelect(category.id);
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    const logMsg = `Category touched: ${category.name} (${category.id})`;
                    console.log(logMsg);
                    setDebugLog(prev => [...prev.slice(-4), logMsg]);
                    onCategorySelect(category.id);
                  }}
                  variant="outline"
                  className="ghibli-card w-full h-auto p-4 bg-white/90 border-2 border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300 hover:shadow-lg transition-all duration-300 backdrop-blur-sm rounded-xl touch-manipulation active:scale-95"
                >
                  <div className="text-center">
                    <category.icon className="w-6 h-6 mx-auto mb-2 gentle-bounce" style={{ animationDelay: `${index * 0.2}s` }} />
                    <div className="ghibli-text font-bold text-sm">{category.name}</div>
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Debug Log Display */}
        {debugLog.length > 0 && (
          <div className="mt-8 p-4 bg-red-100 border border-red-300 rounded-lg">
            <h4 className="font-bold text-red-800 mb-2">디버깅 정보:</h4>
            {debugLog.map((log, index) => (
              <div key={index} className="text-sm text-red-700 mb-1">
                {index + 1}. {log}
              </div>
            ))}
          </div>
        )}

      </motion.div>
    </div>
  );
}