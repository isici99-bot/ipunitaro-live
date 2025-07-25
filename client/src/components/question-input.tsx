import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";

interface QuestionInputProps {
  onSubmit: (question: string, situation: string) => void;
}

// 상황 선택 옵션을 다국어로 처리하기 위해 컴포넌트 내부로 이동

export default function QuestionInput({ onSubmit }: QuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [selectedSituation, setSelectedSituation] = useState('');
  const { t } = useLanguage();

  const situations = [
    { id: 'love', label: '연애운', icon: '💕' },
    { id: 'career', label: '직장/진로', icon: '💼' },
    { id: 'health', label: '건강운', icon: '🌱' },
    { id: 'money', label: '금전/재물', icon: '💰' },
    { id: 'family', label: '가족/인간관계', icon: '👥' },
    { id: 'study', label: '학업/성장', icon: '📚' },
    { id: 'dreams', label: '꿈/영감', icon: '🌟' },
    { id: 'general', label: '일반운세', icon: '🔮' }
  ];

  const handleQuestionSubmit = () => {
    if (question.trim()) {
      onSubmit(question, selectedSituation || 'general');
    }
  };

  const handleSituationSelect = (situationId: string) => {
    setSelectedSituation(situationId);
    onSubmit('', situationId);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 mb-4">
          ✨ 어떤 이야기가 궁금하신가요? ✨
        </h2>
        <p className="ghibli-text text-lg text-amber-600 mb-8">
          질문을 입력하시거나 상황을 선택해보세요
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-8"
      >
        {/* Question Input */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg">
          <h3 className="ghibli-text text-xl font-semibold text-amber-700 mb-4">
            💭 구체적인 질문이 있으신가요?
          </h3>
          <Textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t('questionPlaceholder')}
            className="min-h-[100px] text-lg border-2 border-amber-200 focus:border-amber-400 rounded-xl resize-none"
          />
          <div className="flex justify-center mt-4">
            <Button
              onClick={handleQuestionSubmit}
              disabled={!question.trim()}
              className="ghibli-button px-8 py-3 text-lg font-medium rounded-full"
            >
              {t('submitQuestion')} 🔮
            </Button>
          </div>
        </div>

        {/* Spacer */}
        <div className="text-center">
          <div className="ghibli-text text-amber-600 text-lg font-medium">또는</div>
        </div>

        {/* Situation Selection */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg">
          <h3 className="ghibli-text text-xl font-semibold text-amber-700 mb-6 text-center">
            🎯 상황별 리딩을 선택해보세요
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {situations.map((situation) => (
              <motion.button
                key={situation.id}
                onClick={() => handleSituationSelect(situation.id)}
                className="ghibli-card p-4 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border-2 border-amber-200 hover:border-amber-300 transition-all duration-300 group"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-3xl mb-2 group-hover:animate-bounce">
                  {situation.icon}
                </div>
                <div className="ghibli-text text-amber-700 font-medium text-sm">
                  {situation.label}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}