// 타로 카드 다국어 번역 데이터
export interface CardTranslation {
  ko: { name: string; meaning: string; keywords: string[] };
  en: { name: string; meaning: string; keywords: string[] };
  ja: { name: string; meaning: string; keywords: string[] };
  zh: { name: string; meaning: string; keywords: string[] };
}

// 카드 포지션 다국어 번역
export const POSITION_TRANSLATIONS = {
  ko: { past: '과거', present: '현재', future: '미래', conclusion: '결론' },
  en: { past: 'Past', present: 'Present', future: 'Future', conclusion: 'Conclusion' },
  ja: { past: '過去', present: '現在', future: '未来', conclusion: '結論' },
  zh: { past: '过去', present: '现在', future: '未来', conclusion: '结论' }
};

// 모든 타로 카드들의 다국어 번역 데이터
export const CARD_TRANSLATIONS: Record<string, CardTranslation> = {
  "The Fool": {
    ko: { name: "바보", meaning: "새로운 시작과 모험, 순수함과 자유로운 영혼", keywords: ["새로운 시작", "모험", "순수함", "자유"] },
    en: { name: "The Fool", meaning: "New beginnings and adventure, innocence and free spirit", keywords: ["new beginning", "adventure", "innocence", "freedom"] },
    ja: { name: "愚者", meaning: "新しい始まりと冒険、純粋さと自由な精神", keywords: ["新しい始まり", "冒険", "純粋さ", "自由"] },
    zh: { name: "愚人", meaning: "新的开始和冒险，纯真和自由精神", keywords: ["新开始", "冒险", "纯真", "自由"] }
  },
  "The Magician": {
    ko: { name: "마법사", meaning: "의지력과 창조력, 자신감과 행동력", keywords: ["의지력", "창조", "자신감", "행동"] },
    en: { name: "The Magician", meaning: "Willpower and creativity, confidence and action", keywords: ["willpower", "creativity", "confidence", "action"] },
    ja: { name: "魔術師", meaning: "意志力と創造力、自信と行動力", keywords: ["意志力", "創造", "自信", "行動"] },
    zh: { name: "魔法师", meaning: "意志力和创造力，自信和行动力", keywords: ["意志力", "创造", "自信", "行动"] }
  },
  "High Priestess": {
    ko: { name: "여사제", meaning: "직관과 내면의 지혜, 신비로운 힘", keywords: ["직감", "신비", "내면", "지혜"] },
    en: { name: "High Priestess", meaning: "Intuition and inner wisdom, mystical power", keywords: ["intuition", "mystery", "inner wisdom", "psychic"] },
    ja: { name: "女教皇", meaning: "直感と内なる知恵、神秘的な力", keywords: ["直感", "神秘", "内なる知恵", "霊感"] },
    zh: { name: "女祭司", meaning: "直觉和内在智慧，神秘力量", keywords: ["直觉", "神秘", "内在智慧", "灵性"] }
  },
  "The Empress": {
    ko: { name: "여황제", meaning: "풍요와 창조력, 어머니의 사랑", keywords: ["풍요", "창조", "모성", "자연"] },
    en: { name: "The Empress", meaning: "Abundance and creativity, motherly love", keywords: ["abundance", "creativity", "motherhood", "nature"] },
    ja: { name: "女帝", meaning: "豊かさと創造力、母性愛", keywords: ["豊かさ", "創造", "母性", "自然"] },
    zh: { name: "皇后", meaning: "丰盛和创造力，母爱", keywords: ["丰盛", "创造", "母性", "自然"] }
  },
  "The Emperor": {
    ko: { name: "황제", meaning: "권위와 안정, 리더십과 질서", keywords: ["권위", "안정", "리더십", "질서"] },
    en: { name: "The Emperor", meaning: "Authority and stability, leadership and order", keywords: ["authority", "stability", "leadership", "order"] },
    ja: { name: "皇帝", meaning: "権威と安定、リーダーシップと秩序", keywords: ["権威", "安定", "リーダーシップ", "秩序"] },
    zh: { name: "皇帝", meaning: "权威和稳定，领导力和秩序", keywords: ["权威", "稳定", "领导力", "秩序"] }
  },
  "The Hierophant": {
    ko: { name: "교황", meaning: "전통과 영성, 지식의 전수", keywords: ["전통", "영성", "지식", "가르침"] },
    en: { name: "The Hierophant", meaning: "Tradition and spirituality, transmission of knowledge", keywords: ["tradition", "spirituality", "knowledge", "teaching"] },
    ja: { name: "法王", meaning: "伝統と霊性、知識の伝授", keywords: ["伝統", "霊性", "知識", "教え"] },
    zh: { name: "教皇", meaning: "传统和灵性，知识传承", keywords: ["传统", "灵性", "知识", "教导"] }
  },
  "The Lovers": {
    ko: { name: "연인", meaning: "사랑과 선택, 조화와 결합", keywords: ["사랑", "선택", "조화", "결합"] },
    en: { name: "The Lovers", meaning: "Love and choice, harmony and union", keywords: ["love", "choice", "harmony", "union"] },
    ja: { name: "恋人", meaning: "愛と選択、調和と結合", keywords: ["愛", "選択", "調和", "結合"] },
    zh: { name: "恋人", meaning: "爱情和选择，和谐与结合", keywords: ["爱情", "选择", "和谐", "结合"] }
  },
  "The Chariot": {
    ko: { name: "전차", meaning: "의지력과 승리, 방향성과 통제", keywords: ["의지", "승리", "방향", "통제"] },
    en: { name: "The Chariot", meaning: "Willpower and victory, direction and control", keywords: ["willpower", "victory", "direction", "control"] },
    ja: { name: "戦車", meaning: "意志力と勝利、方向性と統制", keywords: ["意志", "勝利", "方向", "統制"] },
    zh: { name: "战车", meaning: "意志力和胜利，方向和控制", keywords: ["意志", "胜利", "方向", "控制"] }
  },
  "Strength": {
    ko: { name: "힘", meaning: "내면의 힘과 용기, 인내와 자제", keywords: ["내면의 힘", "용기", "인내", "자제"] },
    en: { name: "Strength", meaning: "Inner strength and courage, patience and self-control", keywords: ["inner strength", "courage", "patience", "self-control"] },
    ja: { name: "力", meaning: "内なる力と勇気、忍耐と自制", keywords: ["内なる力", "勇気", "忍耐", "自制"] },
    zh: { name: "力量", meaning: "内在力量和勇气，耐心和自制", keywords: ["内在力量", "勇气", "耐心", "自制"] }
  },
  "The Hermit": {
    ko: { name: "은둔자", meaning: "내면 성찰과 지혜, 영적 탐구", keywords: ["성찰", "지혜", "영적 탐구", "고독"] },
    en: { name: "The Hermit", meaning: "Inner reflection and wisdom, spiritual seeking", keywords: ["reflection", "wisdom", "spiritual seeking", "solitude"] },
    ja: { name: "隠者", meaning: "内省と知恵、霊的探求", keywords: ["内省", "知恵", "霊的探求", "孤独"] },
    zh: { name: "隐士", meaning: "内省和智慧，精神追求", keywords: ["内省", "智慧", "精神追求", "孤独"] }
  },
  "Wheel of Fortune": {
    ko: { name: "운명의 수레바퀴", meaning: "운명과 변화, 순환과 기회", keywords: ["운명", "변화", "순환", "기회"] },
    en: { name: "Wheel of Fortune", meaning: "Fate and change, cycles and opportunity", keywords: ["fate", "change", "cycles", "opportunity"] },
    ja: { name: "運命の輪", meaning: "運命と変化、循環と機会", keywords: ["運命", "変化", "循環", "機会"] },
    zh: { name: "命运之轮", meaning: "命运和变化，循环和机会", keywords: ["命运", "变化", "循环", "机会"] }
  },
  "Justice": {
    ko: { name: "정의", meaning: "공정함과 균형, 진실과 판단", keywords: ["공정", "균형", "진실", "판단"] },
    en: { name: "Justice", meaning: "Fairness and balance, truth and judgment", keywords: ["fairness", "balance", "truth", "judgment"] },
    ja: { name: "正義", meaning: "公正さとバランス、真実と判断", keywords: ["公正", "バランス", "真実", "判断"] },
    zh: { name: "正义", meaning: "公正和平衡，真理和判断", keywords: ["公正", "平衡", "真理", "判断"] }
  },
  "The Hanged Man": {
    ko: { name: "매달린 남자", meaning: "희생과 관점의 전환, 인내와 깨달음", keywords: ["희생", "관점 전환", "인내", "깨달음"] },
    en: { name: "The Hanged Man", meaning: "Sacrifice and perspective shift, patience and enlightenment", keywords: ["sacrifice", "perspective", "patience", "enlightenment"] },
    ja: { name: "吊された男", meaning: "犠牲と視点の転換、忍耐と悟り", keywords: ["犠牲", "視点転換", "忍耐", "悟り"] },
    zh: { name: "倒吊人", meaning: "牺牲和视角转换，耐心和启发", keywords: ["牺牲", "视角转换", "耐心", "启发"] }
  },
  "Death": {
    ko: { name: "죽음", meaning: "변화와 재생, 끝과 새로운 시작", keywords: ["변화", "재생", "변환", "새로운 시작"] },
    en: { name: "Death", meaning: "Change and rebirth, endings and new beginnings", keywords: ["change", "rebirth", "transformation", "new beginning"] },
    ja: { name: "死神", meaning: "変化と再生、終わりと新しい始まり", keywords: ["変化", "再生", "変換", "新しい始まり"] },
    zh: { name: "死神", meaning: "变化和重生，结束和新开始", keywords: ["变化", "重生", "转变", "新开始"] }
  },
  "Temperance": {
    ko: { name: "절제", meaning: "조화와 균형, 절제와 치유", keywords: ["조화", "균형", "절제", "치유"] },
    en: { name: "Temperance", meaning: "Harmony and balance, moderation and healing", keywords: ["harmony", "balance", "moderation", "healing"] },
    ja: { name: "節制", meaning: "調和とバランス、節制と癒し", keywords: ["調和", "バランス", "節制", "癒し"] },
    zh: { name: "节制", meaning: "和谐与平衡，适度和治愈", keywords: ["和谐", "平衡", "适度", "治愈"] }
  },
  "The Devil": {
    ko: { name: "악마", meaning: "유혹과 속박, 물질적 욕망", keywords: ["유혹", "속박", "욕망", "중독"] },
    en: { name: "The Devil", meaning: "Temptation and bondage, material desires", keywords: ["temptation", "bondage", "desire", "addiction"] },
    ja: { name: "悪魔", meaning: "誘惑と束縛、物質的欲望", keywords: ["誘惑", "束縛", "欲望", "中毒"] },
    zh: { name: "魔鬼", meaning: "诱惑和束缚，物质欲望", keywords: ["诱惑", "束缚", "欲望", "成瘾"] }
  },
  "The Tower": {
    ko: { name: "탑", meaning: "급작스러운 변화, 파괴와 각성", keywords: ["급변", "파괴", "각성", "해방"] },
    en: { name: "The Tower", meaning: "Sudden change, destruction and awakening", keywords: ["sudden change", "destruction", "awakening", "liberation"] },
    ja: { name: "塔", meaning: "突然の変化、破壊と覚醒", keywords: ["突然の変化", "破壊", "覚醒", "解放"] },
    zh: { name: "高塔", meaning: "突然变化，破坏和觉醒", keywords: ["突然变化", "破坏", "觉醒", "解放"] }
  },
  "The Star": {
    ko: { name: "별", meaning: "희망과 영감, 치유와 재생", keywords: ["희망", "영감", "치유", "재생"] },
    en: { name: "The Star", meaning: "Hope and inspiration, healing and renewal", keywords: ["hope", "inspiration", "healing", "renewal"] },
    ja: { name: "星", meaning: "希望とインスピレーション、癒しと再生", keywords: ["希望", "インスピレーション", "癒し", "再生"] },
    zh: { name: "星星", meaning: "希望和灵感，治愈和更新", keywords: ["希望", "灵感", "治愈", "更新"] }
  },
  "The Moon": {
    ko: { name: "달", meaning: "환상과 무의식, 직관과 꿈", keywords: ["환상", "무의식", "직관", "꿈"] },
    en: { name: "The Moon", meaning: "Illusion and unconscious, intuition and dreams", keywords: ["illusion", "unconscious", "intuition", "dreams"] },
    ja: { name: "月", meaning: "幻想と無意識、直感と夢", keywords: ["幻想", "無意識", "直感", "夢"] },
    zh: { name: "月亮", meaning: "幻象和无意识，直觉和梦境", keywords: ["幻象", "无意识", "直觉", "梦境"] }
  },
  "The Sun": {
    ko: { name: "태양", meaning: "기쁨과 성공, 활력과 생명력", keywords: ["기쁨", "성공", "활력", "생명력"] },
    en: { name: "The Sun", meaning: "Joy and success, vitality and life force", keywords: ["joy", "success", "vitality", "life force"] },
    ja: { name: "太陽", meaning: "喜びと成功、活力と生命力", keywords: ["喜び", "成功", "活力", "生命力"] },
    zh: { name: "太阳", meaning: "喜悦和成功，活力和生命力", keywords: ["喜悦", "成功", "活力", "生命力"] }
  },
  "Judgement": {
    ko: { name: "심판", meaning: "재생과 각성, 용서와 화해", keywords: ["재생", "각성", "용서", "화해"] },
    en: { name: "Judgement", meaning: "Rebirth and awakening, forgiveness and reconciliation", keywords: ["rebirth", "awakening", "forgiveness", "reconciliation"] },
    ja: { name: "審判", meaning: "再生と覚醒、許しと和解", keywords: ["再生", "覚醒", "許し", "和解"] },
    zh: { name: "审判", meaning: "重生和觉醒，宽恕和和解", keywords: ["重生", "觉醒", "宽恕", "和解"] }
  },
  "The World": {
    ko: { name: "세계", meaning: "완성과 성취, 통합과 여행의 끝", keywords: ["완성", "성취", "통합", "성공"] },
    en: { name: "The World", meaning: "Completion and achievement, integration and journey's end", keywords: ["completion", "achievement", "integration", "success"] },
    ja: { name: "世界", meaning: "完成と達成、統合と旅の終わり", keywords: ["完成", "達成", "統合", "成功"] },
    zh: { name: "世界", meaning: "完成和成就，整合和旅程的终点", keywords: ["完成", "成就", "整合", "成功"] }
  },
  // Minor Arcana - Cups 추가
  "Ace of Cups": {
    ko: { name: "컵의 에이스", meaning: "새로운 감정과 사랑의 시작", keywords: ["새로운 사랑", "감정", "직감", "영감"] },
    en: { name: "Ace of Cups", meaning: "New emotions and beginning of love", keywords: ["new love", "emotions", "intuition", "inspiration"] },
    ja: { name: "カップのエース", meaning: "新しい感情と愛の始まり", keywords: ["新しい愛", "感情", "直感", "インスピレーション"] },
    zh: { name: "圣杯王牌", meaning: "新情感和爱的开始", keywords: ["新爱情", "情感", "直觉", "灵感"] }
  },
  "Two of Cups": {
    ko: { name: "컵의 2", meaning: "상호 간의 사랑과 파트너십", keywords: ["사랑", "파트너십", "화합", "연결"] },
    en: { name: "Two of Cups", meaning: "Mutual love and partnership", keywords: ["love", "partnership", "harmony", "connection"] },
    ja: { name: "カップの2", meaning: "相互の愛とパートナーシップ", keywords: ["愛", "パートナーシップ", "調和", "つながり"] },
    zh: { name: "圣杯二", meaning: "相互的爱和伙伴关系", keywords: ["爱情", "伙伴关系", "和谐", "连接"] }
  }
};

// 언어별 카드 정보 가져오기 함수
export function getCardTranslation(cardName: string, language: string): CardTranslation[keyof CardTranslation] {
  const lang = language as keyof CardTranslation;
  const translation = CARD_TRANSLATIONS[cardName];
  
  if (translation && translation[lang]) {
    return translation[lang];
  }
  
  // 폴백: 기본 한국어 반환
  return translation?.ko || { 
    name: cardName, 
    meaning: "카드의 의미를 찾을 수 없습니다", 
    keywords: ["미지"] 
  };
}

// 포지션 이름 번역 함수
export function getPositionName(position: string, language: string): string {
  const lang = language as keyof typeof POSITION_TRANSLATIONS;
  const translations = POSITION_TRANSLATIONS[lang] || POSITION_TRANSLATIONS.ko;
  
  // 영어 포지션을 한국어로 매핑
  const positionMap: Record<string, keyof typeof translations> = {
    'past': 'past',
    'present': 'present', 
    'future': 'future',
    'conclusion': 'conclusion',
    '과거': 'past',
    '현재': 'present',
    '미래': 'future', 
    '결론': 'conclusion'
  };
  
  const mappedPosition = positionMap[position] || 'present';
  return translations[mappedPosition];
}