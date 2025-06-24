import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useReadingAnalytics } from '@/hooks/use-reading-analytics';
import { READING_SITUATIONS } from '@shared/schema';
import { BarChart3, TrendingUp, Heart, Sparkles, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link } from 'wouter';

export default function Analytics() {
  const { analytics, isLoading, getInsights, clearAnalytics } = useReadingAnalytics();

  if (isLoading) {
    return (
      <div className="mystical-bg min-h-screen text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-purple-200">통계 데이터를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!analytics || analytics.totalReadings === 0) {
    return (
      <div className="mystical-bg min-h-screen text-white">
        <header className="relative p-6 text-center border-b border-gray-700/50">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <Link href="/">
              <Button variant="outline" size="sm" className="border-purple-400 text-purple-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                돌아가기
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-white">타로 통계</h1>
            <div className="w-20"></div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <BarChart3 className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">아직 통계 데이터가 없습니다</h2>
              <p className="text-purple-200 mb-8">
                타로 리딩을 시작하면 개인 맞춤 통계와 인사이트를 확인할 수 있습니다
              </p>
              <Link href="/">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  <Sparkles className="w-4 h-4 mr-2" />
                  첫 번째 타로 시작하기
                </Button>
              </Link>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  const insights = getInsights();

  return (
    <div className="mystical-bg min-h-screen text-white">
      <header className="relative p-6 text-center border-b border-gray-700/50">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/">
            <Button variant="outline" size="sm" className="border-purple-400 text-purple-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              돌아가기
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-white">나의 타로 통계</h1>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-600 text-gray-400"
            onClick={clearAnalytics}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            초기화
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Overview Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-purple-400/30">
            <CardHeader className="text-center">
              <CardTitle className="text-white flex items-center justify-center gap-2">
                <BarChart3 className="w-5 h-5" />
                총 리딩 수
              </CardTitle>
              <div className="text-3xl font-bold text-purple-200">{analytics.totalReadings}</div>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 border-pink-400/30">
            <CardHeader className="text-center">
              <CardTitle className="text-white flex items-center justify-center gap-2">
                <Heart className="w-5 h-5" />
                가장 관심 분야
              </CardTitle>
              <div className="text-lg font-bold text-pink-200">
                {analytics.situationStats.length > 0 
                  ? READING_SITUATIONS[analytics.situationStats[0].situation]
                  : '-'
                }
              </div>
            </CardHeader>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 border-yellow-400/30">
            <CardHeader className="text-center">
              <CardTitle className="text-white flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                자주 뽑는 카드
              </CardTitle>
              <div className="text-lg font-bold text-yellow-200">
                {analytics.favoriteCards.length > 0 
                  ? analytics.favoriteCards[0].name
                  : '-'
                }
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Insights */}
        {insights.length > 0 && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-400/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  개인 맞춤 인사이트
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                    <span className="text-green-200">{insight}</span>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Situation Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="bg-white/5 border-gray-600/30">
              <CardHeader>
                <CardTitle className="text-white">상황별 리딩 분포</CardTitle>
                <CardDescription className="text-gray-300">
                  어떤 분야에 대해 가장 많이 궁금해하시는지 확인해보세요
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {analytics.situationStats.map((stat, index) => (
                  <motion.div
                    key={stat.situation}
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">
                        {READING_SITUATIONS[stat.situation]}
                      </span>
                      <Badge variant="outline" className="border-purple-400 text-purple-200">
                        {stat.count}회 ({stat.percentage.toFixed(1)}%)
                      </Badge>
                    </div>
                    <Progress 
                      value={stat.percentage} 
                      className="h-2 bg-gray-700"
                    />
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Favorite Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="bg-white/5 border-gray-600/30">
              <CardHeader>
                <CardTitle className="text-white">자주 뽑는 카드</CardTitle>
                <CardDescription className="text-gray-300">
                  당신에게 자주 나타나는 카드들입니다
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {analytics.favoriteCards.slice(0, 10).map((card, index) => (
                  <motion.div
                    key={card.name}
                    className="flex justify-between items-center p-3 bg-white/5 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className="text-white">{card.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-300">{card.count}회</span>
                      <Badge variant="outline" className="border-yellow-400 text-yellow-200">
                        {card.percentage.toFixed(1)}%
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Monthly Trends */}
        {analytics.readingsByMonth.length > 1 && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card className="bg-white/5 border-gray-600/30">
              <CardHeader>
                <CardTitle className="text-white">월별 리딩 추이</CardTitle>
                <CardDescription className="text-gray-300">
                  시간에 따른 타로 이용 패턴을 확인해보세요
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {analytics.readingsByMonth.map((month, index) => (
                    <motion.div
                      key={month.month}
                      className="text-center p-3 bg-white/5 rounded-lg"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="text-xs text-gray-400 mb-1">{month.month}</div>
                      <div className="text-lg font-bold text-white">{month.count}</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </main>
    </div>
  );
}