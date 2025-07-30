import { motion } from "framer-motion";
import { SelectedCard } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface ReadingResultsProps {
  selectedCards: SelectedCard[];
  interpretation: string;
  question: string;
  situation: string;
  onNewReading: () => void;
}

export default function ReadingResults({ 
  selectedCards, 
  interpretation, 
  question, 
  situation,
  onNewReading 
}: ReadingResultsProps) {
  const positions = [
    { key: 'past', name: '과거', icon: '⏳', color: 'text-blue-600' },
    { key: 'present', name: '현재', icon: '⭐', color: 'text-amber-600' },
    { key: 'future', name: '미래', icon: '🔮', color: 'text-purple-600' },
    { key: 'conclusion', name: '결론', icon: '🌟', color: 'text-green-600' }
  ];

  return (
    <motion.div 
      className="max-w-4xl mx-auto p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* 질문 표시 */}
      {question && (
        <motion.div
          className="mb-8 p-6 ghibli-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="ghibli-title text-xl mb-2 text-amber-700">당신의 질문</h3>
          <p className="ghibli-text text-amber-600">"{question}"</p>
        </motion.div>
      )}

      <h2 className="ghibli-title text-3xl mb-8 text-center text-amber-700">
        ✨ 타로 카드가 전하는 메시지 ✨
      </h2>

      {/* 선택된 카드들 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {selectedCards.map((card, index) => {
          const position = positions[index % 4];
          return (
            <motion.div
              key={`${card.card.id}-${index}`}
              className="text-center"
              initial={{ opacity: 0, y: 20, rotateY: 180 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                delay: index * 0.2,
                duration: 0.8,
                type: "spring"
              }}
            >
              <div className="mb-4">
                <div className={`text-2xl mb-2 ${position.color}`}>
                  {position.icon}
                </div>
                <h3 className="ghibli-serif font-bold text-lg mb-2 text-amber-700">
                  {position.name}
                </h3>
              </div>
              
              <div className="ghibli-card overflow-hidden">
                <img
                  src={card.card.imageUrl}
                  alt={card.card.nameKo}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h4 className="ghibli-title text-lg mb-2 text-amber-700">
                    {card.card.nameKo}
                  </h4>
                  <p className="ghibli-text text-sm text-amber-600">
                    {card.card.uprightMeaning}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 종합 해석 */}
      <motion.div
        className="ghibli-card p-8 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h3 className="ghibli-title text-2xl mb-6 text-center text-amber-700">
          🌟 종합 해석 🌟
        </h3>
        <div className="ghibli-text leading-relaxed text-amber-700 whitespace-pre-line">
          {interpretation || "카드들이 전하는 메시지를 해석하고 있습니다..."}
        </div>
      </motion.div>

      {/* 새로운 리딩 버튼 */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <Button
          onClick={onNewReading}
          className="ghibli-button text-xl px-8 py-4"
        >
          🔮 새로운 리딩 시작하기 🔮
        </Button>
      </motion.div>
    </motion.div>
  );
}