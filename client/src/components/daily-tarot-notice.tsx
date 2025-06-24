import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Sparkles, Star } from 'lucide-react';

interface DailyTarotNoticeProps {
  hasReadToday: boolean;
  timeUntilNext: { hours: number; minutes: number };
  daysSinceFirstVisit: number;
  isReturningUser: boolean;
  onStartReading?: () => void;
}

export default function DailyTarotNotice({
  hasReadToday,
  timeUntilNext,
  daysSinceFirstVisit,
  isReturningUser,
  onStartReading
}: DailyTarotNoticeProps) {
  if (hasReadToday) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <Card className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border-purple-500/30 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mx-auto mb-4"
            >
              <Star className="w-8 h-8 text-yellow-400" />
            </motion.div>
            <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-2">
              <Calendar className="w-6 h-6 text-purple-400" />
              오늘의 타로 완료
            </CardTitle>
            <CardDescription className="text-purple-200 text-lg">
              오늘의 운세를 모두 받아보셨습니다
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="bg-purple-600/20 rounded-lg p-4 border border-purple-400/30">
              <h4 className="text-white font-semibold mb-2">내일 또 찾아주세요</h4>
              <p className="text-purple-200 text-sm mb-3">
                새로운 하루, 새로운 운세가 기다리고 있습니다
              </p>
              <div className="flex items-center justify-center gap-2 text-yellow-300">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {timeUntilNext.hours}시간 {timeUntilNext.minutes}분 후 새로운 리딩
                </span>
              </div>
            </div>
            
            {isReturningUser && (
              <div className="flex items-center justify-center gap-2 text-purple-300">
                <Badge variant="outline" className="border-purple-400 text-purple-200">
                  {daysSinceFirstVisit + 1}일째 방문
                </Badge>
                <span className="text-sm">꾸준한 타로 여행을 응원합니다</span>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/50 backdrop-blur-sm">
        <CardHeader className="text-center pb-4">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto mb-4"
          >
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </motion.div>
          <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-2">
            <Calendar className="w-6 h-6 text-yellow-400" />
            오늘의 타로
          </CardTitle>
          <CardDescription className="text-yellow-200 text-lg">
            {isReturningUser ? '오늘도 새로운 운세가 기다립니다' : '당신을 위한 첫 번째 타로 리딩'}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="bg-yellow-500/20 rounded-lg p-4 border border-yellow-400/30">
            <h4 className="text-white font-semibold mb-2">
              {isReturningUser ? '새로운 하루의 메시지' : '특별한 첫 만남'}
            </h4>
            <p className="text-yellow-200 text-sm mb-4">
              {isReturningUser 
                ? '오늘 하루 동안 당신에게 필요한 지혜와 조언을 받아보세요'
                : 'sw tarot과 함께하는 첫 번째 여정을 시작해보세요'
              }
            </p>
            
            {onStartReading && (
              <Button
                onClick={onStartReading}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                오늘의 타로 시작하기
              </Button>
            )}
          </div>
          
          {isReturningUser && (
            <div className="flex items-center justify-center gap-2 text-yellow-300">
              <Badge variant="outline" className="border-yellow-400 text-yellow-200">
                {daysSinceFirstVisit + 1}일째 여정
              </Badge>
              <span className="text-sm">함께해주셔서 감사합니다</span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}