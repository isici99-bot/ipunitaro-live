import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface QuestionInputProps {
  onSubmit: (question: string, situation: string) => void;
}

export default function QuestionInput({ onSubmit }: QuestionInputProps) {
  const [question, setQuestion] = useState("");
  const [selectedSituation, setSelectedSituation] = useState("");

  const situations = [
    { id: "love", name: "연애", icon: "💕", color: "bg-pink-100 border-pink-300 text-pink-700" },
    { id: "career", name: "직장/진로", icon: "💼", color: "bg-blue-100 border-blue-300 text-blue-700" },
    { id: "money", name: "금전/재물", icon: "💰", color: "bg-green-100 border-green-300 text-green-700" },
    { id: "relationships", name: "가족/인간관계", icon: "👨‍👩‍👧‍👦", color: "bg-purple-100 border-purple-300 text-purple-700" },
    { id: "growth", name: "학업/성장", icon: "📚", color: "bg-indigo-100 border-indigo-300 text-indigo-700" },
    { id: "general", name: "일반운세", icon: "🌟", color: "bg-amber-100 border-amber-300 text-amber-700" }
  ];

  const handleSubmit = () => {
    const finalQuestion = question.trim() || "";
    const finalSituation = selectedSituation || "general";
    onSubmit(finalQuestion, finalSituation);
  };

  const handleSituationSelect = (situationId: string) => {
    setSelectedSituation(situationId);
    // 상황 선택 시 바로 진행
    const finalQuestion = question.trim() || "";
    onSubmit(finalQuestion, situationId);
  };

  return (
    <motion.div 
      className="max-w-2xl mx-auto p-8 ghibli-card paper-texture"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="ghibli-title text-3xl mb-6 text-center text-amber-700">
        ✨ 질문을 입력해주세요 ✨
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="ghibli-text block mb-2 text-amber-700">
            궁금한 것이 있으시면 자유롭게 질문해주세요 (선택사항)
          </label>
          <Textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="예: 새로운 직장으로 이직하는 것이 좋을까요?"
            className="w-full ghibli-text border-amber-200 focus:border-amber-400"
            rows={3}
          />
        </div>

        {question.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Button
              onClick={handleSubmit}
              className="ghibli-button px-8 py-3"
            >
              질문하기 🔮
            </Button>
          </motion.div>
        )}

        <div className="text-center my-8">
          <div className="ghibli-text text-amber-600 mb-4">
            또는 상황별 타로 리딩을 선택하세요
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {situations.map((situation) => (
            <motion.button
              key={situation.id}
              onClick={() => handleSituationSelect(situation.id)}
              className={`p-4 rounded-xl border-2 ${situation.color} hover:scale-105 transition-transform ghibli-card`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-2xl mb-2">{situation.icon}</div>
              <div className="ghibli-text font-medium">{situation.name}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}