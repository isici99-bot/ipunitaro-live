import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { READING_SITUATIONS, ReadingSituation } from "@shared/schema";

interface SituationSelectorProps {
  selectedSituation: ReadingSituation | null;
  onSelectSituation: (situation: ReadingSituation) => void;
  onContinue: () => void;
}

function getSituationIcon(situation: ReadingSituation) {
  const icons = {
    LOVE: '💕',
    CAREER: '💼', 
    HEALTH: '🌿',
    MONEY: '💰',
    FAMILY: '👨‍👩‍👧‍👦',
    STUDY: '📚',
    GENERAL: '✨'
  };
  return icons[situation] || '✨';
}

export default function SituationSelector({ 
  selectedSituation, 
  onSelectSituation, 
  onContinue 
}: SituationSelectorProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <h2 className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 mb-6 leading-relaxed glow-pulse">
          어떤 분야의 이야기가 궁금하신가요? 🌟
        </h2>
        <div className="ghibli-card inline-block px-8 py-4 rounded-full border-2 border-amber-200 bg-white/90 backdrop-blur-sm">
          <p className="ghibli-text text-amber-600 text-lg">
            각 상황에 맞는 특별한 해석을 정성껏 전해드릴게요
          </p>
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {Object.entries(READING_SITUATIONS).map(([key, label], index) => (
          <motion.div
            key={key}
            className={`cursor-pointer transition-all duration-500 ${
              selectedSituation === key 
                ? 'transform scale-105 z-10' 
                : 'hover:scale-105 hover:-translate-y-2'
            }`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              delay: index * 0.15, 
              duration: 0.8,
              ease: "easeOut"
            }}
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectSituation(key as ReadingSituation)}
            className="float-up"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <Card className={`ghibli-card h-full transition-all duration-500 border-2 relative overflow-hidden ${
              selectedSituation === key
                ? 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-400 shadow-2xl shadow-amber-300/50'
                : 'bg-white/95 backdrop-blur-sm border-amber-200 hover:border-amber-300 hover:shadow-xl'
            }`}>
              <CardContent className="p-8 text-center flex flex-col items-center justify-center h-40 relative z-10">
                <div className={`text-4xl mb-4 transition-all duration-300 ${
                  selectedSituation === key ? 'gentle-bounce' : ''
                }`}>
                  {getSituationIcon(key as ReadingSituation)}
                </div>
                <h3 className={`ghibli-text font-bold text-xl transition-colors duration-300 ${
                  selectedSituation === key ? 'text-amber-800' : 'text-amber-700'
                }`}>
                  {label}
                </h3>
              </CardContent>
              
              {selectedSituation === key && (
                <motion.div
                  className="absolute inset-0 shimmer opacity-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {selectedSituation && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onContinue}
              className="ghibli-button ghibli-text text-white font-bold py-6 px-12 rounded-full text-xl shadow-2xl border-0 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                ✨ {READING_SITUATIONS[selectedSituation]} 이야기 시작 ✨
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-rose-300 to-amber-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </Button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}