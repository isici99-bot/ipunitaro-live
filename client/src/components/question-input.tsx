import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Briefcase, Home, DollarSign, BookOpen, Zap } from "lucide-react";

interface QuestionInputProps {
  onSubmitQuestion: (question: string, category: string) => void;
  onSkip: () => void;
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

export default function QuestionInput({ onSubmitQuestion, onSkip, onCategorySelect }: QuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const handleSubmit = () => {
    if (question.trim()) {
      onSubmitQuestion(question.trim(), selectedCategory || 'general');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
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

        <div className="flex gap-4 mb-12">
          <motion.div 
            className="flex-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={() => onSubmitQuestion(question, '')}
              className="ghibli-button ghibli-text text-white font-bold py-4 px-8 rounded-full w-full text-lg border-0 relative overflow-hidden group"
              disabled={!question.trim()}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                🌸 질문으로 여행 시작하기 🌸
              </span>
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={onSkip}
              variant="outline"
              className="ghibli-text border-2 border-amber-300 text-amber-600 hover:bg-amber-50 hover:shadow-md bg-white/80 backdrop-blur-sm py-4 px-6 rounded-full font-medium"
            >
              건너뛰기
            </Button>
          </motion.div>
        </div>

        <div className="mb-12">
          <h3 className="ghibli-title text-2xl font-bold text-amber-700 mb-8 text-center">
            또는 마음이 끌리는 이야기를 선택해보세요 ✨
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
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
                  onClick={() => onCategorySelect(category.id)}
                  variant="outline"
                  className="ghibli-card w-full h-auto p-6 bg-white/90 border-2 border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300 hover:shadow-lg transition-all duration-300 backdrop-blur-sm rounded-2xl"
                >
                  <div className="text-center">
                    <category.icon className="w-8 h-8 mx-auto mb-3 gentle-bounce" style={{ animationDelay: `${index * 0.2}s` }} />
                    <div className="ghibli-text font-bold text-base">{category.name}</div>
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <motion.div
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={onSkip}
              className="ghibli-button ghibli-text text-white font-bold py-4 px-10 rounded-full border-0 text-lg relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                🔮 상황별 이야기로 바로 시작하기 🔮
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-300 to-indigo-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}