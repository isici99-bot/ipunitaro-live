import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, ArrowRight, Heart, Briefcase, DollarSign, Users, BookOpen, Zap } from 'lucide-react';

interface QuestionInputProps {
  onSubmitQuestion: (question: string, category: string) => void;
  onSkip: () => void;
}

const questionCategories = [
  { id: 'love', name: '연애/관계', icon: Heart, placeholder: '좋아하는 사람과의 관계는 어떻게 발전할까요?' },
  { id: 'career', name: '직장/진로', icon: Briefcase, placeholder: '현재 직장에서의 미래는 어떨까요?' },
  { id: 'money', name: '금전/재물', icon: DollarSign, placeholder: '투자나 사업에 대한 조언을 구합니다.' },
  { id: 'relationship', name: '인간관계', icon: Users, placeholder: '가족/친구와의 갈등을 어떻게 해결할까요?' },
  { id: 'growth', name: '성장/학습', icon: BookOpen, placeholder: '새로운 도전을 시작해도 될까요?' },
  { id: 'general', name: '일반운세', icon: Zap, placeholder: '앞으로 3개월간의 운세가 궁금합니다.' }
];

export default function QuestionInput({ onSubmitQuestion, onSkip }: QuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSubmit = () => {
    if (question.trim()) {
      onSubmitQuestion(question.trim(), selectedCategory || 'general');
    }
  };

  const handleCategorySelect = (category: any) => {
    setSelectedCategory(category.id);
    setQuestion(category.placeholder);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <Card className="bg-gradient-to-br from-purple-900/80 to-indigo-900/80 border-purple-400/30 backdrop-blur-md">
        <CardHeader className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4"
          >
            <MessageCircle className="w-8 h-8 text-white" />
          </motion.div>
          <CardTitle className="text-3xl font-bold text-white mb-2">
            질문을 입력해주세요
          </CardTitle>
          <CardDescription className="text-purple-200 text-lg">
            구체적인 질문일수록 더 정확한 타로 해석을 받을 수 있습니다
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Category Selection */}
          <div>
            <h3 className="text-white font-medium mb-3">카테고리 선택 (선택사항)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {questionCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <motion.button
                    key={category.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCategorySelect(category)}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-purple-600/50 border-purple-400 text-white'
                        : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50'
                    }`}
                  >
                    <Icon className="w-5 h-5 mx-auto mb-1" />
                    <div className="text-sm font-medium">{category.name}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Question Input */}
          <div>
            <label className="block text-white font-medium mb-2">
              당신의 질문
            </label>
            <Textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="예: 현재 연애 상대방과의 관계가 어떻게 발전할지 궁금합니다..."
              className="min-h-[120px] bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-purple-400"
              maxLength={300}
            />
            <div className="text-right text-sm text-gray-400 mt-1">
              {question.length}/300
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              onClick={onSkip}
              variant="outline"
              size="lg"
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              질문 없이 진행
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!question.trim()}
              size="lg"
              className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white disabled:opacity-50"
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              질문과 함께 리딩 시작
            </Button>
          </div>

          {/* Pricing Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30 rounded-lg p-4"
          >
            <h4 className="text-yellow-300 font-medium mb-2">💰 질문 기반 리딩 요금</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-yellow-100">
              <div>• 질문 1회: ₩900</div>
              <div>• 질문 3회: ₩2,500</div>
              <div>• 질문 5회: ₩3,900</div>
              <div>• 질문 7회: ₩5,000</div>
              <div>• 질문 10회: ₩7,000</div>
              <div>• 질문 15회: ₩9,900</div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}