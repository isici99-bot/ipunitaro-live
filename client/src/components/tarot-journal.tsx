import { useState, useEffect } from 'react';
import { Calendar, BookOpen, TrendingUp, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface JournalEntry {
  date: string;
  mood: number; // 1-5
  reflection: string;
  prediction: string;
  accuracy?: number; // 예측 정확도 (나중에 평가)
}

export function TarotJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [newEntry, setNewEntry] = useState<Partial<JournalEntry>>({});
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('tarot-journal');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveEntry = () => {
    if (!newEntry.reflection || !newEntry.prediction) return;
    
    const entry: JournalEntry = {
      date: new Date().toISOString().split('T')[0],
      mood: newEntry.mood || 3,
      reflection: newEntry.reflection,
      prediction: newEntry.prediction,
    };
    
    const updated = [entry, ...entries];
    setEntries(updated);
    localStorage.setItem('tarot-journal', JSON.stringify(updated));
    setNewEntry({});
  };

  const getInsights = () => {
    if (entries.length < 3) return null;
    
    const avgMood = entries.slice(0, 7).reduce((sum, e) => sum + e.mood, 0) / Math.min(entries.length, 7);
    const totalEntries = entries.length;
    const streak = entries.length > 0 ? Math.min(entries.length, 7) : 0;
    
    return { avgMood, totalEntries, streak };
  };

  const insights = getInsights();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gradient mb-2">🌟 나만의 타로 저널</h1>
        <p className="text-muted-foreground">매일의 변화를 기록하고 성장을 확인하세요</p>
      </div>

      {/* 새 엔트리 작성 */}
      <Card className="ghibli-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            오늘의 기록
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">기분 (1-5)</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => setNewEntry({ ...newEntry, mood: num })}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    newEntry.mood === num 
                      ? 'bg-primary text-white border-primary' 
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">오늘의 느낌과 깨달음</label>
            <textarea
              value={newEntry.reflection || ''}
              onChange={(e) => setNewEntry({ ...newEntry, reflection: e.target.value })}
              placeholder="오늘 타로 리딩에서 느낀 점이나 일상의 변화를 적어보세요..."
              className="w-full p-3 border rounded-lg resize-none h-24"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">내일에 대한 직감</label>
            <textarea
              value={newEntry.prediction || ''}
              onChange={(e) => setNewEntry({ ...newEntry, prediction: e.target.value })}
              placeholder="내일 어떤 일이 일어날 것 같나요? 작은 것이라도 좋아요..."
              className="w-full p-3 border rounded-lg resize-none h-24"
            />
          </div>
          
          <button
            onClick={saveEntry}
            disabled={!newEntry.reflection || !newEntry.prediction}
            className="w-full ghibli-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            저장하기
          </button>
        </CardContent>
      </Card>

      {/* 인사이트 */}
      {insights && (
        <Card className="ghibli-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              나의 성장 인사이트
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-primary">{insights.avgMood.toFixed(1)}</div>
                <div className="text-sm text-muted-foreground">최근 평균 기분</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-primary">{insights.totalEntries}</div>
                <div className="text-sm text-muted-foreground">총 기록 일수</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-primary">{insights.streak}</div>
                <div className="text-sm text-muted-foreground">연속 기록</div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-primary/10 rounded-lg">
              <p className="text-sm">
                💡 <strong>타로 Tip:</strong> 
                {insights.avgMood >= 4 
                  ? "긍정적인 에너지가 흐르고 있어요! 새로운 도전을 시작하기 좋은 시기입니다."
                  : insights.avgMood >= 3
                  ? "안정적인 상태네요. 내면의 소리에 더 귀 기울여보세요."
                  : "힘든 시기를 보내고 계시는군요. 타로가 위로와 방향을 제시해드릴게요."}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 이전 기록들 */}
      <Card className="ghibli-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            이전 기록들
          </CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              아직 기록이 없어요. 첫 번째 기록을 남겨보세요! ✨
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {entries.map((entry, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{entry.date}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{entry.mood}/5</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <p><strong>느낌:</strong> {entry.reflection}</p>
                    <p><strong>예감:</strong> {entry.prediction}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 타로 리딩 버튼 */}
      <div className="text-center">
        <button
          onClick={() => window.location.href = '/'}
          className="ghibli-button inline-flex items-center gap-2"
        >
          <Star className="w-4 h-4" />
          새로운 타로 리딩 받기
        </button>
      </div>
    </div>
  );
}