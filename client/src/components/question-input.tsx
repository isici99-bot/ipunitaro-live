import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, Briefcase, DollarSign, Users, BookOpen, Zap } from 'lucide-react';

interface QuestionInputProps {
  onSubmitQuestion: (question: string, category: string) => void;
  onSkip: () => void;
}

const questionCategories = [
  { id: 'love', name: '연애/관계', icon: Heart },
  { id: 'career', name: '직장/진로', icon: Briefcase },
  { id: 'money', name: '금전/재물', icon: DollarSign },
  { id: 'relationship', name: '인간관계', icon: Users },
  { id: 'growth', name: '성장/학습', icon: BookOpen },
  { id: 'general', name: '일반운세', icon: Zap }
];

export default function QuestionInput({ onSubmitQuestion, onSkip }: QuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSubmit = () => {
    if (question.trim()) {
      onSubmitQuestion(question.trim(), selectedCategory || 'general');
    }
  };

  return (
    <motion.div 
      className="space-y-6 max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          질문을 입력해주세요
        </h2>
        <p className="text-purple-200 text-lg mb-6">
          마음속 깊은 곳의 질문이나 고민을 들려주세요. 더 정확한 타로 해석을 받으실 수 있습니다.
        </p>
      </div>

      {/* Question Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="예: 새로운 직장으로 이직하는 것이 좋을까요?"
          className="w-full p-4 rounded-xl bg-white/5 border border-purple-400/30 text-white placeholder-purple-200/70 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none h-32"
          maxLength={200}
        />
        <div className="text-right text-purple-200 text-sm mt-2">
          {question.length}/200
        </div>
      </motion.div>

      {/* Question Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Button
          onClick={handleSubmit}
          disabled={!question.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 text-xl font-bold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          size="lg"
        >
          질문과 함께 리딩 시작
        </Button>
      </motion.div>

      {/* Spacer */}
      <div className="py-4"></div>

      {/* Category Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <h3 className="text-white font-semibold mb-4 text-lg text-center">
          카테고리 선택 (선택사항)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {questionCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-purple-600/30 border-purple-400 text-white'
                  : 'bg-white/5 border-purple-500/30 text-purple-200 hover:border-purple-400/60'
              }`}
            >
              <div className="text-center">
                <cat.icon className="mx-auto mb-2 h-5 w-5" />
                <span className="text-sm font-medium">{cat.name}</span>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Situation-based Reading Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Button
          onClick={onSkip}
          variant="outline"
          className="w-full border-purple-400/50 text-purple-200 hover:bg-purple-600/20 py-4 text-xl font-bold rounded-2xl"
          size="lg"
        >
          상황별 리딩 시작
        </Button>
      </motion.div>
    </motion.div>
  );
}