import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SelectedCard } from "@shared/schema";
import { RefreshCw, Share2, ScrollText, Star } from "lucide-react";
import { getCardInterpretation } from "@/lib/tarot-cards";
import LazyImage, { preloadCriticalImages } from "@/components/ui/lazy-image";

interface ReadingResultsProps {
  selectedCards: SelectedCard[];
  overallReading: string;
  onNewReading: () => void;
  subscriptionStatus?: any;
  onUpgrade?: () => void;
}

export default function ReadingResults({ 
  selectedCards, 
  overallReading, 
  onNewReading,
  subscriptionStatus,
  onUpgrade
}: ReadingResultsProps) {
  const positionNames = ['현재 상황', '장애물', '조언', '미래 결과'];
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  const [isRevealing, setIsRevealing] = useState(true);

  // Sequential card reveal animation and image preloading
  useEffect(() => {
    if (selectedCards.length > 0) {
      setRevealedCards([]);
      setIsRevealing(true);
      
      // Preload all card images for smooth reveals
      const imageSrcs = selectedCards.map(card => card.imageUrl);
      preloadCriticalImages(imageSrcs).catch(console.error);
      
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

      {/* 4-Card Spread Layout with Flip Animation */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {selectedCards.map((card, index) => (
          <motion.div
            key={`result-${card.id}-${index}`}
            className="group text-center relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: 0.6 + (index * 0.15),
              type: "spring",
              stiffness: 100 
            }}
          >
            {/* Position Badge */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: revealedCards.includes(index) ? 1 : 0.3, y: 0 }}
              transition={{ delay: 0.8 + (index * 0.15) }}
            >
              <Badge 
                variant="outline" 
                className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-purple-400 text-purple-200 px-3 py-1"
              >
                {positionNames[index]}
              </Badge>
            </motion.div>

            {/* Card Container with Flip Animation */}
            <motion.div 
              className="relative aspect-[2/3] mb-4 mx-auto max-w-[200px] perspective-1000"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl blur-xl -z-10 transform scale-105 opacity-50"></div>
              
              <AnimatePresence mode="wait">
                {!revealedCards.includes(index) ? (
                  // Card Back
                  <motion.div
                    key={`back-${index}`}
                    className="relative h-full rounded-xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-800 via-indigo-900 to-purple-900"
                    initial={{ rotateY: 0 }}
                    exit={{ rotateY: 90 }}
                    transition={{ duration: 0.15, ease: "easeIn" }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-purple-600 to-indigo-800 flex items-center justify-center relative overflow-hidden">
                      {/* Mystical pattern on card back */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="w-full h-full bg-gradient-to-br from-transparent via-white/10 to-transparent"></div>
                        <div className="absolute inset-4 border border-white/20 rounded-lg"></div>
                        <div className="absolute inset-8 border border-white/10 rounded-full"></div>
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Star className="w-8 h-8 text-yellow-300" />
                      </motion.div>
                    </div>
                  </motion.div>
                ) : (
                  // Card Front
                  <motion.div
                    key={`front-${index}`}
                    className="relative h-full rounded-xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-600 to-indigo-700"
                    initial={{ rotateY: -90 }}
                    animate={{ rotateY: 0 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <LazyImage
                      src={card.imageUrl}
                      alt={card.nameKo}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      priority={index < 2} // Prioritize first 2 cards
                    />
                    
                    {card.position === 'reversed' && (
                      <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center">
                        <span className="text-white text-sm font-bold bg-red-600 px-3 py-1 rounded-full shadow-lg">
                          역방향
                        </span>
                      </div>
                    )}
                    
                    {/* Mystical overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Card Info */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: revealedCards.includes(index) ? 1 : 0.3, 
                y: 0 
              }}
              transition={{ 
                delay: revealedCards.includes(index) ? 0.2 : 0,
                duration: 0.3
              }}
            >
              <h3 className="text-xl font-bold text-white">
                {card.nameKo}
              </h3>
              
              <p className="text-sm text-purple-200 font-medium">
                {card.position === 'upright' ? card.uprightMeaning : card.reversedMeaning}
              </p>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-4">
                <p className="text-sm text-gray-300 leading-relaxed">
                  {getCardInterpretation(card, card.position)}
                </p>
              </div>
            </motion.div>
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

        {/* Premium Upgrade Button for Free Users */}
        {subscriptionStatus && !subscriptionStatus.isSubscribed && onUpgrade && (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <Button
              onClick={onUpgrade}
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-8 py-3 text-lg font-semibold shadow-lg transition-all duration-300 animate-pulse"
            >
              <Star className="mr-2 h-5 w-5" />
              프리미엄 리딩 신청
            </Button>
            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
              무제한
            </div>
          </motion.div>
        )}
        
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
