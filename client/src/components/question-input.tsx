import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";

interface QuestionInputProps {
  onSubmit: (question: string, situation: string) => void;
}

// 상황 선택 옵션을 다국어로 처리하기 위해 컴포넌트 내부로 이동

export default function QuestionInput({ onSubmit }: QuestionInputProps) {
  const [question, setQuestion] = React.useState('');
  const [selectedSituation, setSelectedSituation] = React.useState('');
  const questionRef = React.useRef<HTMLTextAreaElement>(null);
  const { t, language } = useLanguage();

  const getSituationLabel = (id: string) => {
    const labels = {
      ko: {
        love: '연애운',
        career: '직장/진로',
        health: '건강운',
        money: '금전/재물',
        family: '가족/인간관계',
        study: '학업/성장',
        dreams: '꿈/영감',
        general: '일반운세'
      },
      en: {
        love: 'Love',
        career: 'Career',
        health: 'Health',
        money: 'Money/Wealth',
        family: 'Family/Relationships',
        study: 'Study/Growth',
        dreams: 'Dreams/Inspiration',
        general: 'General Fortune'
      },
      ja: {
        love: '恋愛運',
        career: '仕事/進路',
        health: '健康運',
        money: '金銭/財物',
        family: '家族/人間関係',
        study: '学業/成長',
        dreams: '夢/インスピレーション',
        general: '一般運勢'
      },
      zh: {
        love: '恋爱运',
        career: '职场/进路',
        health: '健康运',
        money: '金钱/财物',
        family: '家庭/人际关系',
        study: '学业/成长',
        dreams: '梦想/灵感',
        general: '一般运势'
      }
    };
    
    return labels[language as keyof typeof labels]?.[id as keyof typeof labels.ko] || labels.ko[id as keyof typeof labels.ko];
  };

  const situations = [
    { id: 'love', label: getSituationLabel('love'), icon: '💕' },
    { id: 'career', label: getSituationLabel('career'), icon: '💼' },
    { id: 'health', label: getSituationLabel('health'), icon: '🌱' },
    { id: 'money', label: getSituationLabel('money'), icon: '💰' },
    { id: 'family', label: getSituationLabel('family'), icon: '👥' },
    { id: 'study', label: getSituationLabel('study'), icon: '📚' },
    { id: 'dreams', label: getSituationLabel('dreams'), icon: '🌟' },
    { id: 'general', label: getSituationLabel('general'), icon: '🔮' }
  ];

  const handleQuestionSubmit = () => {
    if (question.trim()) {
      onSubmit(questionRef.current?.value ?? question, selectedSituation || 'general');
    }
  };

  const handleSituationSelect = (situationId: string) => {
    setSelectedSituation(situationId);
    onSubmit(questionRef.current?.value ?? question, situationId);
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
          ✨ {language === 'en' ? 'What story are you curious about?' :
              language === 'ja' ? 'どんなお話が気になりますか？' :
              language === 'zh' ? '您想了解什么故事？' :
              '어떤 이야기가 궁금하신가요?'} ✨
        </h2>
        <p className="ghibli-text text-lg text-amber-600 mb-8">
          {language === 'en' ? 'Please enter your question or select a situation' :
           language === 'ja' ? '質問を入力するか、状況を選択してください' :
           language === 'zh' ? '请输入您的问题或选择情况' :
           '질문을 입력하시거나 상황을 선택해보세요'}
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
            💭 {language === 'en' ? 'Do you have a specific question?' :
                language === 'ja' ? '具体的な質問がありますか？' :
                language === 'zh' ? '您有具体的问题吗？' :
                '구체적인 질문이 있으신가요?'}
          </h3>
          <Textarea
            ref={questionRef}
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
{language === 'en' ? 'Ask Question & Read Tarot' :
                language === 'ja' ? '質問してタロットを見る' :
                language === 'zh' ? '提问并看塔罗牌' :
                '질문하고 타로 보기'} 🔮
            </Button>
          </div>
        </div>

        {/* Spacer */}
        <div className="text-center">
          <div className="ghibli-text text-amber-600 text-lg font-medium">
            {language === 'en' ? 'or' :
             language === 'ja' ? 'または' :
             language === 'zh' ? '或者' :
             '또는'}
          </div>
        </div>

        {/* Situation Selection */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg">
          <h3 className="ghibli-text text-xl font-semibold text-amber-700 mb-6 text-center">
            🎯 {language === 'en' ? 'Please select a situational reading' :
                language === 'ja' ? '状況別リーディングを選択してください' :
                language === 'zh' ? '请选择情况别解读' :
                '상황별 리딩을 선택해보세요'}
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