// 다국어 번역 데이터
export const translations = {
  ko: {
    // 메인 화면
    appTitle: "ipunitaro.com",
    welcomeSubtitle: "신비로운 고양이 이푸니와 함께하는 타로 여행",
    startReading: "마법의 여행 시작하기",
    singleCardReading: "한 장 카드 리딩",
    cardGallery: "카드 갤러리 둘러보기",
    
    // 타로 리딩
    selectCards: "직감으로 4장의 카드를 선택해주세요",
    submitCards: "카드 제출하기",
    cardPositions: {
      past: "과거",
      present: "현재", 
      future: "미래",
      conclusion: "결론"
    },
    
    // 상황 선택
    situationSelect: "어떤 상황에 대해 알고 싶으신가요?",
    situations: {
      love: "연애",
      career: "직장/진로",
      health: "건강",
      money: "금전/재물",
      family: "가족/인간관계",
      study: "학업/성장",
      general: "일반운세",
      dreams: "꿈/영감"
    },
    
    // 공통
    loading: "로딩 중...",
    question: "질문",
    comprehensive: "종합 해석"
  },

  en: {
    // Main screen
    appTitle: "ipunitaro.com",
    welcomeSubtitle: "Mystical Tarot Journey with Cat Ipuni",
    startReading: "Start Magical Journey",
    singleCardReading: "Single Card Reading",
    cardGallery: "Explore Card Gallery",
    
    // Tarot reading
    selectCards: "Choose 4 cards with your intuition",
    submitCards: "Submit Cards",
    cardPositions: {
      past: "Past",
      present: "Present",
      future: "Future", 
      conclusion: "Conclusion"
    },
    
    // Situation selection
    situationSelect: "What situation would you like to know about?",
    situations: {
      love: "Love",
      career: "Career",
      health: "Health",
      money: "Money",
      family: "Relationships",
      study: "Growth",
      general: "General",
      dreams: "Dreams"
    },
    
    // Common
    loading: "Loading...",
    question: "Question",
    comprehensive: "Comprehensive Reading"
  },

  ja: {
    // メイン画面
    appTitle: "ipunitaro.com",
    welcomeSubtitle: "猫イプニとの神秘的なタロットの旅",
    startReading: "魔法の旅を始める",
    singleCardReading: "ワンカードリーディング",
    cardGallery: "カードギャラリーを見る",
    
    // タロットリーディング
    selectCards: "直感で4枚のカードを選んでください",
    submitCards: "カードを提出",
    cardPositions: {
      past: "過去",
      present: "現在",
      future: "未来",
      conclusion: "結論"
    },
    
    // 状況選択
    situationSelect: "どのような状況について知りたいですか？",
    situations: {
      love: "恋愛",
      career: "仕事/キャリア",
      health: "健康",
      money: "金運",
      family: "家族/人間関係", 
      study: "学習/成長",
      general: "全体運",
      dreams: "夢/インスピレーション"
    },
    
    // 共通
    loading: "読み込み中...",
    question: "質問",
    comprehensive: "総合解釈"
  },

  zh: {
    // 主界面
    appTitle: "ipunitaro.com", 
    welcomeSubtitle: "与神秘猫咪伊普尼的塔罗之旅",
    startReading: "开始魔法之旅",
    singleCardReading: "单卡占卜",
    cardGallery: "浏览卡牌画廊",
    
    // 塔罗占卜
    selectCards: "请凭直觉选择4张卡牌",
    submitCards: "提交卡牌",
    cardPositions: {
      past: "过去",
      present: "现在", 
      future: "未来",
      conclusion: "结论"
    },
    
    // 情况选择
    situationSelect: "您想了解哪种情况？",
    situations: {
      love: "恋爱",
      career: "事业",
      health: "健康",
      money: "财运",
      family: "家庭/人际关系",
      study: "学习/成长", 
      general: "综合运势",
      dreams: "梦想/灵感"
    },
    
    // 通用
    loading: "加载中...",
    question: "问题",
    comprehensive: "综合解读"
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.ko;