import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SelectedCard } from "@shared/schema";
import { RefreshCw, Share2, ScrollText } from "lucide-react";
import { getCardInterpretation } from "@/lib/tarot-cards";

interface ReadingResultsProps {
  selectedCards: SelectedCard[];
  overallReading: string;
  onNewReading: () => void;
}

export default function ReadingResults({ 
  selectedCards, 
  overallReading, 
  onNewReading 
}: ReadingResultsProps) {
  const positionNames = ['현재 상황', '장애물', '조언', '미래 결과'];
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  const [isRevealing, setIsRevealing] = useState(true);

  // Sequential card reveal animation
  useEffect(() => {
    if (selectedCards.length > 0) {
      setRevealedCards([]);
      setIsRevealing(true);
      
      selectedCards.forEach((_, index) => {
        setTimeout(() => {
          setRevealedCards(prev => [...prev, index]);
          if (index === selectedCards.length - 1) {
            setTimeout(() => setIsRevealing(false), 500);
          }
        }, index * 200); // 0.2초 간격
      });
    }
  }, [selectedCards]);

  return (
    <section>
      <div className="text-center mb-8">
        <motion.h3 
          className="text-3xl font-semibold mb-4 bg-gradient-to-r from-cosmic-gold to-warm-amber bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          당신의 타로 리딩 결과
        </motion.h3>
        <motion.p 
          className="text-gray-300 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          선택하신 4장의 카드가 들려주는 이야기입니다
        </motion.p>
      </div>

      {/* 4-Card Spread Layout */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {selectedCards.map((card, index) => (
          <motion.div
            key={`result-${card.id}-${index}`}
            className="card-result bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-2xl p-6 border border-purple-500/30 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-center mb-4">
              <motion.div 
                className="w-full max-w-[200px] mx-auto mb-4"
                initial={{ rotateY: 90 }}
                animate={{ rotateY: 0 }}
                transition={{ delay: 1 + index * 0.3, duration: 0.6 }}
              >
                <img 
                  src={card.imageUrl} 
                  alt={`${card.nameKo} tarot card`} 
                  className="rounded-xl shadow-lg w-full h-auto"
                />
              </motion.div>
              
              <h4 className="text-lg font-semibold text-cosmic-gold mb-2">
                {positionNames[index]}
              </h4>
              
              <h5 className="font-semibold text-white mb-2">
                {card.nameKo} ({card.name})
              </h5>
              
              <Badge 
                variant="default"
                className="bg-cosmic-gold/20 text-cosmic-gold hover:bg-cosmic-gold/30"
              >
                정방향
              </Badge>
            </div>
            
            <div className="text-sm text-gray-300 leading-relaxed">
              {card.uprightInterpretation}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Overall Reading Summary */}
      <motion.div 
        className="bg-gradient-to-br from-cosmic-gold/20 to-warm-amber/10 rounded-3xl p-8 border border-yellow-500/30 backdrop-blur-sm mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <h4 className="text-xl font-semibold text-cosmic-gold mb-4 text-center flex items-center justify-center">
          <ScrollText className="mr-2" />
          종합 해석
        </h4>
        
        <motion.div 
          className="text-gray-300 leading-relaxed space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          {overallReading.split('\n').map((line, index) => {
            if (!line.trim()) return null;
            
            // 제목 스타일링
            if (line.startsWith('**') && line.endsWith('**')) {
              const title = line.replace(/\*\*/g, '');
              return (
                <motion.h5 
                  key={index}
                  className="text-cosmic-gold font-semibold text-lg mt-6 mb-3 first:mt-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                >
                  {title}
                </motion.h5>
              );
            }
            
            // 일반 텍스트
            return (
              <motion.p 
                key={index}
                className="mb-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.2 + index * 0.1 }}
              >
                {line}
              </motion.p>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div 
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={onNewReading}
            className="bg-gradient-to-r from-cosmic-gold to-warm-amber text-mystic-purple px-8 py-3 text-lg font-semibold hover:from-warm-amber hover:to-cosmic-gold transition-all duration-300 shadow-lg"
            size="lg"
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            새로운 리딩 시작
          </Button>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="outline"
            className="bg-gradient-to-r from-mystical-violet to-ethereal-blue text-white px-8 py-3 text-lg font-semibold hover:from-ethereal-blue hover:to-mystical-violet transition-all duration-300 shadow-lg border-mystical-violet hover:border-ethereal-blue"
            size="lg"
          >
            <Share2 className="mr-2 h-5 w-5" />
            결과 공유하기
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
