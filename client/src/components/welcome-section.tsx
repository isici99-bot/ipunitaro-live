import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Eye, Clock } from "lucide-react";
import { READING_SITUATIONS } from "@shared/schema";

interface WelcomeSectionProps {
  onStart: () => void;
}

export default function WelcomeSection({ onStart }: WelcomeSectionProps) {
  return (
    <div className="text-center py-16 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          className="ghibli-title text-5xl md:text-7xl font-bold mb-4 text-amber-700 glow-pulse"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Ipuni's Tarot World
        </motion.h1>
        
        <motion.h2 
          className="ghibli-text text-xl md:text-2xl text-amber-600 mb-6 font-medium"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          마법 같은 4장의 카드로 알아보는 당신의 이야기
        </motion.h2>
        
        <motion.p 
          className="ghibli-text text-amber-700/80 mb-8 max-w-2xl mx-auto leading-relaxed text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          따뜻한 바람이 불어오는 언덕에서, 신비로운 타로카드들이 당신을 기다리고 있어요.
          현재 상황, 장애물, 조언, 그리고 미래의 결과를 함께 확인해보세요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="mb-12"
        >
          <Button 
            onClick={onStart}
            className="ghibli-button text-white font-medium py-6 px-12 rounded-full text-xl shadow-lg border-0 ghibli-text relative overflow-hidden"
          >
            <span className="relative z-10">🌟 마법의 여행 시작하기 🌟</span>
          </Button>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {Object.entries(READING_SITUATIONS).map(([key, label], index) => (
            <Link key={key} href={`/?situation=${key}`}>
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + index * 0.1, ease: "easeOut" }}
                className="float-up"
                style={{ animationDelay: `${1.1 + index * 0.1}s` }}
              >
                <Button 
                  variant="outline" 
                  className="ghibli-text bg-white/80 border-2 border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300 hover:shadow-lg transition-all duration-300 px-6 py-3 rounded-full font-medium backdrop-blur-sm"
                >
                  {label}
                </Button>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.5 }}
        >
          <Link href="/gallery">
            <Card className="ghibli-card group hover:shadow-xl transition-all duration-500 cursor-pointer h-full border-2 border-amber-200/50 hover:border-amber-300 rounded-2xl">
              <CardContent className="p-8 text-center">
                <Eye className="h-10 w-10 text-emerald-600 mx-auto mb-4 group-hover:scale-110 transition-all duration-300 filter drop-shadow-sm gentle-bounce" />
                <h3 className="ghibli-text text-amber-700 font-bold mb-3 text-lg">카드 갤러리</h3>
                <p className="ghibli-text text-amber-600/80 text-sm leading-relaxed">
                  아름다운 타로 카드들의 세계로 떠나보세요
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/reading-history">
            <Card className="ghibli-card group hover:shadow-xl transition-all duration-500 cursor-pointer h-full border-2 border-sky-200/50 hover:border-sky-300 rounded-2xl">
              <CardContent className="p-8 text-center">
                <Clock className="h-10 w-10 text-sky-600 mx-auto mb-4 group-hover:scale-110 transition-all duration-300 filter drop-shadow-sm gentle-bounce" style={{ animationDelay: '0.5s' }} />
                <h3 className="ghibli-text text-amber-700 font-bold mb-3 text-lg">리딩 기록</h3>
                <p className="ghibli-text text-amber-600/80 text-sm leading-relaxed">
                  지나간 이야기들을 다시 만나보세요
                </p>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
