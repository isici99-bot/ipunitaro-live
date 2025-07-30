import { motion } from "framer-motion";

interface WelcomeSectionProps {
  onStart: () => void;
}

export default function WelcomeSection({ onStart }: WelcomeSectionProps) {
  return (
    <motion.div 
      className="text-center py-16 px-8 ghibli-card paper-texture watercolor-bg max-w-4xl mx-auto relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* 마법 입자들 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-10 left-10 text-2xl"
          animate={{ y: [-10, -110], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0 }}
        >
          🌸
        </motion.div>
        <motion.div 
          className="absolute top-20 right-16 text-xl"
          animate={{ y: [-10, -110], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        >
          🍃
        </motion.div>
        <motion.div 
          className="absolute top-32 left-1/3 text-lg"
          animate={{ y: [-10, -110], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          ✨
        </motion.div>
        <motion.div 
          className="absolute top-16 right-1/3 text-xl"
          animate={{ y: [-10, -110], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        >
          🌟
        </motion.div>
        <motion.div 
          className="absolute top-40 right-20 text-lg"
          animate={{ y: [-10, -110], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 2 }}
        >
          🦋
        </motion.div>
      </div>
      
      <motion.div 
        className="mb-8"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <h1 className="ghibli-title text-5xl md:text-6xl mb-4">
          ipunitaro.com
        </h1>
        
        <h2 className="ghibli-serif text-2xl md:text-3xl mb-6 text-amber-700">
          이푸니타로에 오신 것을 환영합니다!
        </h2>
      </motion.div>
      
      <p className="ghibli-text text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto">
        신비로운 타로 카드의 세계로 여행을 떠나보세요.<br/>
        마법 같은 고양이들이 당신의 운명을 안내해드립니다.
      </p>
      
      <motion.button
        onClick={onStart}
        className="ghibli-button text-xl px-8 py-4"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          boxShadow: [
            "0 0 20px rgba(255, 215, 0, 0.5)", 
            "0 0 40px rgba(255, 215, 0, 0.8)", 
            "0 0 20px rgba(255, 215, 0, 0.5)"
          ] 
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🔮 마법의 여행 시작하기 🔮
      </motion.button>
    </motion.div>
  );
}