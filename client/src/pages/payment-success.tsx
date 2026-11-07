import * as React from "react";
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Gift, Sparkles } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

const PaymentSuccess = () => {
  const [, setLocation] = useLocation();
  const { t, language } = useLanguage();
  const [showAnimation, setShowAnimation] = React.useState(false);

  React.useEffect(() => {
    // 결제 완료 애니메이션 시작
    setShowAnimation(true);
    
    // 크레딧 정보를 localStorage에서 가져와서 사용자 계정에 추가
    const completedPayment = localStorage.getItem('completed_payment');
    if (completedPayment) {
      try {
        const paymentInfo = JSON.parse(completedPayment);
        
        // 기존 크레딧 정보 가져오기
        const existingCredits = JSON.parse(localStorage.getItem('subscription_status') || '{}');
        
        // 크레딧 추가
        const updatedCredits = {
          ...existingCredits,
          credits: (existingCredits.credits || 0) + (paymentInfo.credits || 1),
          lastPurchase: new Date().toISOString(),
          purchaseHistory: [
            ...(existingCredits.purchaseHistory || []),
            {
              date: new Date().toISOString(),
              method: paymentInfo.method,
              amount: paymentInfo.amount,
              currency: paymentInfo.currency,
              credits: paymentInfo.credits || 1,
              transactionId: paymentInfo.transactionId
            }
          ]
        };
        
        localStorage.setItem('subscription_status', JSON.stringify(updatedCredits));
        localStorage.removeItem('completed_payment');
        
        console.log('💳 결제 완료, 크레딧 추가:', updatedCredits);
        
      } catch (error) {
        console.error('결제 정보 처리 오류:', error);
      }
    }
  }, []);

  const getSuccessMessage = () => {
    switch (language) {
      case 'en':
        return {
          title: "Payment Successful! 🎉",
          subtitle: "Your purchase has been completed successfully",
          description: "Your one-time tarot reading is ready to use.",
          button: "Start Reading Tarot",
          thankYou: "Thank you for choosing our service!"
        };
      case 'ja':
        return {
          title: "決済完了！🎉",
          subtitle: "ご購入が正常に完了しました",
          description: "タロットリーディング1回をご利用いただけます。",
          button: "タロット占いを始める",
          thankYou: "サービスをご利用いただきありがとうございます！"
        };
      case 'zh':
        return {
          title: "支付成功！🎉",
          subtitle: "您的购买已成功完成",
          description: "您现在可以使用一次塔罗占卜。",
          button: "开始塔罗占卜",
          thankYou: "感谢您选择我们的服务！"
        };
      default:
        return {
          title: "결제 완료! 🎉",
          subtitle: "구매가 성공적으로 완료되었습니다",
          description: "타로 리딩 1회를 이용하실 수 있습니다.",
          button: "타로 리딩 시작하기",
          thankYou: "저희 서비스를 선택해 주셔서 감사합니다!"
        };
    }
  };

  const messages = getSuccessMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center"
      >
        {/* 성공 아이콘 */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: showAnimation ? 1.2 : 1 }}
          transition={{ delay: 0.3, duration: 0.4, type: "spring" }}
          className="mb-6"
        >
          <div className="relative mx-auto w-20 h-20">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute -top-2 -right-2"
            >
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </motion.div>
          </div>
        </motion.div>

        {/* 제목 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-2xl font-bold text-gray-800 mb-2 ghibli-title"
        >
          {messages.title}
        </motion.h1>

        {/* 부제목 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-gray-600 mb-4 ghibli-text"
        >
          {messages.subtitle}
        </motion.p>

        {/* 설명 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-gray-500 mb-8 leading-relaxed"
        >
          {messages.description}
        </motion.p>

        {/* 특별 혜택 박스 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-4 mb-6"
        >
          <div className="flex items-center justify-center mb-2">
            <Gift className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-green-700 font-semibold ghibli-text">
              {language === 'en' ? 'Special Bonus' :
               language === 'ja' ? '特別ボーナス' :
               language === 'zh' ? '特别奖励' : '특별 혜택'}
            </span>
          </div>
          <p className="text-sm text-green-600">
            {language === 'en' ? 'Premium AI interpretation included!' :
             language === 'ja' ? 'プレミアムAI解釈が含まれています！' :
             language === 'zh' ? '包含高级AI解读！' : '프리미엄 AI 해석이 포함되어 있습니다!'}
          </p>
        </motion.div>

        {/* 액션 버튼 */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setLocation("/?startReading=1")}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        >
          <span className="mr-2">{messages.button}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* 감사 메시지 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xs text-gray-400 mt-6"
        >
          {messages.thankYou}
        </motion.p>
      </motion.div>

      {/* 배경 장식 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            transition={{
              duration: 3,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 3
            }}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
            }}
          >
            {['🎉', '✨', '🌟', '💫', '🎊'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PaymentSuccess;