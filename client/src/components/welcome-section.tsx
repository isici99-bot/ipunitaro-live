import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, Moon } from "lucide-react";

interface WelcomeSectionProps {
  onStart: () => void;
}

export default function WelcomeSection({ onStart }: WelcomeSectionProps) {
  return (
    <section className="text-center mb-12">
      <motion.div 
        className="bg-gradient-to-br from-mystic-purple/30 to-royal-purple/20 rounded-3xl p-8 border border-purple-500/30 backdrop-blur-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="text-cosmic-gold text-4xl mb-4 inline-block"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Moon className="w-12 h-12" />
        </motion.div>
        
        <motion.h2 
          className="text-2xl md:text-3xl font-semibold mb-4 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          4장의 카드로 알아보는 당신의 운세
        </motion.h2>
        
        <motion.p 
          className="text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          한국 소울타로협회의 전통적인 해석법을 바탕으로 4장의 타로카드를 뽑아 
          현재 상황, 장애물, 조언, 그리고 미래의 결과를 알아보세요.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            onClick={onStart}
            className="bg-gradient-to-r from-cosmic-gold to-warm-amber text-mystic-purple px-8 py-3 text-lg font-semibold hover:from-warm-amber hover:to-cosmic-gold transition-all duration-300 shadow-lg"
            size="lg"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            타로 리딩 시작하기
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
