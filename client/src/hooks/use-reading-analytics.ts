import { useState, useEffect } from 'react';
import { TarotReading, ReadingSituation, READING_SITUATIONS } from '@shared/schema';

interface CardCombination {
  cards: string[]; // Array of card names
  count: number;
  situations: Record<ReadingSituation, number>;
}

interface SituationStats {
  situation: ReadingSituation;
  count: number;
  percentage: number;
  topCards: { name: string; count: number }[];
}

interface ReadingAnalytics {
  totalReadings: number;
  situationStats: SituationStats[];
  topCardCombinations: CardCombination[];
  favoriteCards: { name: string; count: number; percentage: number }[];
  readingsByMonth: { month: string; count: number }[];
}

const ANALYTICS_KEY = 'tarot_reading_analytics';

export function useReadingAnalytics() {
  const [analytics, setAnalytics] = useState<ReadingAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load analytics from localStorage
  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setIsLoading(true);
      
      // Try to load from localStorage first
      const stored = localStorage.getItem(ANALYTICS_KEY);
      if (stored) {
        setAnalytics(JSON.parse(stored));
      }

      // In a real app, you would fetch from backend here
      // const response = await fetch('/api/analytics/readings');
      // const data = await response.json();
      // setAnalytics(data);
      
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Add a reading to analytics
  const addReading = (reading: { 
    cards: { name: string; nameKo: string }[]; 
    situation: ReadingSituation;
    timestamp: string;
  }) => {
    try {
      const stored = localStorage.getItem(ANALYTICS_KEY);
      let currentAnalytics: ReadingAnalytics = stored ? JSON.parse(stored) : {
        totalReadings: 0,
        situationStats: [],
        topCardCombinations: [],
        favoriteCards: [],
        readingsByMonth: []
      };

      // Update total readings
      currentAnalytics.totalReadings += 1;

      // Update situation stats
      updateSituationStats(currentAnalytics, reading.situation);

      // Update card combinations
      updateCardCombinations(currentAnalytics, reading.cards, reading.situation);

      // Update favorite cards
      updateFavoriteCards(currentAnalytics, reading.cards);

      // Update monthly stats
      updateMonthlyStats(currentAnalytics, reading.timestamp);

      // Save to localStorage
      localStorage.setItem(ANALYTICS_KEY, JSON.stringify(currentAnalytics));
      setAnalytics(currentAnalytics);

    } catch (error) {
      console.error('Failed to add reading to analytics:', error);
    }
  };

  const updateSituationStats = (analytics: ReadingAnalytics, situation: ReadingSituation) => {
    const existingIndex = analytics.situationStats.findIndex(s => s.situation === situation);
    
    if (existingIndex >= 0) {
      analytics.situationStats[existingIndex].count += 1;
    } else {
      analytics.situationStats.push({
        situation,
        count: 1,
        percentage: 0,
        topCards: []
      });
    }

    // Recalculate percentages
    analytics.situationStats.forEach(stat => {
      stat.percentage = (stat.count / analytics.totalReadings) * 100;
    });

    // Sort by count
    analytics.situationStats.sort((a, b) => b.count - a.count);
  };

  const updateCardCombinations = (analytics: ReadingAnalytics, cards: { name: string }[], situation: ReadingSituation) => {
    const cardNames = cards.map(c => c.name).sort();
    const combinationKey = cardNames.join(',');

    const existingIndex = analytics.topCardCombinations.findIndex(c => 
      c.cards.length === cardNames.length && 
      c.cards.every((card, i) => card === cardNames[i])
    );

    if (existingIndex >= 0) {
      analytics.topCardCombinations[existingIndex].count += 1;
      analytics.topCardCombinations[existingIndex].situations[situation] = 
        (analytics.topCardCombinations[existingIndex].situations[situation] || 0) + 1;
    } else {
      const newCombination: CardCombination = {
        cards: cardNames,
        count: 1,
        situations: { [situation]: 1 } as Record<ReadingSituation, number>
      };
      analytics.topCardCombinations.push(newCombination);
    }

    // Sort by count and keep top 10
    analytics.topCardCombinations.sort((a, b) => b.count - a.count);
    analytics.topCardCombinations = analytics.topCardCombinations.slice(0, 10);
  };

  const updateFavoriteCards = (analytics: ReadingAnalytics, cards: { name: string }[]) => {
    cards.forEach(card => {
      const existingIndex = analytics.favoriteCards.findIndex(c => c.name === card.name);
      
      if (existingIndex >= 0) {
        analytics.favoriteCards[existingIndex].count += 1;
      } else {
        analytics.favoriteCards.push({
          name: card.name,
          count: 1,
          percentage: 0
        });
      }
    });

    // Recalculate percentages
    const totalCardDraws = analytics.favoriteCards.reduce((sum, card) => sum + card.count, 0);
    analytics.favoriteCards.forEach(card => {
      card.percentage = (card.count / totalCardDraws) * 100;
    });

    // Sort by count and keep top 20
    analytics.favoriteCards.sort((a, b) => b.count - a.count);
    analytics.favoriteCards = analytics.favoriteCards.slice(0, 20);
  };

  const updateMonthlyStats = (analytics: ReadingAnalytics, timestamp: string) => {
    const date = new Date(timestamp);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    const existingIndex = analytics.readingsByMonth.findIndex(m => m.month === monthKey);
    
    if (existingIndex >= 0) {
      analytics.readingsByMonth[existingIndex].count += 1;
    } else {
      analytics.readingsByMonth.push({
        month: monthKey,
        count: 1
      });
    }

    // Sort by month and keep last 12 months
    analytics.readingsByMonth.sort((a, b) => a.month.localeCompare(b.month));
    analytics.readingsByMonth = analytics.readingsByMonth.slice(-12);
  };

  // Get insights based on analytics
  const getInsights = (): string[] => {
    if (!analytics || analytics.totalReadings === 0) return [];

    const insights: string[] = [];

    // Most popular situation
    if (analytics.situationStats.length > 0) {
      const topSituation = analytics.situationStats[0];
      insights.push(
        `가장 많이 궁금해하는 분야는 "${READING_SITUATIONS[topSituation.situation]}"입니다 (${topSituation.percentage.toFixed(1)}%)`
      );
    }

    // Favorite card
    if (analytics.favoriteCards.length > 0) {
      const topCard = analytics.favoriteCards[0];
      insights.push(
        `가장 자주 뽑히는 카드는 "${topCard.name}"입니다 (${topCard.percentage.toFixed(1)}%)`
      );
    }

    // Reading frequency
    if (analytics.readingsByMonth.length > 1) {
      const recentMonth = analytics.readingsByMonth[analytics.readingsByMonth.length - 1];
      const previousMonth = analytics.readingsByMonth[analytics.readingsByMonth.length - 2];
      const growth = ((recentMonth.count - previousMonth.count) / previousMonth.count) * 100;
      
      if (growth > 0) {
        insights.push(`최근 타로에 대한 관심이 ${growth.toFixed(1)}% 증가했습니다`);
      }
    }

    return insights;
  };

  // Clear analytics (for testing)
  const clearAnalytics = () => {
    localStorage.removeItem(ANALYTICS_KEY);
    setAnalytics(null);
    loadAnalytics();
  };

  return {
    analytics,
    isLoading,
    addReading,
    getInsights,
    clearAnalytics,
    loadAnalytics
  };
}