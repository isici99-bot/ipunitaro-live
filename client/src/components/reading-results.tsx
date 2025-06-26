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
    <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <h2 className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 mb-6 leading-relaxed glow-pulse">
          당신만을 위한 특별한 이야기 ✨
        </h2>
        <div className="ghibli-card inline-block px-8 py-4 rounded-full border-2 border-amber-200 bg-white/90 backdrop-blur-sm">
          <p className="ghibli-text text-amber-600 text-lg">
            4장의 카드가 전하는 따뜻한 메시지를 확인해보세요
          </p>
        </div>
      </motion.div>

      {/* 4-Card Spread Layout */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {selectedCards.slice(0, 4).map((card, index) => {
          const isRevealed = revealedCards.includes(index);
          const positions = ['현재 상황', '장애물', '조언', '미래 결과'];
          
          return (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, rotateY: 180, y: 30 }}
              animate={{ 
                opacity: 1, 
                rotateY: isRevealed ? 0 : 180,
                y: 0
              }}
              transition={{ 
                duration: 1.0, 
                delay: index * 0.3,
                ease: "easeOut"
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {!isRevealed ? (
                // Card back with Ghibli style
                <div className="ghibli-card tarot-back rounded-xl aspect-[2/3] flex items-center justify-center border-3 border-amber-300 shadow-xl cursor-pointer relative overflow-hidden">
                  <div className="absolute inset-3 border border-white/40 rounded-lg"></div>
                  <div className="absolute inset-6 border border-white/20 rounded-md"></div>
                  
                  <div className="text-white text-center relative z-10">
                    <div className="text-5xl mb-3 gentle-bounce">✨</div>
                    <div className="ghibli-text text-sm font-bold tracking-wider">TAROT</div>
                  </div>
                  
                  <div className="absolute inset-0 shimmer opacity-20"></div>
                </div>
              ) : (
                // Card front with Ghibli style
                <motion.div
                  className="ghibli-card bg-white/95 backdrop-blur-sm rounded-xl border-2 border-amber-200 shadow-xl overflow-hidden"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img
                      src={card.imageUrl}
                      alt={card.nameKo}
                      className="w-full h-full object-cover rounded-t-xl"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div className="p-6 text-center bg-gradient-to-b from-amber-50 to-white">
                    <h3 className="ghibli-text font-bold text-amber-800 mb-2 text-xl">{card.nameKo}</h3>
                    <p className="ghibli-text text-amber-600 text-sm mb-3 italic">{card.name}</p>
                    <div className="ghibli-card inline-block px-4 py-2 rounded-full bg-amber-100 border border-amber-300 mb-3">
                      <div className="ghibli-text text-amber-700 text-sm font-bold">
                        {positions[index]}
                      </div>
                    </div>
                    <div className="ghibli-text text-amber-600/80 text-xs leading-relaxed">
                      {card.keywords.join(' • ')}
                    </div>
                  </div>
                </motion.div>
              )}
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
            
            <div className="prose prose-amber max-w-none">
              <div className="ghibli-serif text-amber-800 leading-relaxed text-lg whitespace-pre-wrap">
                {overallReading}
              </div>
            </div>
            
            <div className="absolute inset-0 shimmer opacity-10"></div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={onNewReading}
                className="ghibli-button ghibli-text text-white font-bold py-4 px-10 rounded-full shadow-xl border-0 text-lg relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  🌙 새로운 모험 시작하기 🌙
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-300 to-pink-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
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
