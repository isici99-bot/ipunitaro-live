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
  },
  "Three of Cups": {
    ko: { name: "컵의 3", meaning: "우정과 축하, 공동체", keywords: ["우정", "축하", "공동체", "기쁨"] },
    en: { name: "Three of Cups", meaning: "Friendship and celebration, community", keywords: ["friendship", "celebration", "community", "joy"] },
    ja: { name: "カップの3", meaning: "友情と祝賀、コミュニティ", keywords: ["友情", "祝賀", "コミュニティ", "喜び"] },
    zh: { name: "圣杯三", meaning: "友谊和庆祝，社区", keywords: ["友谊", "庆祝", "社区", "喜悦"] }
  },
  "Four of Cups": {
    ko: { name: "컵의 4", meaning: "무관심과 침체, 새로운 기회", keywords: ["무관심", "침체", "기회", "성찰"] },
    en: { name: "Four of Cups", meaning: "Apathy and stagnation, new opportunity", keywords: ["apathy", "stagnation", "opportunity", "contemplation"] },
    ja: { name: "カップの4", meaning: "無関心と停滞、新しい機会", keywords: ["無関心", "停滞", "機会", "瞑想"] },
    zh: { name: "圣杯四", meaning: "冷漠和停滞，新机会", keywords: ["冷漠", "停滞", "机会", "沉思"] }
  },
  "Five of Cups": {
    ko: { name: "컵의 5", meaning: "상실과 슬픔, 후회", keywords: ["상실", "슬픔", "후회", "실망"] },
    en: { name: "Five of Cups", meaning: "Loss and grief, regret", keywords: ["loss", "grief", "regret", "disappointment"] },
    ja: { name: "カップの5", meaning: "喪失と悲しみ、後悔", keywords: ["喪失", "悲しみ", "後悔", "失望"] },
    zh: { name: "圣杯五", meaning: "失落和悲伤，后悔", keywords: ["失落", "悲伤", "后悔", "失望"] }
  },
  "Six of Cups": {
    ko: { name: "컵의 6", meaning: "향수와 추억, 순수함", keywords: ["향수", "추억", "순수함", "어린시절"] },
    en: { name: "Six of Cups", meaning: "Nostalgia and memories, innocence", keywords: ["nostalgia", "memories", "innocence", "childhood"] },
    ja: { name: "カップの6", meaning: "郷愁と思い出、純真さ", keywords: ["郷愁", "思い出", "純真さ", "幼少期"] },
    zh: { name: "圣杯六", meaning: "怀旧和回忆，纯真", keywords: ["怀旧", "回忆", "纯真", "童年"] }
  },
  "Seven of Cups": {
    ko: { name: "컵의 7", meaning: "환상과 선택, 미혹", keywords: ["환상", "선택", "미혹", "혼란"] },
    en: { name: "Seven of Cups", meaning: "Illusion and choice, temptation", keywords: ["illusion", "choice", "temptation", "confusion"] },
    ja: { name: "カップの7", meaning: "幻想と選択、誘惑", keywords: ["幻想", "選択", "誘惑", "混乱"] },
    zh: { name: "圣杯七", meaning: "幻想和选择，诱惑", keywords: ["幻想", "选择", "诱惑", "困惑"] }
  },
  "Eight of Cups": {
    ko: { name: "컵의 8", meaning: "포기와 떠남, 새로운 여행", keywords: ["포기", "떠남", "여행", "성장"] },
    en: { name: "Eight of Cups", meaning: "Abandonment and departure, new journey", keywords: ["abandonment", "departure", "journey", "growth"] },
    ja: { name: "カップの8", meaning: "放棄と出発、新しい旅", keywords: ["放棄", "出発", "旅", "成長"] },
    zh: { name: "圣杯八", meaning: "放弃和离开，新旅程", keywords: ["放弃", "离开", "旅程", "成长"] }
  },
  "Nine of Cups": {
    ko: { name: "컵의 9", meaning: "만족과 성취, 소원 성취", keywords: ["만족", "성취", "소원", "행복"] },
    en: { name: "Nine of Cups", meaning: "Satisfaction and fulfillment, wish fulfillment", keywords: ["satisfaction", "fulfillment", "wish", "happiness"] },
    ja: { name: "カップの9", meaning: "満足と達成、願いの実現", keywords: ["満足", "達成", "願い", "幸せ"] },
    zh: { name: "圣杯九", meaning: "满足和成就，愿望实现", keywords: ["满足", "成就", "愿望", "幸福"] }
  },
  "Ten of Cups": {
    ko: { name: "컵의 10", meaning: "가족의 행복과 완성", keywords: ["가족", "행복", "완성", "조화"] },
    en: { name: "Ten of Cups", meaning: "Family happiness and completion", keywords: ["family", "happiness", "completion", "harmony"] },
    ja: { name: "カップの10", meaning: "家族の幸せと完成", keywords: ["家族", "幸せ", "完成", "調和"] },
    zh: { name: "圣杯十", meaning: "家庭幸福和圆满", keywords: ["家庭", "幸福", "圆满", "和谐"] }
  },
  "Page of Cups": {
    ko: { name: "컵의 시종", meaning: "감정적 메시지와 직관적 통찰", keywords: ["직감", "메시지", "감정", "영감"] },
    en: { name: "Page of Cups", meaning: "Emotional messages and intuitive insights", keywords: ["intuition", "message", "emotion", "inspiration"] },
    ja: { name: "カップのペイジ", meaning: "感情的なメッセージと直感的な洞察", keywords: ["直感", "メッセージ", "感情", "インスピレーション"] },
    zh: { name: "圣杯侍从", meaning: "情感信息和直觉洞察", keywords: ["直觉", "信息", "情感", "灵感"] }
  },
  "Knight of Cups": {
    ko: { name: "컵의 기사", meaning: "감정의 추구와 로맨틱한 행동", keywords: ["로맨스", "추구", "감정", "행동"] },
    en: { name: "Knight of Cups", meaning: "Pursuit of emotions and romantic action", keywords: ["romance", "pursuit", "emotion", "action"] },
    ja: { name: "カップのナイト", meaning: "感情の追求とロマンティックな行動", keywords: ["ロマンス", "追求", "感情", "行動"] },
    zh: { name: "圣杯骑士", meaning: "情感的追求和浪漫行动", keywords: ["浪漫", "追求", "情感", "行动"] }
  },
  "Queen of Cups": {
    ko: { name: "컵의 여왕", meaning: "감정적 지혜와 직관적 이해", keywords: ["직감", "지혜", "감정", "이해"] },
    en: { name: "Queen of Cups", meaning: "Emotional wisdom and intuitive understanding", keywords: ["intuition", "wisdom", "emotion", "understanding"] },
    ja: { name: "カップのクイーン", meaning: "感情的な知恵と直感的な理解", keywords: ["直感", "知恵", "感情", "理解"] },
    zh: { name: "圣杯皇后", meaning: "情感智慧和直觉理解", keywords: ["直觉", "智慧", "情感", "理解"] }
  },
  "King of Cups": {
    ko: { name: "컵의 왕", meaning: "감정적 성숙과 균형", keywords: ["성숙", "균형", "감정", "리더십"] },
    en: { name: "King of Cups", meaning: "Emotional maturity and balance", keywords: ["maturity", "balance", "emotion", "leadership"] },
    ja: { name: "カップのキング", meaning: "感情的な成熟とバランス", keywords: ["成熟", "バランス", "感情", "リーダーシップ"] },
    zh: { name: "圣杯国王", meaning: "情感成熟和平衡", keywords: ["成熟", "平衡", "情感", "领导力"] }
  },
  // Pentacles 카드들
  "Ace of Pentacles": {
    ko: { name: "펜타클의 에이스", meaning: "새로운 물질적 기회와 풍요", keywords: ["기회", "풍요", "물질", "시작"] },
    en: { name: "Ace of Pentacles", meaning: "New material opportunities and abundance", keywords: ["opportunity", "abundance", "material", "beginning"] },
    ja: { name: "ペンタクルのエース", meaning: "新しい物質的な機会と豊かさ", keywords: ["機会", "豊かさ", "物質", "始まり"] },
    zh: { name: "金币王牌", meaning: "新的物质机会和富裕", keywords: ["机会", "富裕", "物质", "开始"] }
  },
  "Ten of Pentacles": {
    ko: { name: "펜타클의 10", meaning: "가족의 풍요와 물질적 안정", keywords: ["가족", "풍요", "안정", "유산"] },
    en: { name: "Ten of Pentacles", meaning: "Family wealth and material stability", keywords: ["family", "wealth", "stability", "legacy"] },
    ja: { name: "ペンタクルの10", meaning: "家族の豊かさと物質的安定", keywords: ["家族", "豊かさ", "安定", "遺産"] },
    zh: { name: "金币十", meaning: "家庭财富和物质稳定", keywords: ["家庭", "财富", "稳定", "遗产"] }
  },
  "Two of Pentacles": {
    ko: { name: "펜타클의 2", meaning: "균형과 선택, 다중 업무", keywords: ["균형", "선택", "적응", "다중업무"] },
    en: { name: "Two of Pentacles", meaning: "Balance and choice, multiple tasks", keywords: ["balance", "choice", "adaptation", "multitasking"] },
    ja: { name: "ペンタクルの2", meaning: "バランスと選択、マルチタスク", keywords: ["バランス", "選択", "適応", "マルチタスク"] },
    zh: { name: "金币二", meaning: "平衡和选择，多重任务", keywords: ["平衡", "选择", "适应", "多任务"] }
  },
  "Three of Pentacles": {
    ko: { name: "펜타클의 3", meaning: "협력과 팀워크, 숙련", keywords: ["협력", "팀워크", "숙련", "기술"] },
    en: { name: "Three of Pentacles", meaning: "Cooperation and teamwork, mastery", keywords: ["cooperation", "teamwork", "mastery", "skill"] },
    ja: { name: "ペンタクルの3", meaning: "協力とチームワーク、熟練", keywords: ["協力", "チームワーク", "熟練", "技術"] },
    zh: { name: "金币三", meaning: "合作和团队合作，精通", keywords: ["合作", "团队合作", "精通", "技能"] }
  },
  "Four of Pentacles": {
    ko: { name: "펜타클의 4", meaning: "안정과 보안, 소유욕", keywords: ["안정", "보안", "소유", "보존"] },
    en: { name: "Four of Pentacles", meaning: "Stability and security, possessiveness", keywords: ["stability", "security", "possession", "conservation"] },
    ja: { name: "ペンタクルの4", meaning: "安定と安全、所有欲", keywords: ["安定", "安全", "所有", "保存"] },
    zh: { name: "金币四", meaning: "稳定和安全，占有欲", keywords: ["稳定", "安全", "占有", "保存"] }
  },
  "Five of Pentacles": {
    ko: { name: "펜타클의 5", meaning: "곤궁과 빈곤, 도움 요청", keywords: ["곤궁", "빈곤", "도움", "외로움"] },
    en: { name: "Five of Pentacles", meaning: "Hardship and poverty, seeking help", keywords: ["hardship", "poverty", "help", "isolation"] },
    ja: { name: "ペンタクルの5", meaning: "困窮と貧困、助けを求める", keywords: ["困窮", "貧困", "助け", "孤立"] },
    zh: { name: "金币五", meaning: "困苦和贫穷，寻求帮助", keywords: ["困苦", "贫穷", "帮助", "孤立"] }
  },
  "Six of Pentacles": {
    ko: { name: "펜타클의 6", meaning: "관대함과 나눔, 호혜", keywords: ["관대함", "나눔", "호혜", "균형"] },
    en: { name: "Six of Pentacles", meaning: "Generosity and sharing, reciprocity", keywords: ["generosity", "sharing", "reciprocity", "balance"] },
    ja: { name: "ペンタクルの6", meaning: "寛大さと分かち合い、互恵", keywords: ["寛大さ", "分かち合い", "互恵", "バランス"] },
    zh: { name: "金币六", meaning: "慷慨和分享，互惠", keywords: ["慷慨", "分享", "互惠", "平衡"] }
  },
  "Seven of Pentacles": {
    ko: { name: "펜타클의 7", meaning: "인내와 평가, 장기 투자", keywords: ["인내", "평가", "투자", "성장"] },
    en: { name: "Seven of Pentacles", meaning: "Patience and assessment, long-term investment", keywords: ["patience", "assessment", "investment", "growth"] },
    ja: { name: "ペンタクルの7", meaning: "忍耐と評価、長期投資", keywords: ["忍耐", "評価", "投資", "成長"] },
    zh: { name: "金币七", meaning: "耐心和评估，长期投资", keywords: ["耐心", "评估", "投资", "成长"] }
  },
  "Eight of Pentacles": {
    ko: { name: "펜타클의 8", meaning: "숙련과 기술, 근면", keywords: ["숙련", "기술", "근면", "완벽"] },
    en: { name: "Eight of Pentacles", meaning: "Mastery and skill, diligence", keywords: ["mastery", "skill", "diligence", "perfection"] },
    ja: { name: "ペンタクルの8", meaning: "熟練と技術、勤勉", keywords: ["熟練", "技術", "勤勉", "完璧"] },
    zh: { name: "金币八", meaning: "精通和技能，勤奋", keywords: ["精通", "技能", "勤奋", "完美"] }
  },
  "Nine of Pentacles": {
    ko: { name: "펜타클의 9", meaning: "독립과 자급자족, 성취", keywords: ["독립", "자급자족", "성취", "풍요"] },
    en: { name: "Nine of Pentacles", meaning: "Independence and self-sufficiency, achievement", keywords: ["independence", "self-sufficiency", "achievement", "abundance"] },
    ja: { name: "ペンタクルの9", meaning: "独立と自給自足、達成", keywords: ["独立", "自給自足", "達成", "豊かさ"] },
    zh: { name: "金币九", meaning: "独立和自给自足，成就", keywords: ["独立", "自给自足", "成就", "富裕"] }
  },
  "Page of Pentacles": {
    ko: { name: "펜타클의 시종", meaning: "학습과 기회, 실용성", keywords: ["학습", "기회", "실용성", "계획"] },
    en: { name: "Page of Pentacles", meaning: "Learning and opportunity, practicality", keywords: ["learning", "opportunity", "practicality", "planning"] },
    ja: { name: "ペンタクルのペイジ", meaning: "学習と機会、実用性", keywords: ["学習", "機会", "実用性", "計画"] },
    zh: { name: "金币侍从", meaning: "学习和机会，实用性", keywords: ["学习", "机会", "实用性", "计划"] }
  },
  "Knight of Pentacles": {
    ko: { name: "펜타클의 기사", meaning: "근면과 신뢰성, 인내", keywords: ["근면", "신뢰성", "인내", "책임감"] },
    en: { name: "Knight of Pentacles", meaning: "Diligence and reliability, patience", keywords: ["diligence", "reliability", "patience", "responsibility"] },
    ja: { name: "ペンタクルのナイト", meaning: "勤勉と信頼性、忍耐", keywords: ["勤勉", "信頼性", "忍耐", "責任感"] },
    zh: { name: "金币骑士", meaning: "勤奋和可靠性，耐心", keywords: ["勤奋", "可靠性", "耐心", "责任感"] }
  },
  "Queen of Pentacles": {
    ko: { name: "펜타클의 여왕", meaning: "실용적 지혜와 양육", keywords: ["실용성", "양육", "지혜", "풍요"] },
    en: { name: "Queen of Pentacles", meaning: "Practical wisdom and nurturing", keywords: ["practicality", "nurturing", "wisdom", "abundance"] },
    ja: { name: "ペンタクルのクイーン", meaning: "実践的な知恵と養育", keywords: ["実用性", "養育", "知恵", "豊かさ"] },
    zh: { name: "金币皇后", meaning: "实用智慧和养育", keywords: ["实用性", "养育", "智慧", "富裕"] }
  },
  "King of Pentacles": {
    ko: { name: "펜타클의 왕", meaning: "물질적 성공과 안정", keywords: ["성공", "안정", "리더십", "풍요"] },
    en: { name: "King of Pentacles", meaning: "Material success and stability", keywords: ["success", "stability", "leadership", "abundance"] },
    ja: { name: "ペンタクルのキング", meaning: "物質的成功と安定", keywords: ["成功", "安定", "リーダーシップ", "豊かさ"] },
    zh: { name: "金币国王", meaning: "物质成功和稳定", keywords: ["成功", "稳定", "领导力", "富裕"] }
  },
  // Wands 카드들 추가
  "Ace of Wands": {
    ko: { name: "완드의 에이스", meaning: "새로운 시작과 창의적 영감", keywords: ["시작", "영감", "창의", "열정"] },
    en: { name: "Ace of Wands", meaning: "New beginnings and creative inspiration", keywords: ["beginning", "inspiration", "creativity", "passion"] },
    ja: { name: "ワンドのエース", meaning: "新しい始まりと創造的なインスピレーション", keywords: ["始まり", "インスピレーション", "創造性", "情熱"] },
    zh: { name: "权杖王牌", meaning: "新开始和创意灵感", keywords: ["开始", "灵感", "创意", "热情"] }
  },
  "Two of Wands": {
    ko: { name: "완드의 2", meaning: "계획과 미래 비전", keywords: ["계획", "비전", "야망", "결정"] },
    en: { name: "Two of Wands", meaning: "Planning and future vision", keywords: ["planning", "vision", "ambition", "decision"] },
    ja: { name: "ワンドの2", meaning: "計画と未来のビジョン", keywords: ["計画", "ビジョン", "野望", "決定"] },
    zh: { name: "权杖二", meaning: "计划和未来愿景", keywords: ["计划", "愿景", "野心", "决定"] }
  },
  "Three of Wands": {
    ko: { name: "완드의 3", meaning: "확장과 기회, 탐험", keywords: ["확장", "기회", "탐험", "진전"] },
    en: { name: "Three of Wands", meaning: "Expansion and opportunity, exploration", keywords: ["expansion", "opportunity", "exploration", "progress"] },
    ja: { name: "ワンドの3", meaning: "拡張と機会、探求", keywords: ["拡張", "機会", "探求", "進歩"] },
    zh: { name: "权杖三", meaning: "扩张和机会，探索", keywords: ["扩张", "机会", "探索", "进步"] }
  },
  "Four of Wands": {
    ko: { name: "완드의 4", meaning: "축하와 성취, 안정", keywords: ["축하", "성취", "안정", "조화"] },
    en: { name: "Four of Wands", meaning: "Celebration and achievement, stability", keywords: ["celebration", "achievement", "stability", "harmony"] },
    ja: { name: "ワンドの4", meaning: "祝賀と達成、安定", keywords: ["祝賀", "達成", "安定", "調和"] },
    zh: { name: "权杖四", meaning: "庆祝和成就，稳定", keywords: ["庆祝", "成就", "稳定", "和谐"] }
  },
  "Five of Wands": {
    ko: { name: "완드의 5", meaning: "경쟁과 갈등, 도전", keywords: ["경쟁", "갈등", "도전", "다툼"] },
    en: { name: "Five of Wands", meaning: "Competition and conflict, challenge", keywords: ["competition", "conflict", "challenge", "struggle"] },
    ja: { name: "ワンドの5", meaning: "競争と対立、挑戦", keywords: ["競争", "対立", "挑戦", "争い"] },
    zh: { name: "权杖五", meaning: "竞争和冲突，挑战", keywords: ["竞争", "冲突", "挑战", "争斗"] }
  },
  "Six of Wands": {
    ko: { name: "완드의 6", meaning: "승리와 성공, 인정", keywords: ["승리", "성공", "인정", "자신감"] },
    en: { name: "Six of Wands", meaning: "Victory and success, recognition", keywords: ["victory", "success", "recognition", "confidence"] },
    ja: { name: "ワンドの6", meaning: "勝利と成功、認知", keywords: ["勝利", "成功", "認知", "自信"] },
    zh: { name: "权杖六", meaning: "胜利和成功，认可", keywords: ["胜利", "成功", "认可", "自信"] }
  },
  "Seven of Wands": {
    ko: { name: "완드의 7", meaning: "방어와 도전, 용기", keywords: ["방어", "도전", "용기", "고집"] },
    en: { name: "Seven of Wands", meaning: "Defense and challenge, courage", keywords: ["defense", "challenge", "courage", "perseverance"] },
    ja: { name: "ワンドの7", meaning: "防御と挑戦、勇気", keywords: ["防御", "挑戦", "勇気", "頑固"] },
    zh: { name: "权杖七", meaning: "防御和挑战，勇气", keywords: ["防御", "挑战", "勇气", "坚持"] }
  },
  "Eight of Wands": {
    ko: { name: "완드의 8", meaning: "속도와 진전, 소통", keywords: ["속도", "진전", "소통", "여행"] },
    en: { name: "Eight of Wands", meaning: "Speed and progress, communication", keywords: ["speed", "progress", "communication", "travel"] },
    ja: { name: "ワンドの8", meaning: "スピードと進歩、コミュニケーション", keywords: ["スピード", "進歩", "コミュニケーション", "旅行"] },
    zh: { name: "权杖八", meaning: "速度和进步，沟通", keywords: ["速度", "进步", "沟通", "旅行"] }
  },
  "Nine of Wands": {
    ko: { name: "완드의 9", meaning: "인내와 끈기, 마지막 도전", keywords: ["인내", "끈기", "방어", "마지막도전"] },
    en: { name: "Nine of Wands", meaning: "Persistence and resilience, final challenge", keywords: ["persistence", "resilience", "defense", "final challenge"] },
    ja: { name: "ワンドの9", meaning: "忍耐と粘り強さ、最後の挑戦", keywords: ["忍耐", "粘り強さ", "防御", "最後の挑戦"] },
    zh: { name: "权杖九", meaning: "坚持和韧性，最后挑战", keywords: ["坚持", "韧性", "防御", "最后挑战"] }
  },
  "Ten of Wands": {
    ko: { name: "완드의 10", meaning: "부담과 책임, 과로", keywords: ["부담", "책임", "과로", "성취"] },
    en: { name: "Ten of Wands", meaning: "Burden and responsibility, overwork", keywords: ["burden", "responsibility", "overwork", "achievement"] },
    ja: { name: "ワンドの10", meaning: "負担と責任、過労", keywords: ["負担", "責任", "過労", "達成"] },
    zh: { name: "权杖十", meaning: "负担和责任，过劳", keywords: ["负担", "责任", "过劳", "成就"] }
  },
  "Page of Wands": {
    ko: { name: "완드의 시종", meaning: "열정과 모험, 새로운 아이디어", keywords: ["열정", "모험", "새아이디어", "자유"] },
    en: { name: "Page of Wands", meaning: "Passion and adventure, new ideas", keywords: ["passion", "adventure", "new ideas", "freedom"] },
    ja: { name: "ワンドのペイジ", meaning: "情熱と冒険、新しいアイデア", keywords: ["情熱", "冒険", "新しいアイデア", "自由"] },
    zh: { name: "权杖侍从", meaning: "热情和冒险，新想法", keywords: ["热情", "冒险", "新想法", "自由"] }
  },
  "Knight of Wands": {
    ko: { name: "완드의 기사", meaning: "행동과 충동, 모험", keywords: ["행동", "충동", "모험", "열정"] },
    en: { name: "Knight of Wands", meaning: "Action and impulse, adventure", keywords: ["action", "impulse", "adventure", "passion"] },
    ja: { name: "ワンドのナイト", meaning: "行動と衝動、冒険", keywords: ["行動", "衝動", "冒険", "情熱"] },
    zh: { name: "权杖骑士", meaning: "行动和冲动，冒险", keywords: ["行动", "冲动", "冒险", "热情"] }
  },
  "Queen of Wands": {
    ko: { name: "완드의 여왕", meaning: "자신감과 활력, 독립", keywords: ["자신감", "활력", "독립", "따뜻함"] },
    en: { name: "Queen of Wands", meaning: "Confidence and vitality, independence", keywords: ["confidence", "vitality", "independence", "warmth"] },
    ja: { name: "ワンドのクイーン", meaning: "自信と活力、独立", keywords: ["自信", "活力", "独立", "温かさ"] },
    zh: { name: "权杖皇后", meaning: "自信和活力，独立", keywords: ["自信", "活力", "独立", "温暖"] }
  },
  "King of Wands": {
    ko: { name: "완드의 왕", meaning: "리더십과 비전, 기업가 정신", keywords: ["리더십", "비전", "명예", "기업가정신"] },
    en: { name: "King of Wands", meaning: "Leadership and vision, entrepreneurship", keywords: ["leadership", "vision", "honor", "entrepreneurship"] },
    ja: { name: "ワンドのキング", meaning: "リーダーシップとビジョン、起業家精神", keywords: ["リーダーシップ", "ビジョン", "名誉", "起業家精神"] },
    zh: { name: "权杖国王", meaning: "领导力和愿景，企业家精神", keywords: ["领导力", "愿景", "荣誉", "企业家精神"] }
  },
  // Swords 카드들 추가
  "Ace of Swords": {
    ko: { name: "소드의 에이스", meaning: "명확성과 진실, 새로운 아이디어", keywords: ["명확성", "진실", "아이디어", "돌파구"] },
    en: { name: "Ace of Swords", meaning: "Clarity and truth, new ideas", keywords: ["clarity", "truth", "ideas", "breakthrough"] },
    ja: { name: "ソードのエース", meaning: "明晰さと真実、新しいアイデア", keywords: ["明晰さ", "真実", "アイデア", "突破口"] },
    zh: { name: "宝剑王牌", meaning: "清晰和真理，新想法", keywords: ["清晰", "真理", "想法", "突破"] }
  },
  "Two of Swords": {
    ko: { name: "소드의 2", meaning: "결정의 어려움과 균형", keywords: ["결정", "균형", "딜레마", "선택"] },
    en: { name: "Two of Swords", meaning: "Difficult decisions and balance", keywords: ["decision", "balance", "dilemma", "choice"] },
    ja: { name: "ソードの2", meaning: "困難な決断とバランス", keywords: ["決断", "バランス", "ジレンマ", "選択"] },
    zh: { name: "宝剑二", meaning: "困难决定和平衡", keywords: ["决定", "平衡", "困境", "选择"] }
  },
  "Three of Swords": {
    ko: { name: "소드의 3", meaning: "이별과 상처, 슬픔", keywords: ["이별", "상처", "슬픔", "배신"] },
    en: { name: "Three of Swords", meaning: "Separation and heartbreak, sorrow", keywords: ["separation", "heartbreak", "sorrow", "betrayal"] },
    ja: { name: "ソードの3", meaning: "別れと心の傷、悲しみ", keywords: ["別れ", "心の傷", "悲しみ", "裏切り"] },
    zh: { name: "宝剑三", meaning: "分离和心碎，悲伤", keywords: ["分离", "心碎", "悲伤", "背叛"] }
  },
  "Four of Swords": {
    ko: { name: "소드의 4", meaning: "휴식과 명상, 평화", keywords: ["휴식", "명상", "평화", "회복"] },
    en: { name: "Four of Swords", meaning: "Rest and meditation, peace", keywords: ["rest", "meditation", "peace", "recovery"] },
    ja: { name: "ソードの4", meaning: "休息と瞑想、平和", keywords: ["休息", "瞑想", "平和", "回復"] },
    zh: { name: "宝剑四", meaning: "休息和冥想，和平", keywords: ["休息", "冥想", "和平", "恢复"] }
  },
  "Five of Swords": {
    ko: { name: "소드의 5", meaning: "갈등과 패배, 불공정", keywords: ["갈등", "패배", "불공정", "배신"] },
    en: { name: "Five of Swords", meaning: "Conflict and defeat, unfairness", keywords: ["conflict", "defeat", "unfairness", "betrayal"] },
    ja: { name: "ソードの5", meaning: "争いと敗北、不公平", keywords: ["争い", "敗北", "不公平", "裏切り"] },
    zh: { name: "宝剑五", meaning: "冲突和失败，不公平", keywords: ["冲突", "失败", "不公平", "背叛"] }
  },
  "Six of Swords": {
    ko: { name: "소드의 6", meaning: "이동과 전환, 평온", keywords: ["이동", "전환", "평온", "회복"] },
    en: { name: "Six of Swords", meaning: "Transition and moving on, calm", keywords: ["transition", "moving on", "calm", "recovery"] },
    ja: { name: "ソードの6", meaning: "移行と前進、平穏", keywords: ["移行", "前進", "平穏", "回復"] },
    zh: { name: "宝剑六", meaning: "过渡和前进，平静", keywords: ["过渡", "前进", "平静", "恢复"] }
  },
  "Seven of Swords": {
    ko: { name: "소드의 7", meaning: "속임수와 회피, 교활함", keywords: ["속임수", "회피", "교활함", "도피"] },
    en: { name: "Seven of Swords", meaning: "Deception and evasion, cunning", keywords: ["deception", "evasion", "cunning", "escape"] },
    ja: { name: "ソードの7", meaning: "欺瞞と回避、狡猾さ", keywords: ["欺瞞", "回避", "狡猾さ", "逃避"] },
    zh: { name: "宝剑七", meaning: "欺骗和逃避，狡猾", keywords: ["欺骗", "逃避", "狡猾", "逃脱"] }
  },
  "Eight of Swords": {
    ko: { name: "소드의 8", meaning: "제약과 속박, 혼란", keywords: ["제약", "속박", "혼란", "제한"] },
    en: { name: "Eight of Swords", meaning: "Restriction and bondage, confusion", keywords: ["restriction", "bondage", "confusion", "limitation"] },
    ja: { name: "ソードの8", meaning: "制約と束縛、混乱", keywords: ["制約", "束縛", "混乱", "制限"] },
    zh: { name: "宝剑八", meaning: "限制和束缚，困惑", keywords: ["限制", "束缚", "困惑", "制约"] }
  },
  "Nine of Swords": {
    ko: { name: "소드의 9", meaning: "걱정과 불안, 악몽", keywords: ["걱정", "불안", "악몽", "두려움"] },
    en: { name: "Nine of Swords", meaning: "Worry and anxiety, nightmare", keywords: ["worry", "anxiety", "nightmare", "fear"] },
    ja: { name: "ソードの9", meaning: "心配と不安、悪夢", keywords: ["心配", "不安", "悪夢", "恐れ"] },
    zh: { name: "宝剑九", meaning: "担忧和焦虑，噩梦", keywords: ["担忧", "焦虑", "噩梦", "恐惧"] }
  },
  "Ten of Swords": {
    ko: { name: "소드의 10", meaning: "끝과 파멸, 새로운 시작", keywords: ["끝", "파멸", "배신", "새시작"] },
    en: { name: "Ten of Swords", meaning: "End and ruin, new beginning", keywords: ["end", "ruin", "betrayal", "new beginning"] },
    ja: { name: "ソードの10", meaning: "終わりと破滅、新しい始まり", keywords: ["終わり", "破滅", "裏切り", "新しい始まり"] },
    zh: { name: "宝剑十", meaning: "结束和毁灭，新开始", keywords: ["结束", "毁灭", "背叛", "新开始"] }
  },
  "Page of Swords": {
    ko: { name: "소드의 시종", meaning: "호기심과 탐구, 경계", keywords: ["호기심", "탐구", "경계", "정보"] },
    en: { name: "Page of Swords", meaning: "Curiosity and inquiry, vigilance", keywords: ["curiosity", "inquiry", "vigilance", "information"] },
    ja: { name: "ソードのペイジ", meaning: "好奇心と探求、警戒", keywords: ["好奇心", "探求", "警戒", "情報"] },
    zh: { name: "宝剑侍从", meaning: "好奇心和探询，警惕", keywords: ["好奇心", "探询", "警惕", "信息"] }
  },
  "Knight of Swords": {
    ko: { name: "소드의 기사", meaning: "행동과 충동, 급함", keywords: ["행동", "충동", "급함", "돌진"] },
    en: { name: "Knight of Swords", meaning: "Action and impulse, haste", keywords: ["action", "impulse", "haste", "charge"] },
    ja: { name: "ソードのナイト", meaning: "行動と衝動、急ぎ", keywords: ["行動", "衝動", "急ぎ", "突進"] },
    zh: { name: "宝剑骑士", meaning: "行动和冲动，匆忙", keywords: ["行动", "冲动", "匆忙", "冲锋"] }
  },
  "Queen of Swords": {
    ko: { name: "소드의 여왕", meaning: "지적 명료함과 독립", keywords: ["명료함", "독립", "지성", "객관성"] },
    en: { name: "Queen of Swords", meaning: "Intellectual clarity and independence", keywords: ["clarity", "independence", "intellect", "objectivity"] },
    ja: { name: "ソードのクイーン", meaning: "知的明瞭さと独立", keywords: ["明瞭さ", "独立", "知性", "客観性"] },
    zh: { name: "宝剑皇后", meaning: "智力清晰和独立", keywords: ["清晰", "独立", "智力", "客观性"] }
  },
  "King of Swords": {
    ko: { name: "소드의 왕", meaning: "지적 권위와 공정함", keywords: ["권위", "공정함", "지성", "리더십"] },
    en: { name: "King of Swords", meaning: "Intellectual authority and fairness", keywords: ["authority", "fairness", "intellect", "leadership"] },
    ja: { name: "ソードのキング", meaning: "知的権威と公正さ", keywords: ["権威", "公正さ", "知性", "リーダーシップ"] },
    zh: { name: "宝剑国王", meaning: "智力权威和公正", keywords: ["权威", "公正", "智力", "领导力"] }
  },
  "Ipuni": {
    ko: { name: "이푸니", meaning: "순수함과 마법, 신비로운 직관", keywords: ["순수", "마법", "신비", "직관"] },
    en: { name: "Ipuni", meaning: "Purity and magic, mystical intuition", keywords: ["purity", "magic", "mystery", "intuition"] },
    ja: { name: "イプニ", meaning: "純粋さと魔法、神秘的な直感", keywords: ["純粋さ", "魔法", "神秘", "直感"] },
    zh: { name: "伊普尼", meaning: "纯真和魔法，神秘直觉", keywords: ["纯真", "魔法", "神秘", "直觉"] }
  }
};

// 언어별 카드 정보 가져오기 함수
// Preserve the legacy lookup while supporting the canonical deck name.
CARD_TRANSLATIONS["The High Priestess"] = CARD_TRANSLATIONS["High Priestess"];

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