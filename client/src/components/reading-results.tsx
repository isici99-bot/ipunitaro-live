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
      const imageSrcs = selectedCards.slice(0, 4).map(card => card.imageUrl);
      preloadCriticalImages(imageSrcs).catch(console.error);
      
      // Remove auto-scroll to advice card since we want to start from top
      
      // Reveal all 4 cards with longer delay to ensure images load
      const cardsToReveal = Math.min(selectedCards.length, 4);
      for (let index = 0; index < cardsToReveal; index++) {
        setTimeout(() => {
          setRevealedCards(prev => [...prev, index]);
          if (index === cardsToReveal - 1) {
            setTimeout(() => setIsRevealing(false), 1000);
          }
        }, 1000 + index * 500); // 1초 시작 + 0.5초 간격으로 더 여유있게
      }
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
        {selectedCards.slice(0, 4).map((card, index) => (
          <motion.div
            key={`result-${card.id}-${index}`}
            id={index === 0 ? 'current-situation-card' : undefined} // Add ID to current situation card for scrolling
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
                      priority={true} // Prioritize all cards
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
        className="bg-gradient-to-br from-cosmic-gold/20 to-warm-amber/10 rounded-3xl p-10 border border-yellow-500/30 backdrop-blur-sm mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <h4 className="text-2xl font-bold text-cosmic-gold mb-8 text-center flex items-center justify-center">
          <ScrollText className="mr-3" />
          종합 해석
        </h4>
        
        <motion.div 
          className="text-gray-200 leading-relaxed space-y-6 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          {overallReading.split('\n').map((line, index) => {
            if (!line.trim()) return null;
            
            // 주요 제목 스타일링 (** 로 감싸진 텍스트 - 콜론 포함)
            if (line.startsWith('**') && line.includes('**:')) {
              const title = line.replace(/\*\*/g, '').replace(':', '');
              return (
                <motion.h5 
                  key={index}
                  className="text-cosmic-gold font-bold text-xl mt-8 mb-3 first:mt-0 border-b border-cosmic-gold/30 pb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                >
                  {title}
                </motion.h5>
              );
            }
            
            // 일반 제목 스타일링 (** 로 감싸진 텍스트)
            if (line.startsWith('**') && line.endsWith('**')) {
              const title = line.replace(/\*\*/g, '');
              return (
                <motion.h5 
                  key={index}
                  className="text-cosmic-gold font-bold text-xl mt-8 mb-4 first:mt-0 border-b border-cosmic-gold/30 pb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                >
                  {title}
                </motion.h5>
              );
            }
            
            // 카드 이름 스타일링 (한국어 카드명 - 컵의, 완드의, 펜타클의 등)
            if ((line.includes('의 ') || line.match(/^[가-힣\s]+\([A-Za-z\s]+\)$/)) && !line.includes('**') && !line.includes(',')) {
              return (
                <motion.h6 
                  key={index}
                  className="text-purple-300 font-bold text-lg mt-4 mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                >
                  {line}
                </motion.h6>
              );
            }
            
            // 키워드 스타일링 (쉼표로 구분된 키워드들, 한 줄이 짧고 마침표 없음)
            if (line.includes(',') && line.length < 50 && !line.includes('.') && !line.includes('**')) {
              return (
                <motion.p 
                  key={index}
                  className="text-purple-200 italic font-medium mb-3 text-base"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                >
                  {line}
                </motion.p>
              );
            }
            
            // 일반 텍스트
            return (
              <motion.p 
                key={index}
                className="mb-4 leading-relaxed text-gray-200"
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
            onClick={() => {
              const shareText = `🔮 타로 리딩 결과\n\n${selectedCards.map((card, index) => 
                `${['현재 상황', '장애물', '조언', '미래 결과'][index]}: ${card.nameKo}`
              ).join('\n')}\n\n${overallReading.slice(0, 100)}...\n\n✨ sw타로 since2025`;
              
              if (navigator.share) {
                navigator.share({
                  title: '🔮 타로 리딩 결과',
                  text: shareText,
                });
              } else {
                navigator.clipboard.writeText(shareText);
              }
            }}
            variant="outline"
            className="group relative bg-gradient-to-r from-rose-500/20 via-pink-500/20 to-fuchsia-500/20 text-white border-rose-300/40 px-10 py-4 text-lg font-bold rounded-2xl hover:bg-gradient-to-r hover:from-rose-500/30 hover:via-pink-500/30 hover:to-fuchsia-500/30 hover:border-rose-300/60 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-rose-500/25 overflow-hidden"
            size="lg"
          >
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400/5 via-pink-400/5 to-fuchsia-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <span className="relative z-10 flex items-center">
              <Share2 className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
              결과 공유하기
            </span>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
