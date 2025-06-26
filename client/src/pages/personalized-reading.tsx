import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Sparkles, Heart, Briefcase, Star } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function PersonalizedReading() {
  const [userQuestion, setUserQuestion] = useState("");
  const [cardName1, setCardName1] = useState("");
  const [cardName2, setCardName2] = useState("");
  const [cardName3, setCardName3] = useState("");
  const [reading, setReading] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const generateReading = async () => {
    if (!userQuestion.trim() || !cardName1.trim() || !cardName2.trim() || !cardName3.trim()) {
      toast({
        title: "입력 오류",
        description: "질문과 3장의 카드 이름을 모두 입력해주세요.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiRequest({
        url: "/api/tarot/personalized-reading",
        method: "POST",
        body: {
          userQuestion: userQuestion.trim(),
          cardNames: [cardName1.trim(), cardName2.trim(), cardName3.trim()]
        }
      });

      if (response.ok) {
        const data = await response.json();
        setReading(data.reading);
        toast({
          title: "리딩 완료",
          description: "맞춤형 타로 리딩이 생성되었습니다."
        });
      } else {
        throw new Error("리딩 생성 실패");
      }
    } catch (error) {
      console.error("Error generating reading:", error);
      toast({
        title: "오류 발생",
        description: "리딩 생성 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearForm = () => {
    setUserQuestion("");
    setCardName1("");
    setCardName2("");
    setCardName3("");
    setReading("");
  };

  const exampleQuestions = [
    { icon: Heart, text: "새로운 사랑을 만날 수 있을까요?", category: "연애" },
    { icon: Briefcase, text: "이직을 해야 할 시기인가요?", category: "사업" },
    { icon: Star, text: "내 인생의 방향을 찾고 싶어요", category: "성장" },
    { icon: Sparkles, text: "현재 상황에서 가장 필요한 것은 무엇인가요?", category: "일반" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-yellow-400" />
            맞춤형 타로 리딩
          </h1>
          <p className="text-purple-200 text-lg">
            질문과 3장의 카드로 개인 맞춤 해석을 받아보세요
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* 입력 폼 */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                리딩 정보 입력
              </CardTitle>
              <CardDescription className="text-purple-200">
                궁금한 질문과 뽑은 카드 3장의 이름을 입력하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="question" className="text-white mb-2 block">
                  질문 <span className="text-red-400">*</span>
                </Label>
                <Textarea
                  id="question"
                  placeholder="예: 새로운 사랑을 만날 수 있을까요?"
                  value={userQuestion}
                  onChange={(e) => setUserQuestion(e.target.value)}
                  className="bg-white/10 border-white/30 text-white placeholder:text-purple-300"
                  rows={3}
                />
              </div>

              <Separator className="bg-white/20" />

              <div className="space-y-4">
                <Label className="text-white text-lg font-semibold">
                  뽑은 카드 3장 <span className="text-red-400">*</span>
                </Label>
                
                <div>
                  <Label htmlFor="card1" className="text-purple-200 text-sm">
                    첫 번째 카드
                  </Label>
                  <Input
                    id="card1"
                    placeholder="예: 바보"
                    value={cardName1}
                    onChange={(e) => setCardName1(e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-purple-300"
                  />
                </div>

                <div>
                  <Label htmlFor="card2" className="text-purple-200 text-sm">
                    두 번째 카드
                  </Label>
                  <Input
                    id="card2"
                    placeholder="예: 연인"
                    value={cardName2}
                    onChange={(e) => setCardName2(e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-purple-300"
                  />
                </div>

                <div>
                  <Label htmlFor="card3" className="text-purple-200 text-sm">
                    세 번째 카드
                  </Label>
                  <Input
                    id="card3"
                    placeholder="예: 태양"
                    value={cardName3}
                    onChange={(e) => setCardName3(e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-purple-300"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={generateReading}
                  disabled={isLoading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {isLoading ? "생성 중..." : "리딩 생성"}
                </Button>
                <Button
                  onClick={clearForm}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  초기화
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 결과 및 예시 */}
          <div className="space-y-6">
            {/* 리딩 결과 */}
            {reading && (
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400" />
                    sw타로마스터 해석
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-white whitespace-pre-line leading-relaxed">
                    {reading}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* 질문 예시 */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-lg">질문 예시</CardTitle>
                <CardDescription className="text-purple-200">
                  이런 질문들을 참고해보세요
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {exampleQuestions.map((example, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                      onClick={() => setUserQuestion(example.text)}
                    >
                      <example.icon className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-white text-sm">{example.text}</p>
                        <span className="text-purple-300 text-xs">{example.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-purple-300 text-sm">
            𝒸𝒿𝓉 𝓉𝒶𝓇𝑜𝓉 since2025 • 전문적인 타로 해석
          </p>
        </div>
      </div>
    </div>
  );
}