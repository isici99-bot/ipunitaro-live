import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CreditTransaction, User } from "@shared/schema";
import { useLanguage } from "@/hooks/useLanguage";
import { ArrowUpCircle, ArrowDownCircle, Coins, Calendar, Home } from "lucide-react";

interface CreditHistoryProps {}

const CreditHistory: React.FC<CreditHistoryProps> = () => {
  const { t, language } = useLanguage();

  // Fetch credit transactions
  const { data: transactions, isLoading } = useQuery<CreditTransaction[]>({
    queryKey: ['/api/credits/history'],
  });

  // Fetch current user credits
  const { data: userData } = useQuery<User>({
    queryKey: ['/api/user/credits'],
  });

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === 'ko' ? 'ko-KR' : language === 'ja' ? 'ja-JP' : language === 'zh' ? 'zh-CN' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  const getTransactionLabel = (type: string) => {
    if (type === 'charge') {
      return language === 'en' ? 'Reading Purchase' :
             language === 'ja' ? 'リーディング購入' :
             language === 'zh' ? '购买' : '리딩 구매';
    } else {
      return language === 'en' ? 'Tarot Reading' :
             language === 'ja' ? 'タロットリーディング' :
             language === 'zh' ? '塔罗占卜' : '타로 리딩';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
        <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <button
                data-testid="button-home"
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors"
              >
                <Home className="w-5 h-5" />
                <span className="font-medium">
                  {language === 'en' ? 'Home' :
                   language === 'ja' ? 'ホーム' :
                   language === 'zh' ? '首页' : '홈으로'}
                </span>
              </button>
            </Link>
          </div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 ghibli-title">
                {language === 'en' ? 'Purchase History' :
                 language === 'ja' ? '購入履歴' :
                 language === 'zh' ? '购买记录' : '구매 내역'}
              </h1>
              <p className="text-gray-600 mt-2">
                {language === 'en' ? 'View your purchases and remaining readings' :
                 language === 'ja' ? '購入履歴と残り利用回数を表示' :
                 language === 'zh' ? '查看购买记录和剩余次数' : '구매 내역 및 남은 이용 횟수 확인'}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <div className="flex items-center justify-end gap-2 text-gray-600 text-sm mb-1 whitespace-nowrap">
                <Coins className="w-4 h-4" />
                <span>
                  {language === 'en' ? 'Current Balance' :
                   language === 'ja' ? '現在の残高' :
                   language === 'zh' ? '当前余额' : '현재 잔액'}
                </span>
              </div>
              <div className="text-3xl font-bold text-purple-600">
                {userData?.credits || 0}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Transaction List */}
        <div className="space-y-4">
          {transactions && transactions.length > 0 ? (
            transactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      transaction.type === 'charge' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {transaction.type === 'charge' ? (
                        <ArrowUpCircle className="w-6 h-6" />
                      ) : (
                        <ArrowDownCircle className="w-6 h-6" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {getTransactionLabel(transaction.type)}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {transaction.description || transaction.packageCode || '-'}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                        <Calendar className="w-3 h-3" />
                        {transaction.createdAt && formatDate(transaction.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xl font-bold ${
                      transaction.type === 'charge' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {transaction.type === 'charge' ? '+' : '-'}{transaction.amount}
                    </div>
                    <div className="text-sm text-gray-500 mt-1 whitespace-nowrap">
                      {language === 'en' ? 'Balance' :
                       language === 'ja' ? '残高' :
                       language === 'zh' ? '余额' : '잔액'}: {transaction.balanceAfter}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-md p-12 text-center"
            >
              <Coins className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {language === 'en' ? 'No transactions yet' :
                 language === 'ja' ? '取引履歴がありません' :
                 language === 'zh' ? '暂无交易记录' : '거래 내역이 없습니다'}
              </h3>
              <p className="text-gray-500">
                {language === 'en' ? 'Purchase a reading to get started' :
                 language === 'ja' ? 'リーディングを購入して始めましょう' :
                 language === 'zh' ? '购买占卜次数，开始塔罗之旅' : '리딩 이용권을 구매하고 타로 리딩을 시작해보세요'}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreditHistory;
