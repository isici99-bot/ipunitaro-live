import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Eye, Trash2 } from "lucide-react";
import { useLocation } from "wouter";
import { getQueryFn, apiRequest } from "@/lib/queryClient";
import { TarotReading } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import ImageModal from "@/components/image-modal";

export default function ReadingHistory() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [modalImage, setModalImage] = useState<{
    isOpen: boolean;
    imageUrl: string;
    cardName: string;
    cardMeaning: string;
  }>({
    isOpen: false,
    imageUrl: '',
    cardName: '',
    cardMeaning: ''
  });

  const handleImageClick = (card: any) => {
    setModalImage({
      isOpen: true,
      imageUrl: card.imageUrl,
      cardName: card.nameKo,
      cardMeaning: card.uprightMeaning
    });
  };

  const closeModal = () => {
    setModalImage(prev => ({ ...prev, isOpen: false }));
  };
  
  const { data: readings, isLoading } = useQuery({
    queryKey: ['/api/tarot/readings'],
    queryFn: getQueryFn({ on401: "returnNull" }),
  });

  const readingsArray = Array.isArray(readings) ? readings.slice(0, 30) : []; // 최대 30개만 표시

  // 리딩 기록 초기화 뮤테이션
  const clearReadingsMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("DELETE", "/api/tarot/readings");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tarot/readings'] });
      toast({
        title: "초기화 완료",
        description: "모든 리딩 기록이 삭제되었습니다.",
      });
    },
    onError: () => {
      toast({
        title: "오류 발생",
        description: "리딩 기록 삭제 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    },
  });

  const handleClearReadings = () => {
    if (window.confirm("정말로 모든 리딩 기록을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      clearReadingsMutation.mutate();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="mystical-bg min-h-screen text-white">
      {/* Header */}
      <header className="relative p-6 text-center border-b border-gray-700/50">
        <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/20 to-royal-purple/20"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <Button 
              onClick={() => setLocation('/')}
              variant="outline"
              className="border-cosmic-gold text-cosmic-gold hover:bg-cosmic-gold hover:text-mystic-purple"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              돌아가기
            </Button>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cosmic-gold to-warm-amber bg-clip-text text-transparent">
              리딩 기록
            </h1>
            {readingsArray.length > 0 && (
              <Button 
                onClick={handleClearReadings}
                disabled={clearReadingsMutation.isPending}
                variant="outline"
                size="sm"
                className="border-red-400 text-red-300 hover:bg-red-400/20"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {clearReadingsMutation.isPending ? "삭제 중..." : "기록 초기화"}
              </Button>
            )}
          </div>
          <p className="text-gray-300">
            지금까지의 타로 리딩 기록을 확인해보세요
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {isLoading ? (
          <div className="text-center py-12">
            <motion.div
              className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-cosmic-gold border-r-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            <p className="mt-4 text-gray-300">리딩 기록을 불러오는 중...</p>
          </div>
        ) : readingsArray.length > 0 ? (
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {readingsArray.map((reading: TarotReading, index: number) => {
              const cards = Array.isArray(reading.cards) ? reading.cards : [];
              
              return (
                <motion.div
                  key={reading.id}
                  className="bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-3xl p-6 border border-purple-500/30 backdrop-blur-sm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-cosmic-gold mb-2">
                        리딩 #{reading.id}
                      </h3>
                      <div className="flex items-center text-sm text-gray-300 mb-2">
                        <Calendar className="mr-2 h-4 w-4" />
                        {formatDate(reading.createdAt)}
                      </div>
                      {/* 질문 내용 표시 */}
                      {reading.question && (
                        <div className="bg-purple-900/30 rounded-lg p-3 mb-2">
                          <div className="text-xs text-purple-300 font-medium mb-1">질문</div>
                          <div className="text-sm text-white">{reading.question}</div>
                        </div>
                      )}
                    </div>
                    <Badge variant="secondary" className="bg-ethereal-blue/20 text-ethereal-blue">
                      {cards.length}장의 카드
                    </Badge>
                  </div>

                  {/* Cards Preview with Images */}
                  {cards.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {cards.slice(0, 4).map((card: any, cardIndex: number) => {
                        const positions = ['현재 상황', '장애물', '조언', '미래 결과'];
                        return (
                          <div key={cardIndex} className="text-center">
                            <div className="relative group cursor-pointer bg-gray-800/50 rounded-lg p-2" onClick={() => handleImageClick(card)}>
                              {card.imageUrl && (
                                <div className="relative">
                                  <img 
                                    src={card.imageUrl} 
                                    alt={card.nameKo || card.name}
                                    className="w-full aspect-[2/3] object-cover rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-2"
                                  />
                                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                                      <div className="text-white text-lg">🔍</div>
                                    </div>
                                  </div>
                                </div>
                              )}
                              <div className="text-xs text-cosmic-gold font-medium mb-1">
                                {positions[cardIndex]}
                              </div>
                              <div className="text-xs text-gray-300 mb-1">
                                {card.nameKo || card.name}
                              </div>
                              <Badge 
                                variant="secondary"
                                className="bg-green-500/20 text-green-300 text-xs"
                              >
                                정방향
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Full Interpretation */}
                  <div className="bg-white/5 rounded-lg p-6 border border-purple-500/30">
                    <h4 className="text-xl font-bold text-white mb-4">종합해석</h4>
                    <div className="text-purple-100 whitespace-pre-wrap text-sm leading-relaxed">
                      {reading.interpretation}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-3xl p-8 border border-purple-500/30 backdrop-blur-sm inline-block">
              <Eye className="h-12 w-12 text-cosmic-gold mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                아직 리딩 기록이 없습니다
              </h3>
              <p className="text-gray-300 mb-6">
                첫 번째 타로 리딩을 시작해보세요
              </p>
              <Button 
                onClick={() => setLocation('/')}
                className="bg-gradient-to-r from-cosmic-gold to-warm-amber text-mystic-purple px-6 py-2 font-semibold hover:from-warm-amber hover:to-cosmic-gold transition-all duration-300"
              >
                타로 리딩 시작하기
              </Button>
            </div>
          </motion.div>
        )}
      </main>

      {/* Image Modal */}
      <ImageModal
        isOpen={modalImage.isOpen}
        onClose={closeModal}
        imageUrl={modalImage.imageUrl}
        cardName={modalImage.cardName}
        cardMeaning={modalImage.cardMeaning}
      />
    </div>
  );
}