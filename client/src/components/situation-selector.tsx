import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Briefcase, Activity, DollarSign, Users, BookOpen, Sparkles } from 'lucide-react';
import { READING_SITUATIONS, ReadingSituation } from '@shared/schema';

interface SituationSelectorProps {
  selectedSituation: ReadingSituation | null;
  onSelectSituation: (situation: ReadingSituation) => void;
  onContinue: () => void;
}

const situationIcons = {
  LOVE: Heart,
  CAREER: Briefcase,
  HEALTH: Activity,
  MONEY: DollarSign,
  FAMILY: Users,
  STUDY: BookOpen,
  GENERAL: Sparkles
};

const situationColors = {
  LOVE: 'from-pink-500 to-rose-500',
  CAREER: 'from-blue-500 to-indigo-500',
  HEALTH: 'from-green-500 to-emerald-500',
  MONEY: 'from-yellow-500 to-orange-500',
  FAMILY: 'from-purple-500 to-violet-500',
  STUDY: 'from-cyan-500 to-teal-500',
  GENERAL: 'from-gray-500 to-slate-500'
};

const situationDescriptions = {
  LOVE: '사랑과 연인관계, 이별과 만남의 운세',
  CAREER: '직장생활, 진로선택, 업무관련 고민',
  HEALTH: '건강상태, 몸과 마음의 균형',
  MONEY: '재정상황, 투자, 금전적 결정',
  FAMILY: '가족관계, 친구, 인간관계 전반',
  STUDY: '학업성취, 개인성장, 새로운 도전',
  GENERAL: '전반적인 운세와 조언'
};

export default function SituationSelector({ 
  selectedSituation, 
  onSelectSituation, 
  onContinue 
}: SituationSelectorProps) {
  return (
    <section className="text-center space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          어떤 상황에 대해 알고 싶으신가요?
        </h2>
        <p className="text-purple-200 text-lg mb-8">
          상황을 선택하시면 더욱 정확하고 맞춤형 해석을 받으실 수 있습니다
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {(Object.keys(READING_SITUATIONS) as ReadingSituation[]).map((situation, index) => {
          const Icon = situationIcons[situation];
          const isSelected = selectedSituation === situation;
          
          return (
            <motion.div
              key={situation}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? 'bg-gradient-to-br from-purple-600/30 to-indigo-600/30 border-purple-400 ring-2 ring-purple-400' 
                    : 'bg-white/5 border-gray-600/30 hover:border-purple-400/50 hover:bg-white/10'
                }`}
                onClick={() => onSelectSituation(situation)}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto mb-3 w-12 h-12 rounded-full bg-gradient-to-r ${situationColors[situation]} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-lg">
                    {READING_SITUATIONS[situation]}
                  </CardTitle>
                  <CardDescription className="text-gray-300 text-sm">
                    {situationDescriptions[situation]}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Badge 
                        className="w-full bg-purple-600 text-white hover:bg-purple-700"
                      >
                        선택됨
                      </Badge>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {selectedSituation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pt-8"
        >
          <Button
            onClick={onContinue}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            {READING_SITUATIONS[selectedSituation]} 타로 시작하기
          </Button>
        </motion.div>
      )}
    </section>
  );
}