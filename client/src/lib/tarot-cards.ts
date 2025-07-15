import { TarotCard } from "@shared/schema";

// Temporary placeholder function to generate unique SVG-based card images
const generateCardImage = (cardName: string, suit?: string) => {
  const colors = {
    major: '#6B46C1', // Purple for Major Arcana
    cups: '#3B82F6',   // Blue for Cups
    pentacles: '#10B981', // Green for Pentacles
    swords: '#6B7280',  // Gray for Swords
    wands: '#F59E0B'    // Orange for Wands
  };
  
  const color = colors[suit as keyof typeof colors] || colors.major;
  const svgContent = `
    <svg width="120" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="200" fill="${color}" rx="10"/>
      <rect x="5" y="5" width="110" height="190" fill="white" rx="5"/>
      <text x="60" y="30" text-anchor="middle" font-family="serif" font-size="12" fill="${color}">${suit?.toUpperCase() || 'MAJOR'}</text>
      <text x="60" y="100" text-anchor="middle" font-family="serif" font-size="10" fill="${color}" text-wrap="wrap">${cardName}</text>
      <circle cx="60" cy="130" r="20" fill="${color}" opacity="0.3"/>
      <circle cx="60" cy="170" r="8" fill="${color}"/>
    </svg>
  `;
  
  return `data:image/svg+xml,${encodeURIComponent(svgContent)}`;
};

// Generate placeholder images for all cards
const foolCard = generateCardImage("The Fool");
const magicianCard = generateCardImage("The Magician");
const highPriestessCard = generateCardImage("High Priestess");
const empressCard = generateCardImage("The Empress");
const emperorCard = generateCardImage("The Emperor");
const hierophantCard = generateCardImage("The Hierophant");
const loversCard = generateCardImage("The Lovers");
const chariotCard = generateCardImage("The Chariot");
const strengthCard = generateCardImage("Strength");
const hermitCard = generateCardImage("The Hermit");
const wheelOfFortuneCard = generateCardImage("Wheel of Fortune");
const justiceCard = generateCardImage("Justice");
const hangedManCard = generateCardImage("Hanged Man");
const deathCard = generateCardImage("Death");
const temperanceCard = generateCardImage("Temperance");
const devilCard = generateCardImage("The Devil");
const towerCard = generateCardImage("The Tower");
const starCard = generateCardImage("The Star");
const moonCard = generateCardImage("The Moon");
const sunCard = generateCardImage("The Sun");
const judgementCard = generateCardImage("Judgement");
const worldCard = generateCardImage("The World");
const ipuniCard = generateCardImage("Ipuni");

// Cups Suit - 14 cards
const aceOfCupsCard = generateCardImage("Ace of Cups", "cups");
const twoOfCupsCard = generateCardImage("Two of Cups", "cups");
const threeOfCupsCard = generateCardImage("Three of Cups", "cups");
const fourOfCupsCard = generateCardImage("Four of Cups", "cups");
const fiveOfCupsCard = generateCardImage("Five of Cups", "cups");
const sixOfCupsCard = generateCardImage("Six of Cups", "cups");
const sevenOfCupsCard = generateCardImage("Seven of Cups", "cups");
const eightOfCupsCard = generateCardImage("Eight of Cups", "cups");
const nineOfCupsCard = generateCardImage("Nine of Cups", "cups");
const tenOfCupsCard = generateCardImage("Ten of Cups", "cups");
const pageOfCupsCard = generateCardImage("Page of Cups", "cups");
const knightOfCupsCard = generateCardImage("Knight of Cups", "cups");
const queenOfCupsCard = generateCardImage("Queen of Cups", "cups");
const kingOfCupsCard = generateCardImage("King of Cups", "cups");

// Pentacles Suit - 14 cards
const aceOfPentaclesCard = generateCardImage("Ace of Pentacles", "pentacles");
const twoOfPentaclesCard = generateCardImage("Two of Pentacles", "pentacles");
const threeOfPentaclesCard = generateCardImage("Three of Pentacles", "pentacles");
const fourOfPentaclesCard = generateCardImage("Four of Pentacles", "pentacles");
const fiveOfPentaclesCard = generateCardImage("Five of Pentacles", "pentacles");
const sixOfPentaclesCard = generateCardImage("Six of Pentacles", "pentacles");
const sevenOfPentaclesCard = generateCardImage("Seven of Pentacles", "pentacles");
const eightOfPentaclesCard = generateCardImage("Eight of Pentacles", "pentacles");
const nineOfPentaclesCard = generateCardImage("Nine of Pentacles", "pentacles");
const tenOfPentaclesCard = generateCardImage("Ten of Pentacles", "pentacles");
const pageOfPentaclesCard = generateCardImage("Page of Pentacles", "pentacles");
const knightOfPentaclesCard = generateCardImage("Knight of Pentacles", "pentacles");
const queenOfPentaclesCard = generateCardImage("Queen of Pentacles", "pentacles");
const kingOfPentaclesCard = generateCardImage("King of Pentacles", "pentacles");

// Swords Suit - 14 cards
const aceOfSwordsCard = generateCardImage("Ace of Swords", "swords");
const twoOfSwordsCard = generateCardImage("Two of Swords", "swords");
const threeOfSwordsCard = generateCardImage("Three of Swords", "swords");
const fourOfSwordsCard = generateCardImage("Four of Swords", "swords");
const fiveOfSwordsCard = generateCardImage("Five of Swords", "swords");
const sixOfSwordsCard = generateCardImage("Six of Swords", "swords");
const sevenOfSwordsCard = generateCardImage("Seven of Swords", "swords");
const eightOfSwordsCard = generateCardImage("Eight of Swords", "swords");
const nineOfSwordsCard = generateCardImage("Nine of Swords", "swords");
const tenOfSwordsCard = generateCardImage("Ten of Swords", "swords");
const pageOfSwordsCard = generateCardImage("Page of Swords", "swords");
const knightOfSwordsCard = generateCardImage("Knight of Swords", "swords");
const queenOfSwordsCard = generateCardImage("Queen of Swords", "swords");
const kingOfSwordsCard = generateCardImage("King of Swords", "swords");

// Wands Suit - 14 cards
const aceOfWandsCard = generateCardImage("Ace of Wands", "wands");
const twoOfWandsCard = generateCardImage("Two of Wands", "wands");
const threeOfWandsCard = generateCardImage("Three of Wands", "wands");
const fourOfWandsCard = generateCardImage("Four of Wands", "wands");
const fiveOfWandsCard = generateCardImage("Five of Wands", "wands");
const sixOfWandsCard = generateCardImage("Six of Wands", "wands");
const sevenOfWandsCard = generateCardImage("Seven of Wands", "wands");
const eightOfWandsCard = generateCardImage("Eight of Wands", "wands");
const nineOfWandsCard = generateCardImage("Nine of Wands", "wands");
const tenOfWandsCard = generateCardImage("Ten of Wands", "wands");
const pageOfWandsCard = generateCardImage("Page of Wands", "wands");
const knightOfWandsCard = generateCardImage("Knight of Wands", "wands");
const queenOfWandsCard = generateCardImage("Queen of Wands", "wands");
const kingOfWandsCard = generateCardImage("King of Wands", "wands");

export const COMPLETE_TAROT_DECK: TarotCard[] = [
  // Major Arcana - 22 cards
  {
    id: 0,
    name: "The Fool",
    nameKo: "바보",
    type: "major",
    uprightMeaning: "새로운 시작, 순수함, 모험, 자유",
    reversedMeaning: "무모함, 어리석음, 위험한 선택",
    uprightInterpretation: "새로운 여행과 모험을 시작할 때입니다. 순수한 마음과 열린 자세로 미지의 세계에 발을 내딛으세요.",
    reversedInterpretation: "성급하거나 무모한 결정을 피해야 하는 시기입니다.",
    keywords: ["새시작", "순수", "모험", "자유"],
    imageUrl: foolCard
  },
  {
    id: 1,
    name: "The Magician",
    nameKo: "마법사",
    type: "major",
    uprightMeaning: "의지력, 창조력, 능력, 집중력",
    reversedMeaning: "능력 부족, 의지력 약화, 조작",
    uprightInterpretation: "당신 안에 무한한 가능성이 있습니다. 의지와 집중력으로 원하는 것을 창조할 수 있는 시기입니다.",
    reversedInterpretation: "능력을 의심하거나 집중력이 부족한 상태입니다.",
    keywords: ["의지", "창조", "능력", "집중"],
    imageUrl: magicianCard
  },
  {
    id: 2,
    name: "The High Priestess",
    nameKo: "여교황",
    type: "major",
    uprightMeaning: "직관, 내면의 지혜, 신비, 잠재의식",
    reversedMeaning: "직관 무시, 혼란, 숨겨진 진실",
    uprightInterpretation: "내면의 목소리에 귀를 기울이고 직감을 신뢰하는 시기입니다.",
    reversedInterpretation: "직관을 무시하거나 내면의 목소리를 듣지 못하는 상태입니다.",
    keywords: ["직관", "내면지혜", "신비", "잠재의식"],
    imageUrl: highPriestessCard
  },
  {
    id: 3,
    name: "The Empress",
    nameKo: "여황제",
    type: "major",
    uprightMeaning: "풍요, 창조성, 모성, 자연",
    reversedMeaning: "창조성 부족, 의존성, 과보호",
    uprightInterpretation: "풍요로움과 창조적 에너지가 넘치는 시기입니다. 모성적 사랑과 보살핌을 통해 주변을 풍요롭게 만들 수 있습니다.",
    reversedInterpretation: "창조적 에너지가 막히거나 과도한 의존성을 보이는 상태입니다.",
    keywords: ["풍요", "창조성", "모성", "자연"],
    imageUrl: empressCard
  },
  {
    id: 4,
    name: "The Emperor",
    nameKo: "황제",
    type: "major",
    uprightMeaning: "권위, 리더십, 안정, 질서",
    reversedMeaning: "독재, 경직성, 권위 남용",
    uprightInterpretation: "강한 리더십과 확고한 의지로 질서를 세우는 시기입니다. 책임감을 가지고 주변을 이끌며 안정된 기반을 구축하세요.",
    reversedInterpretation: "지나치게 독단적이거나 경직된 사고를 보이는 상태입니다.",
    keywords: ["권위", "리더십", "안정", "질서"],
    imageUrl: emperorCard
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "교황",
    type: "major",
    uprightMeaning: "전통, 교육, 영성, 지혜 전수",
    reversedMeaning: "고정관념, 권위 거부, 독단",
    uprightInterpretation: "전통적인 지혜와 가르침이 필요한 시기입니다. 멘토나 스승의 조언을 구하거나, 체계적인 학습을 통해 성장할 수 있습니다.",
    reversedInterpretation: "기존의 권위나 관습에 의문을 제기하는 시기입니다.",
    keywords: ["전통", "교육", "영성", "지혜"],
    imageUrl: hierophantCard
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "연인",
    type: "major",
    uprightMeaning: "사랑, 관계, 선택, 조화",
    reversedMeaning: "불화, 잘못된 선택, 관계 문제",
    uprightInterpretation: "중요한 관계나 선택의 기로에 서 있는 시기입니다. 진정한 사랑과 조화로운 관계를 추구하며, 마음의 소리에 따라 올바른 선택을 하세요.",
    reversedInterpretation: "관계에서 갈등이나 잘못된 선택으로 인한 문제가 있는 상태입니다.",
    keywords: ["사랑", "관계", "선택", "조화"],
    imageUrl: loversCard
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "승리, 의지력, 자제력, 성공",
    reversedMeaning: "패배, 통제 불능, 방향성 상실",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 나아가는 시기입니다. 상반된 힘들을 조화롭게 통제하여 승리를 쟁취할 수 있습니다.",
    reversedInterpretation: "방향을 잃거나 통제력을 상실한 상태입니다.",
    keywords: ["승리", "의지", "자제력", "성공"],
    imageUrl: chariotCard
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    type: "major",
    uprightMeaning: "용기, 인내, 자제력, 내적 힘",
    reversedMeaning: "나약함, 자제력 부족, 분노",
    uprightInterpretation: "물리적 힘보다는 정신적, 감정적 힘이 필요한 시기입니다. 인내와 사랑으로 어려움을 극복할 수 있습니다.",
    reversedInterpretation: "감정 조절이 어렵거나 내적 힘이 부족한 상태입니다.",
    keywords: ["용기", "인내", "자제력", "내적힘"],
    imageUrl: strengthCard
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    type: "major",
    uprightMeaning: "내적 탐구, 고독, 영적 여행, 지혜",
    reversedMeaning: "고립, 외로움, 방향성 상실",
    uprightInterpretation: "내면의 지혜를 찾기 위해 고요하고 평온한 시간이 필요합니다. 혼자만의 시간을 통해 자신을 깊이 있게 탐구하고 영적 성장을 이루세요.",
    reversedInterpretation: "과도한 고립이나 외로움으로 인해 균형을 잃은 상태입니다.",
    keywords: ["내적탐구", "고독", "영적여행", "지혜"],
    imageUrl: hermitCard
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 수레바퀴",
    type: "major",
    uprightMeaning: "운명, 변화, 기회, 순환",
    reversedMeaning: "불운, 통제 불능, 나쁜 타이밍",
    uprightInterpretation: "운명의 바퀴가 돌아가며 새로운 기회가 다가오고 있습니다. 변화를 받아들이고 흐름에 맞춰 행동하세요.",
    reversedInterpretation: "일시적인 불운이나 예상치 못한 변화에 직면한 상태입니다.",
    keywords: ["운명", "기회", "변화", "행운"],
    imageUrl: wheelOfFortuneCard
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "공정, 균형, 진실, 책임",
    reversedMeaning: "불공정, 편견, 거짓, 책임 회피",
    uprightInterpretation: "공정하고 균형잡힌 판단이 필요한 시기입니다. 진실과 정의가 밝혀지며, 과거의 행동에 대한 결과를 받게 됩니다.",
    reversedInterpretation: "불공정한 대우를 받거나 편견에 사로잡혀 있는 상태입니다.",
    keywords: ["공정", "균형", "진실", "책임"],
    imageUrl: justiceCard
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 사람",
    type: "major",
    uprightMeaning: "희생, 인내, 새로운 관점, 깨달음",
    reversedMeaning: "무의미한 희생, 지연, 막힘",
    uprightInterpretation: "현재 상황을 새로운 관점에서 바라볼 필요가 있습니다. 잠시 멈춰서 내면을 성찰하고 기다리는 것이 최선의 선택일 수 있습니다.",
    reversedInterpretation: "무의미한 기다림이나 불필요한 희생을 하고 있는 상태입니다.",
    keywords: ["희생", "인내", "관점변화", "깨달음"],
    imageUrl: hangedManCard
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 종료, 재생, 새로운 시작",
    reversedMeaning: "변화 거부, 정체, 끝나지 않는 상황",
    uprightInterpretation: "큰 변화와 변혁의 시기입니다. 무언가가 끝나고 새로운 것이 시작됩니다. 변화를 두려워하지 말고 받아들이세요.",
    reversedInterpretation: "필요한 변화를 거부하거나 정체되어 있는 상태입니다.",
    keywords: ["변화", "종료", "재생", "새시작"],
    imageUrl: deathCard
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    type: "major",
    uprightMeaning: "조화, 균형, 절제, 융합",
    reversedMeaning: "불균형, 과도함, 조화 부족",
    uprightInterpretation: "서로 다른 요소들을 조화롭게 결합하는 시기입니다. 절제와 인내심을 가지고 점진적으로 목표를 달성해 나가세요.",
    reversedInterpretation: "불균형이나 과도함으로 인해 조화가 깨진 상태입니다.",
    keywords: ["조화", "균형", "절제", "융합"],
    imageUrl: temperanceCard
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "유혹, 속박, 물질주의, 욕망",
    reversedMeaning: "해방, 자유, 극복, 깨달음",
    uprightInterpretation: "물질적 욕망이나 나쁜 습관에 얽매여 있는 상태입니다. 자신을 속박하는 것들을 인식하고 이를 극복할 의지가 필요합니다.",
    reversedInterpretation: "속박에서 벗어나거나 나쁜 습관을 극복하는 시기입니다.",
    keywords: ["유혹", "속박", "물질주의", "극복"],
    imageUrl: devilCard
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    type: "major",
    uprightMeaning: "급격한 변화, 깨달음, 해방, 재건",
    reversedMeaning: "내적 변화, 점진적 변화, 저항",
    uprightInterpretation: "기존의 틀이 무너지고 새로운 것이 시작되는 급격한 변화의 시기입니다. 충격적일 수 있지만 이는 더 나은 미래를 위한 필요한 과정입니다.",
    reversedInterpretation: "내면에서 일어나는 변화나 점진적인 깨달음의 과정입니다.",
    keywords: ["급변", "깨달음", "해방", "재건"],
    imageUrl: towerCard
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    type: "major",
    uprightMeaning: "희망, 영감, 치유, 평화",
    reversedMeaning: "절망, 신뢰 부족, 방향성 상실",
    uprightInterpretation: "희망과 영감이 가득한 시기입니다. 어려운 시기가 지나고 평화와 치유의 시간이 다가옵니다.",
    reversedInterpretation: "희망을 잃거나 방향성을 찾지 못하는 상태입니다.",
    keywords: ["희망", "영감", "치유", "평화"],
    imageUrl: starCard
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    type: "major",
    uprightMeaning: "직관, 환상, 무의식, 신비",
    reversedMeaning: "명확함, 환상에서 벗어남, 진실",
    uprightInterpretation: "직관과 잠재의식이 중요한 역할을 하는 시기입니다. 논리보다는 느낌과 직감을 신뢰하세요.",
    reversedInterpretation: "혼란이 정리되고 진실이 드러나는 시기입니다.",
    keywords: ["직관", "환상", "무의식", "신비"],
    imageUrl: moonCard
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    type: "major",
    uprightMeaning: "성공, 기쁨, 활력, 긍정",
    reversedMeaning: "실망, 지연, 에너지 부족",
    uprightInterpretation: "밝고 긍정적인 에너지가 가득한 시기입니다. 성공과 기쁨, 풍요로움이 당신을 기다리고 있습니다.",
    reversedInterpretation: "일시적인 어려움이나 지연이 있을 수 있는 상태입니다.",
    keywords: ["성공", "기쁨", "활력", "긍정"],
    imageUrl: sunCard
  },
  {
    id: 20,
    name: "The Judgement",
    nameKo: "심판",
    type: "major",
    uprightMeaning: "깨달음, 재생, 용서, 새로운 기회",
    reversedMeaning: "후회, 자기비판, 기회 놓침",
    uprightInterpretation: "과거를 돌아보고 깨달음을 얻는 시기입니다. 자신과 타인을 용서하고 새로운 기회를 맞이할 준비를 하세요.",
    reversedInterpretation: "과거에 얽매여 있거나 자기 자신을 과도하게 비판하는 상태입니다.",
    keywords: ["깨달음", "재생", "용서", "기회"],
    imageUrl: judgementCard
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    type: "major",
    uprightMeaning: "완성, 성취, 조화, 통합",
    reversedMeaning: "미완성, 지연, 목표 부족",
    uprightInterpretation: "모든 것이 완성되고 조화를 이루는 최고의 성취 상태입니다. 긴 여정이 성공적으로 마무리되며 새로운 단계로 나아갈 준비가 되었습니다.",
    reversedInterpretation: "아직 완성되지 않은 과정이나 최종 목표에 도달하지 못한 상태입니다.",
    keywords: ["완성", "성취", "조화", "성공"],
    imageUrl: worldCard
  },
  {
    id: 22,
    name: "Ipuni",
    nameKo: "이푸니",
    type: "major",
    uprightMeaning: "순수, 직감, 마법, 안내",
    reversedMeaning: "혼란, 방향성 상실, 직감 차단",
    uprightInterpretation: "순수한 마음으로 직감을 따르세요. 이푸니의 마법적 지혜가 당신을 올바른 길로 안내할 것입니다.",
    reversedInterpretation: "직감이 흐려지거나 순수함을 잃어가는 상태입니다.",
    keywords: ["순수", "직감", "마법", "안내"],
    imageUrl: ipuniCard
  },

  // Cups Suit - 14 cards
  {
    id: 101,
    name: "Ace of Cups",
    nameKo: "컵 에이스",
    type: "minor",
    suit: "cups",
    uprightMeaning: "새로운 사랑, 감정의 풍요, 영적 깨달음",
    reversedMeaning: "감정 차단, 사랑 부족, 내적 공허",
    uprightInterpretation: "새로운 감정과 사랑이 당신의 삶에 들어올 준비가 되었습니다. 마음을 열고 순수한 감정을 받아들이세요.",
    reversedInterpretation: "감정을 차단하거나 사랑을 거부하는 상태입니다.",
    keywords: ["새로운사랑", "감정풍요", "영적깨달음", "내적평화"],
    imageUrl: aceOfCupsCard
  },
  {
    id: 102,
    name: "Two of Cups",
    nameKo: "컵 2",
    type: "minor",
    suit: "cups",
    uprightMeaning: "파트너십, 사랑, 조화, 협력",
    reversedMeaning: "관계 불화, 소통 부족, 이별",
    uprightInterpretation: "서로에 대한 깊은 이해와 사랑이 바탕이 된 관계가 형성되고 있습니다. 파트너십과 협력을 통해 더 큰 성과를 이룰 수 있습니다.",
    reversedInterpretation: "관계에서 갈등이나 소통의 문제가 있는 상태입니다.",
    keywords: ["파트너십", "사랑", "조화", "협력"],
    imageUrl: twoOfCupsCard
  },
  {
    id: 103,
    name: "Three of Cups",
    nameKo: "컵 3",
    type: "minor",
    suit: "cups",
    uprightMeaning: "우정, 축하, 사회적 연결, 기쁨",
    reversedMeaning: "고립, 사회적 문제, 우정 갈등",
    uprightInterpretation: "친구들과 함께 기쁨을 나누고 축하할 일이 생깁니다. 사회적 연결과 우정이 당신에게 힘이 되어줄 것입니다.",
    reversedInterpretation: "사회적 관계에서 어려움이나 갈등이 있는 상태입니다.",
    keywords: ["우정", "축하", "사회적연결", "기쁨"],
    imageUrl: threeOfCupsCard
  },
  {
    id: 104,
    name: "Four of Cups",
    nameKo: "컵 4",
    type: "minor",
    suit: "cups",
    uprightMeaning: "명상, 내적 성찰, 재평가, 기회 놓침",
    reversedMeaning: "새로운 기회, 동기 부여, 행동",
    uprightInterpretation: "현재 상황을 다시 돌아보고 내적 성찰을 통해 새로운 방향을 모색하는 시기입니다.",
    reversedInterpretation: "새로운 기회를 발견하고 행동할 동기를 얻는 시기입니다.",
    keywords: ["명상", "내적성찰", "재평가", "기회"],
    imageUrl: fourOfCupsCard
  },
  {
    id: 105,
    name: "Five of Cups",
    nameKo: "컵 5",
    type: "minor",
    suit: "cups",
    uprightMeaning: "실망, 후회, 상실, 슬픔",
    reversedMeaning: "회복, 용서, 새로운 시작, 희망",
    uprightInterpretation: "상실과 실망감을 경험하고 있지만, 아직 남아있는 것들에 감사하는 마음을 가져야 합니다.",
    reversedInterpretation: "상실의 아픔에서 벗어나 회복하고 있는 상태입니다.",
    keywords: ["실망", "후회", "상실", "회복"],
    imageUrl: fiveOfCupsCard
  },
  {
    id: 106,
    name: "Six of Cups",
    nameKo: "컵 6",
    type: "minor",
    suit: "cups",
    uprightMeaning: "향수, 순수함, 어린 시절, 재회",
    reversedMeaning: "과거 집착, 미래 회피, 현실 도피",
    uprightInterpretation: "과거의 소중한 기억들이 현재의 당신에게 위안과 힘을 주고 있습니다.",
    reversedInterpretation: "과거에 너무 집착하여 현재와 미래를 놓치고 있는 상태입니다.",
    keywords: ["향수", "순수함", "어린시절", "재회"],
    imageUrl: sixOfCupsCard
  },
  {
    id: 107,
    name: "Seven of Cups",
    nameKo: "컵 7",
    type: "minor",
    suit: "cups",
    uprightMeaning: "선택, 환상, 혼란, 기회",
    reversedMeaning: "결정, 명확함, 현실적 접근",
    uprightInterpretation: "많은 선택지 앞에서 혼란스러워하고 있습니다. 환상과 현실을 구분하고 실현 가능한 목표를 선택하세요.",
    reversedInterpretation: "혼란이 정리되고 명확한 결정을 내릴 수 있는 상태입니다.",
    keywords: ["선택", "환상", "혼란", "기회"],
    imageUrl: sevenOfCupsCard
  },
  {
    id: 108,
    name: "Eight of Cups",
    nameKo: "컵 8",
    type: "minor",
    suit: "cups",
    uprightMeaning: "포기, 영적 여행, 새로운 탐구, 이별",
    reversedMeaning: "머물기, 두려움, 변화 거부",
    uprightInterpretation: "현재의 상황을 떠나 새로운 영적 여행을 시작할 때입니다. 안전하지만 만족스럽지 않은 상황을 포기하고 더 깊은 의미를 찾아 나아가세요.",
    reversedInterpretation: "변화를 두려워하여 불만족스러운 상황에 머물러 있는 상태입니다.",
    keywords: ["포기", "영적여행", "새로운탐구", "이별"],
    imageUrl: eightOfCupsCard
  },
  {
    id: 109,
    name: "Nine of Cups",
    nameKo: "컵 9",
    type: "minor",
    suit: "cups",
    uprightMeaning: "만족, 성취, 행복, 풍요",
    reversedMeaning: "불만족, 과도함, 허영",
    uprightInterpretation: "감정적으로 매우 만족스러운 상태입니다. 원하던 것을 얻었고 행복감을 느끼고 있습니다.",
    reversedInterpretation: "겉으로는 만족스러워 보이지만 내적으로는 공허함을 느끼는 상태입니다.",
    keywords: ["만족", "성취", "행복", "풍요"],
    imageUrl: nineOfCupsCard
  },
  {
    id: 110,
    name: "Ten of Cups",
    nameKo: "컵 10",
    type: "minor",
    suit: "cups",
    uprightMeaning: "가족 화합, 완전한 행복, 감정 충족",
    reversedMeaning: "가족 갈등, 불화, 감정 불안",
    uprightInterpretation: "가족과 사랑하는 사람들과의 완전한 화합을 이루는 시기입니다. 감정적으로 매우 충족되고 행복한 상태입니다.",
    reversedInterpretation: "가족이나 가까운 사람들과의 관계에서 불화가 있는 상태입니다.",
    keywords: ["가족화합", "완전한행복", "감정충족", "조화"],
    imageUrl: tenOfCupsCard
  },
  {
    id: 111,
    name: "Page of Cups",
    nameKo: "컵 시종",
    type: "minor",
    suit: "cups",
    uprightMeaning: "창의성, 직관, 새로운 감정, 영감",
    reversedMeaning: "감정 미숙, 창의성 부족, 환상",
    uprightInterpretation: "새로운 창의적 아이디어와 감정적 영감을 받고 있습니다. 직관을 믿고 예술적 표현이나 창작 활동에 도전해보세요.",
    reversedInterpretation: "감정적으로 미숙하거나 창의성이 막힌 상태입니다.",
    keywords: ["창의성", "직관", "새로운감정", "영감"],
    imageUrl: pageOfCupsCard
  },
  {
    id: 112,
    name: "Knight of Cups",
    nameKo: "컵 기사",
    type: "minor",
    suit: "cups",
    uprightMeaning: "로맨스, 매력, 감정적 행동, 이상주의",
    reversedMeaning: "감정 과잉, 비현실적, 변덕",
    uprightInterpretation: "감정에 이끌려 행동하는 시기입니다. 로맨틱한 만남이나 예술적 영감을 통해 새로운 활력을 얻을 수 있습니다.",
    reversedInterpretation: "감정에 너무 휘둘리거나 비현실적인 기대를 하고 있는 상태입니다.",
    keywords: ["로맨스", "매력", "감정적행동", "이상주의"],
    imageUrl: knightOfCupsCard
  },
  {
    id: 113,
    name: "Queen of Cups",
    nameKo: "컵 여왕",
    type: "minor",
    suit: "cups",
    uprightMeaning: "직관, 공감, 감정적 성숙, 보살핌",
    reversedMeaning: "감정 불안, 의존성, 경계 부족",
    uprightInterpretation: "뛰어난 직관력과 공감 능력을 발휘하여 다른 사람들을 이해하고 도울 수 있습니다.",
    reversedInterpretation: "감정적으로 불안하거나 타인에게 과도하게 의존하는 상태입니다.",
    keywords: ["직관", "공감", "감정적성숙", "보살핌"],
    imageUrl: queenOfCupsCard
  },
  {
    id: 114,
    name: "King of Cups",
    nameKo: "컵 왕",
    type: "minor",
    suit: "cups",
    uprightMeaning: "감정적 균형, 연민, 지혜, 리더십",
    reversedMeaning: "감정 조절 실패, 조작, 변덕",
    uprightInterpretation: "감정과 이성의 완벽한 균형을 이루고 있습니다. 연민과 지혜를 바탕으로 한 리더십을 발휘하여 주변 사람들을 이끌어가세요.",
    reversedInterpretation: "감정 조절에 실패하거나 감정을 조작하려는 상태입니다.",
    keywords: ["감정적균형", "연민", "지혜", "리더십"],
    imageUrl: kingOfCupsCard
  },

  // Pentacles Suit - 14 cards
  {
    id: 201,
    name: "Ace of Pentacles",
    nameKo: "펜타클 에이스",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "새로운 기회, 물질적 풍요, 실용성",
    reversedMeaning: "기회 놓침, 물질적 손실, 불안정",
    uprightInterpretation: "새로운 물질적 기회가 다가오고 있습니다. 실용적이고 현실적인 접근을 통해 안정된 기반을 구축할 수 있습니다.",
    reversedInterpretation: "물질적 기회를 놓치거나 불안정한 상태입니다.",
    keywords: ["새로운기회", "물질적풍요", "실용성", "안정"],
    imageUrl: aceOfPentaclesCard
  },
  {
    id: 202,
    name: "Two of Pentacles",
    nameKo: "펜타클 2",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "균형, 다중 과제, 적응성, 변화",
    reversedMeaning: "불균형, 우선순위 혼란, 과부하",
    uprightInterpretation: "여러 가지 일을 동시에 처리하며 균형을 맞춰가고 있습니다. 유연성과 적응력을 발휘하여 변화하는 상황에 잘 대처하고 있습니다.",
    reversedInterpretation: "너무 많은 일로 인해 균형을 잃고 있는 상태입니다.",
    keywords: ["균형", "다중과제", "적응성", "변화"],
    imageUrl: twoOfPentaclesCard
  },
  {
    id: 203,
    name: "Three of Pentacles",
    nameKo: "펜타클 3",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "팀워크, 협업, 기술, 인정",
    reversedMeaning: "갈등, 비협조, 기술 부족",
    uprightInterpretation: "팀워크와 협업을 통해 더 큰 성과를 이룰 수 있습니다. 당신의 기술과 능력이 인정받고 있으며, 다른 사람들과의 협력이 성공의 열쇠입니다.",
    reversedInterpretation: "팀워크에 문제가 있거나 협력이 원활하지 않은 상태입니다.",
    keywords: ["팀워크", "협업", "기술", "인정"],
    imageUrl: threeOfPentaclesCard
  },
  {
    id: 204,
    name: "Four of Pentacles",
    nameKo: "펜타클 4",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "안정, 보안, 절약, 소유",
    reversedMeaning: "인색함, 과도한 통제, 불안정",
    uprightInterpretation: "안정과 보안을 추구하며 재정적 기반을 단단히 다지고 있습니다. 절약과 신중한 관리로 안정을 유지하세요.",
    reversedInterpretation: "과도한 통제나 인색함으로 인해 기회를 놓치고 있는 상태입니다.",
    keywords: ["안정", "보안", "절약", "소유"],
    imageUrl: fourOfPentaclesCard
  },
  {
    id: 205,
    name: "Five of Pentacles",
    nameKo: "펜타클 5",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "어려움, 걱정, 건강 문제, 도움 필요",
    reversedMeaning: "회복, 개선, 도움 받기, 희망",
    uprightInterpretation: "물질적 또는 건강상의 어려움을 겪고 있지만, 도움과 지원을 받을 수 있습니다. 혼자 견디지 말고 주변의 도움을 구하세요.",
    reversedInterpretation: "어려운 상황에서 회복하고 개선의 조짐이 보이는 상태입니다.",
    keywords: ["어려움", "걱정", "건강문제", "도움"],
    imageUrl: fiveOfPentaclesCard
  },
  {
    id: 206,
    name: "Six of Pentacles",
    nameKo: "펜타클 6",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "관대함, 나누기, 균형, 상호 부조",
    reversedMeaning: "불공평, 의존, 착취, 불균형",
    uprightInterpretation: "관대함과 나눔의 정신을 발휘하여 타인을 도울 수 있습니다. 주고받는 균형을 맞춰 상호 부조의 관계를 형성하세요.",
    reversedInterpretation: "불공평한 거래나 일방적인 관계에 있는 상태입니다.",
    keywords: ["관대함", "나누기", "균형", "상호부조"],
    imageUrl: sixOfPentaclesCard
  },
  {
    id: 207,
    name: "Seven of Pentacles",
    nameKo: "펜타클 7",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "인내, 평가, 장기적 계획, 보상",
    reversedMeaning: "조급함, 계획 부족, 결과 부족",
    uprightInterpretation: "인내심을 가지고 장기적인 계획을 세우며 투자한 노력의 결과를 기다리고 있습니다. 현재까지의 진행 상황을 평가하고 필요한 조정을 하세요.",
    reversedInterpretation: "조급함이나 계획 부족으로 인해 원하는 결과를 얻지 못하고 있는 상태입니다.",
    keywords: ["인내", "평가", "장기적계획", "보상"],
    imageUrl: sevenOfPentaclesCard
  },
  {
    id: 208,
    name: "Eight of Pentacles",
    nameKo: "펜타클 8",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "숙련, 전문성, 근면, 완성",
    reversedMeaning: "게으름, 완벽주의, 기술 부족",
    uprightInterpretation: "꾸준한 노력과 연습을 통해 기술을 습득하고 전문성을 발휘하고 있습니다. 근면과 집중으로 완성도를 높여가세요.",
    reversedInterpretation: "게으름이나 완벽주의로 인해 진전이 없는 상태입니다.",
    keywords: ["숙련", "전문성", "근면", "완성"],
    imageUrl: eightOfPentaclesCard
  },
  {
    id: 209,
    name: "Nine of Pentacles",
    nameKo: "펜타클 9",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "성취, 독립, 풍요, 자립",
    reversedMeaning: "과시, 의존, 불안정, 허영",
    uprightInterpretation: "자립과 독립을 통해 물질적 풍요와 성취를 이루었습니다. 자신의 노력으로 얻은 결과를 자랑스럽게 누리세요.",
    reversedInterpretation: "과시나 허영으로 인해 진정한 만족을 얻지 못하고 있는 상태입니다.",
    keywords: ["성취", "독립", "풍요", "자립"],
    imageUrl: nineOfPentaclesCard
  },
  {
    id: 210,
    name: "Ten of Pentacles",
    nameKo: "펜타클 10",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "풍요, 가족 유산, 안정, 전통",
    reversedMeaning: "재정 불안, 가족 문제, 전통 거부",
    uprightInterpretation: "가족과 함께 물질적 풍요와 안정을 누리고 있습니다. 전통과 유산을 통해 다음 세대로 전해질 가치를 만들어가세요.",
    reversedInterpretation: "재정적 불안정이나 가족 내 갈등이 있는 상태입니다.",
    keywords: ["풍요", "가족유산", "안정", "전통"],
    imageUrl: tenOfPentaclesCard
  },
  {
    id: 211,
    name: "Page of Pentacles",
    nameKo: "펜타클 시종",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "학습, 새로운 기회, 실용성, 호기심",
    reversedMeaning: "게으름, 기회 놓침, 비현실적",
    uprightInterpretation: "새로운 학습이나 기회에 대한 호기심과 열정을 보이고 있습니다. 실용적인 접근으로 기술이나 지식을 습득하세요.",
    reversedInterpretation: "게으름이나 비현실적인 기대로 인해 기회를 놓치고 있는 상태입니다.",
    keywords: ["학습", "새로운기회", "실용성", "호기심"],
    imageUrl: pageOfPentaclesCard
  },
  {
    id: 212,
    name: "Knight of Pentacles",
    nameKo: "펜타클 기사",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "근면, 책임감, 신뢰성, 인내",
    reversedMeaning: "게으름, 경직성, 과도한 신중함",
    uprightInterpretation: "근면과 책임감으로 꾸준히 목표를 향해 나아가고 있습니다. 신뢰성과 인내심을 바탕으로 안정적인 성과를 이루세요.",
    reversedInterpretation: "게으름이나 과도한 신중함으로 인해 진전이 없는 상태입니다.",
    keywords: ["근면", "책임감", "신뢰성", "인내"],
    imageUrl: knightOfPentaclesCard
  },
  {
    id: 213,
    name: "Queen of Pentacles",
    nameKo: "펜타클 여왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "풍요, 실용성, 보살핌, 생활력",
    reversedMeaning: "물질주의, 이기심, 과도한 관심",
    uprightInterpretation: "풍요로운 생활력과 실용적인 지혜로 가정과 일을 모두 잘 관리하고 있습니다. 보살핌과 관대함으로 주변을 돌보세요.",
    reversedInterpretation: "물질주의에 치우치거나 과도한 관심으로 인해 부담을 주고 있는 상태입니다.",
    keywords: ["풍요", "실용성", "보살핌", "생활력"],
    imageUrl: queenOfPentaclesCard
  },
  {
    id: 214,
    name: "King of Pentacles",
    nameKo: "펜타클 왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "성공, 리더십, 관리능력, 안정",
    reversedMeaning: "탐욕, 부패, 관리 부족, 불안정",
    uprightInterpretation: "뛰어난 관리능력과 리더십으로 물질적 성공을 이루었습니다. 안정된 기반을 바탕으로 더 큰 성취를 위해 나아가세요.",
    reversedInterpretation: "탐욕이나 부패로 인해 안정이 위협받고 있는 상태입니다.",
    keywords: ["성공", "리더십", "관리능력", "안정"],
    imageUrl: kingOfPentaclesCard
  },

  // Swords Suit - 14 cards  
  {
    id: 301,
    name: "Ace of Swords",
    nameKo: "소드 에이스",
    type: "minor",
    suit: "swords",
    uprightMeaning: "새로운 아이디어, 명확성, 진실, 돌파구",
    reversedMeaning: "혼란, 잘못된 정보, 막힌 사고",
    uprightInterpretation: "새로운 아이디어와 명확한 사고가 문제의 돌파구를 제시합니다. 진실이 밝혀지고 정신적 명료함을 얻게 됩니다.",
    reversedInterpretation: "사고가 혼란스럽거나 잘못된 정보에 휘둘리고 있는 상태입니다.",
    keywords: ["새로운아이디어", "명확성", "진실", "돌파구"],
    imageUrl: aceOfSwordsCard
  },
  {
    id: 302,
    name: "Two of Swords",
    nameKo: "소드 2",
    type: "minor",
    suit: "swords",
    uprightMeaning: "어려운 선택, 균형, 평화, 결정 지연",
    reversedMeaning: "결정, 명확성, 정보 공개",
    uprightInterpretation: "어려운 결정 앞에서 신중하게 고민하고 있습니다. 감정과 이성 사이에서 균형을 찾으며, 충분한 정보를 수집한 후 결정을 내리는 것이 좋습니다.",
    reversedInterpretation: "망설임이 끝나고 명확한 결정을 내릴 수 있는 상태입니다.",
    keywords: ["어려운선택", "균형", "평화", "결정"],
    imageUrl: twoOfSwordsCard
  },
  {
    id: 303,
    name: "Three of Swords",
    nameKo: "소드 3",
    type: "minor",
    suit: "swords",
    uprightMeaning: "슬픔, 상처, 이별, 감정적 고통",
    reversedMeaning: "치유, 용서, 회복, 화해",
    uprightInterpretation: "감정적 상처나 이별의 아픔을 겪고 있습니다. 이는 성장을 위한 과정이므로 슬픔을 억누르지 말고 자연스럽게 받아들이며 치유의 시간을 가지세요.",
    reversedInterpretation: "상처가 치유되고 용서를 통해 회복하고 있는 상태입니다.",
    keywords: ["슬픔", "상처", "이별", "치유"],
    imageUrl: threeOfSwordsCard
  },
  {
    id: 304,
    name: "Four of Swords",
    nameKo: "소드 4",
    type: "minor",
    suit: "swords",
    uprightMeaning: "휴식, 명상, 회복, 평화",
    reversedMeaning: "불안, 재개, 스트레스, 불면",
    uprightInterpretation: "휴식과 명상을 통해 에너지를 회복하고 마음의 평화를 찾는 시기입니다. 바쁜 일상에서 벗어나 자신을 돌보는 시간을 가지세요.",
    reversedInterpretation: "불안이나 스트레스로 인해 휴식을 취하기 어려운 상태입니다.",
    keywords: ["휴식", "명상", "회복", "평화"],
    imageUrl: fourOfSwordsCard
  },
  {
    id: 305,
    name: "Five of Swords",
    nameKo: "소드 5",
    type: "minor",
    suit: "swords",
    uprightMeaning: "갈등, 패배, 불공정, 이기심",
    reversedMeaning: "화해, 용서, 공정, 교훈",
    uprightInterpretation: "갈등이나 경쟁에서 불공정한 방법으로 이기거나 패배를 경험하고 있습니다. 이기심을 버리고 공정한 해결책을 찾아보세요.",
    reversedInterpretation: "갈등이 해결되고 화해와 용서를 통해 평화를 찾는 상태입니다.",
    keywords: ["갈등", "패배", "불공정", "화해"],
    imageUrl: fiveOfSwordsCard
  },
  {
    id: 306,
    name: "Six of Swords",
    nameKo: "소드 6",
    type: "minor",
    suit: "swords",
    uprightMeaning: "이동, 전환, 치유, 평온",
    reversedMeaning: "정체, 저항, 과거 집착, 어려움",
    uprightInterpretation: "어려운 상황에서 벗어나 더 평온한 곳으로 이동하고 있습니다. 과거의 상처를 뒤로 하고 새로운 시작을 위해 나아가세요.",
    reversedInterpretation: "과거에 집착하거나 변화에 저항하여 정체되어 있는 상태입니다.",
    keywords: ["이동", "전환", "치유", "평온"],
    imageUrl: sixOfSwordsCard
  },
  {
    id: 307,
    name: "Seven of Swords",
    nameKo: "소드 7",
    type: "minor",
    suit: "swords",
    uprightMeaning: "속임수, 전략, 회피, 독립",
    reversedMeaning: "정직, 진실, 책임, 직면",
    uprightInterpretation: "속임수나 전략적 접근을 통해 상황을 회피하려 하고 있습니다. 독립적인 행동을 취하되 정직함을 잃지 않도록 주의하세요.",
    reversedInterpretation: "진실을 직면하고 책임감 있게 행동하는 상태입니다.",
    keywords: ["속임수", "전략", "회피", "독립"],
    imageUrl: sevenOfSwordsCard
  },
  {
    id: 308,
    name: "Eight of Swords",
    nameKo: "소드 8",
    type: "minor",
    suit: "swords",
    uprightMeaning: "제약, 속박, 자기 한계, 피해 의식",
    reversedMeaning: "해방, 자유, 극복, 새로운 관점",
    uprightInterpretation: "자신이 만든 한계와 제약에 갇혀 있다고 느끼고 있습니다. 실제로는 많은 선택지가 있으니 새로운 관점으로 상황을 바라보세요.",
    reversedInterpretation: "자신의 한계를 극복하고 새로운 자유를 찾는 상태입니다.",
    keywords: ["제약", "속박", "자기한계", "해방"],
    imageUrl: eightOfSwordsCard
  },
  {
    id: 309,
    name: "Nine of Swords",
    nameKo: "소드 9",
    type: "minor",
    suit: "swords",
    uprightMeaning: "불안, 걱정, 악몽, 두려움",
    reversedMeaning: "회복, 희망, 안정, 극복",
    uprightInterpretation: "불안과 걱정으로 인해 잠을 이루지 못하고 있습니다. 두려움이 현실보다 크게 느껴지니 차분하게 상황을 정리하고 도움을 구하세요.",
    reversedInterpretation: "불안에서 벗어나 희망과 안정을 찾아가는 상태입니다.",
    keywords: ["불안", "걱정", "악몽", "두려움"],
    imageUrl: nineOfSwordsCard
  },
  {
    id: 310,
    name: "Ten of Swords",
    nameKo: "소드 10",
    type: "minor",
    suit: "swords",
    uprightMeaning: "끝, 배신, 고통, 완전한 패배",
    reversedMeaning: "회복, 새로운 시작, 희망, 극복",
    uprightInterpretation: "완전한 끝이나 패배를 경험하고 있습니다. 매우 고통스러운 상황이지만 이는 새로운 시작을 위한 완전한 종료를 의미합니다.",
    reversedInterpretation: "최악의 상황에서 회복하고 새로운 희망을 찾는 상태입니다.",
    keywords: ["끝", "배신", "고통", "새로운시작"],
    imageUrl: tenOfSwordsCard
  },
  {
    id: 311,
    name: "Page of Swords",
    nameKo: "소드 시종",
    type: "minor",
    suit: "swords",
    uprightMeaning: "호기심, 소통, 감시, 학습",
    reversedMeaning: "소문, 험담, 정보 부족, 경솔함",
    uprightInterpretation: "호기심과 학습 욕구가 강하여 새로운 정보를 탐구하고 있습니다. 소통을 통해 지식을 공유하되 신중하게 행동하세요.",
    reversedInterpretation: "소문이나 험담에 휘둘리거나 경솔한 행동을 하고 있는 상태입니다.",
    keywords: ["호기심", "소통", "감시", "학습"],
    imageUrl: pageOfSwordsCard
  },
  {
    id: 312,
    name: "Knight of Swords",
    nameKo: "소드 기사",
    type: "minor",
    suit: "swords",
    uprightMeaning: "충동적, 빠른 행동, 용기, 직진성",
    reversedMeaning: "무모함, 공격성, 경솔함, 충동",
    uprightInterpretation: "빠른 행동력과 용기로 목표를 향해 직진하고 있습니다. 충동적인 성향이 있으니 신중함을 잃지 않도록 주의하세요.",
    reversedInterpretation: "무모함이나 공격성으로 인해 문제를 일으키고 있는 상태입니다.",
    keywords: ["충동적", "빠른행동", "용기", "직진성"],
    imageUrl: knightOfSwordsCard
  },
  {
    id: 313,
    name: "Queen of Swords",
    nameKo: "소드 여왕",
    type: "minor",
    suit: "swords",
    uprightMeaning: "지혜, 독립성, 직관, 명확성",
    reversedMeaning: "냉정함, 비판적, 고립, 원한",
    uprightInterpretation: "지혜와 독립성을 바탕으로 명확한 판단력을 발휘하고 있습니다. 직관과 논리를 균형있게 사용하여 올바른 결정을 내리세요.",
    reversedInterpretation: "지나치게 냉정하거나 비판적이어서 타인과 거리를 두고 있는 상태입니다.",
    keywords: ["지혜", "독립성", "직관", "명확성"],
    imageUrl: queenOfSwordsCard
  },
  {
    id: 314,
    name: "King of Swords",
    nameKo: "소드 왕",
    type: "minor",
    suit: "swords",
    uprightMeaning: "지적 리더십, 공정함, 권위, 논리",
    reversedMeaning: "독재, 냉혹함, 조작, 권위 남용",
    uprightInterpretation: "지적 리더십과 공정한 판단력으로 권위를 발휘하고 있습니다. 논리적 사고와 명확한 소통으로 조직을 이끌어가세요.",
    reversedInterpretation: "독재적 성향이나 냉혹함으로 인해 권위를 남용하고 있는 상태입니다.",
    keywords: ["지적리더십", "공정함", "권위", "논리"],
    imageUrl: kingOfSwordsCard
  },

  // Wands Suit - 14 cards
  {
    id: 401,
    name: "Ace of Wands",
    nameKo: "완드 에이스",
    type: "minor",
    suit: "wands",
    uprightMeaning: "새로운 시작, 영감, 창조력, 열정",
    reversedMeaning: "지연, 영감 부족, 좌절",
    uprightInterpretation: "새로운 프로젝트나 창조적 활동을 시작하기에 완벽한 시기입니다. 강한 영감과 열정이 당신을 이끌고 있으니 주저하지 말고 행동에 옮기세요.",
    reversedInterpretation: "새로운 시작이 지연되거나 영감이 부족한 상태입니다.",
    keywords: ["새로운시작", "영감", "창조력", "열정"],
    imageUrl: aceOfWandsCard
  },
  {
    id: 402,
    name: "Two of Wands",
    nameKo: "완드 2",
    type: "minor",
    suit: "wands",
    uprightMeaning: "계획, 미래 전망, 개인적 힘, 발견",
    reversedMeaning: "계획 부족, 두려움, 미결정",
    uprightInterpretation: "미래에 대한 장기적인 계획을 세우고 있습니다. 개인적인 힘과 영향력을 확장할 기회가 있으니 비전을 구체화하고 실행에 옮기세요.",
    reversedInterpretation: "미래에 대한 불안감이나 계획 수립의 어려움이 있는 상태입니다.",
    keywords: ["계획", "미래전망", "개인적힘", "발견"],
    imageUrl: twoOfWandsCard
  },
  {
    id: 403,
    name: "Three of Wands",
    nameKo: "완드 3",
    type: "minor",
    suit: "wands",
    uprightMeaning: "확장, 예견, 기회, 리더십",
    reversedMeaning: "지연, 좌절, 계획 차질",
    uprightInterpretation: "당신의 노력이 결실을 맺기 시작하고 있습니다. 더 넓은 영역으로 확장할 기회가 다가오고 있으니 리더십을 발휘하여 새로운 영역을 개척하세요.",
    reversedInterpretation: "계획이 예상보다 지연되거나 차질이 생긴 상태입니다.",
    keywords: ["확장", "예견", "기회", "리더십"],
    imageUrl: threeOfWandsCard
  },
  {
    id: 404,
    name: "Four of Wands",
    nameKo: "완드 4",
    type: "minor",
    suit: "wands",
    uprightMeaning: "축하, 안정, 성취, 화합",
    reversedMeaning: "불안정, 갈등, 지연, 준비 부족",
    uprightInterpretation: "목표를 달성하고 안정을 이루어 축하할 일이 생겼습니다. 주변 사람들과 화합하며 성취를 함께 나누세요.",
    reversedInterpretation: "불안정하거나 갈등으로 인해 축하가 지연되고 있는 상태입니다.",
    keywords: ["축하", "안정", "성취", "화합"],
    imageUrl: fourOfWandsCard
  },
  {
    id: 405,
    name: "Five of Wands",
    nameKo: "완드 5",
    type: "minor",
    suit: "wands",
    uprightMeaning: "경쟁, 갈등, 도전, 의견 차이",
    reversedMeaning: "협력, 화해, 갈등 해결, 타협",
    uprightInterpretation: "경쟁이나 갈등 상황에 놓여 있습니다. 의견 차이를 건설적으로 해결하며 도전을 통해 성장할 수 있는 기회로 삼으세요.",
    reversedInterpretation: "갈등이 해결되고 협력을 통해 문제를 해결하는 상태입니다.",
    keywords: ["경쟁", "갈등", "도전", "의견차이"],
    imageUrl: fiveOfWandsCard
  },
  {
    id: 406,
    name: "Six of Wands",
    nameKo: "완드 6",
    type: "minor",
    suit: "wands",
    uprightMeaning: "승리, 성공, 인정, 리더십",
    reversedMeaning: "실패, 인정 부족, 자만, 지연",
    uprightInterpretation: "승리와 성공을 거두어 다른 사람들의 인정을 받고 있습니다. 리더십을 발휘하여 더 큰 성과를 이루어가세요.",
    reversedInterpretation: "실패나 인정 부족으로 인해 자신감이 떨어진 상태입니다.",
    keywords: ["승리", "성공", "인정", "리더십"],
    imageUrl: sixOfWandsCard
  },
  {
    id: 407,
    name: "Seven of Wands",
    nameKo: "완드 7",
    type: "minor",
    suit: "wands",
    uprightMeaning: "방어, 도전, 용기, 고수",
    reversedMeaning: "포기, 압도, 방어 실패, 피로",
    uprightInterpretation: "도전과 압력에 맞서 용기 있게 자신의 위치를 지키고 있습니다. 어려운 상황에서도 포기하지 말고 끝까지 버텨내세요.",
    reversedInterpretation: "압도적인 도전 앞에서 포기하거나 방어에 실패한 상태입니다.",
    keywords: ["방어", "도전", "용기", "고수"],
    imageUrl: sevenOfWandsCard
  },
  {
    id: 408,
    name: "Eight of Wands",
    nameKo: "완드 8",
    type: "minor",
    suit: "wands",
    uprightMeaning: "속도, 진전, 소통, 활동",
    reversedMeaning: "지연, 좌절, 소통 부족, 조급함",
    uprightInterpretation: "빠른 진전과 활발한 소통으로 상황이 급속도로 발전하고 있습니다. 기회를 놓치지 말고 적극적으로 행동하세요.",
    reversedInterpretation: "지연이나 소통 부족으로 인해 진전이 없는 상태입니다.",
    keywords: ["속도", "진전", "소통", "활동"],
    imageUrl: eightOfWandsCard
  },
  {
    id: 409,
    name: "Nine of Wands",
    nameKo: "완드 9",
    type: "minor",
    suit: "wands",
    uprightMeaning: "인내, 방어, 경험, 마지막 시도",
    reversedMeaning: "포기, 의심, 방어 해제, 피로",
    uprightInterpretation: "많은 시련을 겪었지만 마지막 시도를 위해 인내하고 있습니다. 경험을 바탕으로 한 방어력이 있으니 끝까지 버텨내세요.",
    reversedInterpretation: "지속적인 시련으로 인해 포기하거나 의심하고 있는 상태입니다.",
    keywords: ["인내", "방어", "경험", "마지막시도"],
    imageUrl: nineOfWandsCard
  },
  {
    id: 410,
    name: "Ten of Wands",
    nameKo: "완드 10",
    type: "minor",
    suit: "wands",
    uprightMeaning: "부담, 책임, 과로, 완성",
    reversedMeaning: "해방, 위임, 부담 해소, 포기",
    uprightInterpretation: "과도한 부담과 책임으로 인해 힘들어하고 있지만 완성을 위해 노력하고 있습니다. 필요하다면 도움을 요청하거나 일을 분담하세요.",
    reversedInterpretation: "부담에서 해방되거나 일을 위임하여 해소하는 상태입니다.",
    keywords: ["부담", "책임", "과로", "완성"],
    imageUrl: tenOfWandsCard
  },
  {
    id: 411,
    name: "Page of Wands",
    nameKo: "완드 시종",
    type: "minor",
    suit: "wands",
    uprightMeaning: "열정, 호기심, 자유, 모험",
    reversedMeaning: "무모함, 계획 부족, 산만함, 좌절",
    uprightInterpretation: "열정과 호기심으로 새로운 모험을 시작하려 합니다. 자유로운 사고와 창의적 접근으로 기회를 탐색하세요.",
    reversedInterpretation: "무모함이나 계획 부족으로 인해 좌절을 경험하고 있는 상태입니다.",
    keywords: ["열정", "호기심", "자유", "모험"],
    imageUrl: pageOfWandsCard
  },
  {
    id: 412,
    name: "Knight of Wands",
    nameKo: "완드 기사",
    type: "minor",
    suit: "wands",
    uprightMeaning: "행동력, 모험, 충동, 열정",
    reversedMeaning: "무모함, 성급함, 좌절, 분노",
    uprightInterpretation: "강한 행동력과 모험 정신으로 목표를 향해 돌진하고 있습니다. 열정적인 에너지를 긍정적으로 활용하되 신중함을 잃지 마세요.",
    reversedInterpretation: "무모함이나 성급함으로 인해 좌절이나 분노를 경험하고 있는 상태입니다.",
    keywords: ["행동력", "모험", "충동", "열정"],
    imageUrl: knightOfWandsCard
  },
  {
    id: 413,
    name: "Queen of Wands",
    nameKo: "완드 여왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "자신감, 카리스마, 창조성, 리더십",
    reversedMeaning: "질투, 이기심, 지배욕, 감정 기복",
    uprightInterpretation: "자신감과 카리스마로 창조적인 리더십을 발휘하고 있습니다. 따뜻한 마음과 강한 의지로 주변 사람들을 이끌어가세요.",
    reversedInterpretation: "질투나 이기심으로 인해 감정 기복이 심한 상태입니다.",
    keywords: ["자신감", "카리스마", "창조성", "리더십"],
    imageUrl: queenOfWandsCard
  },
  {
    id: 414,
    name: "King of Wands",
    nameKo: "완드 왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "리더십, 비전, 성취, 영향력",
    reversedMeaning: "독재, 성급함, 권위 남용, 충동",
    uprightInterpretation: "강력한 리더십과 명확한 비전으로 큰 성취를 이루고 있습니다. 영향력을 긍정적으로 활용하여 더 큰 목표를 달성하세요.",
    reversedInterpretation: "독재적 성향이나 권위 남용으로 인해 문제가 생기고 있는 상태입니다.",
    keywords: ["리더십", "비전", "성취", "영향력"],
    imageUrl: kingOfWandsCard
  }
];

// 기존 TAROT_CARDS를 새로운 완전한 덱으로 교체
export const TAROT_CARDS = COMPLETE_TAROT_DECK;

// 기존 함수들 유지
export function generateOverallReading(cards: any[], isPremium: boolean = false): string {
  if (cards.length === 0) return "카드를 선택해주세요.";

  if (isPremium) {
    return getCjtTarotMasterStyleInterpretation(cards);
  } else {
    return getSimpleInterpretation(cards);
  }
}

function getSimpleInterpretation(cards: any[]): string {
  const cardNames = cards.map(card => card.nameKo).join(", ");
  return `선택하신 카드들(${cardNames})이 전하는 메시지입니다. 각 카드의 의미를 참고하여 현재 상황을 이해하고 앞으로 나아가는 데 도움이 되시길 바랍니다.`;
}

function getCjtTarotMasterStyleInterpretation(cards: any[]): string {
  const positions = ["현재 상황", "장애물", "조언", "미래 결과"];
  
  let reading = "## 🔮 종합 해석\n\n";
  
  cards.forEach((card, index) => {
    if (index < positions.length) {
      reading += `**${positions[index]} - ${card.nameKo}**\n`;
      reading += `${card.uprightInterpretation}\n\n`;
    }
  });
  
  reading += `**🌟 전체적인 메시지**\n`;
  reading += analyzeCardCombination(cards);
  
  return reading;
}

function analyzeCardCombination(cards: any[]): string {
  const energyTypes = cards.map(card => {
    if (card.keywords.includes("변화") || card.keywords.includes("새시작")) return "변화";
    if (card.keywords.includes("성공") || card.keywords.includes("승리")) return "성공";
    if (card.keywords.includes("사랑") || card.keywords.includes("조화")) return "사랑";
    return "안정";
  });

  let analysis = "";
  const positiveCount = energyTypes.filter(e => e === "성공").length;
  const changeCount = energyTypes.filter(e => e === "변화").length;
  
  if (positiveCount >= 2) {
    analysis += "전체적으로 매우 긍정적인 에너지가 흐르고 있어 좋은 결과를 기대할 수 있습니다.";
  } else if (changeCount >= 2) {
    analysis += "큰 변화의 시기이므로 열린 마음으로 새로운 기회를 받아들이세요.";
  } else {
    analysis += "인내심을 가지고 한 걸음씩 나아가면 원하는 목표에 도달할 수 있습니다.";
  }
  
  return analysis;
}

export function generatePersonalizedReading(userQuestion: string, cardNames: string[]): string {
  if (cardNames.length < 3) return "맞춤형 리딩을 위해 3장의 카드가 필요합니다.";
  
  const questionType = getQuestionCategory(userQuestion);
  const cards = cardNames.map(name => TAROT_CARDS.find(card => card.nameKo === name || card.name === name)).filter(Boolean);
  
  let reading = `"${userQuestion}"에 대한 타로의 답변입니다.\n\n`;
  
  // 질문 유형별 맞춤 해석
  switch (questionType) {
    case "love":
      reading += generateLoveReading(cards);
      break;
    case "career":
      reading += generateCareerReading(cards);
      break;
    case "money":
      reading += generateMoneyReading(cards);
      break;
    case "health":
      reading += generateHealthReading(cards);
      break;
    case "growth":
      reading += generateGrowthReading(cards);
      break;
    default:
      reading += generateGeneralReading(cards);
  }
  
  return reading;
}

function getQuestionCategory(question: string): string {
  const loveKeywords = ["사랑", "연애", "결혼", "애인", "남친", "여친", "짝사랑", "이별"];
  const careerKeywords = ["직업", "직장", "회사", "일", "취업", "이직", "승진", "사업"];
  const moneyKeywords = ["돈", "재물", "투자", "주식", "부", "재정", "수입"];
  const healthKeywords = ["건강", "몸", "병", "치료", "회복"];
  const growthKeywords = ["성장", "발전", "공부", "학습", "능력", "실력"];
  
  if (loveKeywords.some(keyword => question.includes(keyword))) return "love";
  if (careerKeywords.some(keyword => question.includes(keyword))) return "career";
  if (moneyKeywords.some(keyword => question.includes(keyword))) return "money";
  if (healthKeywords.some(keyword => question.includes(keyword))) return "health";
  if (growthKeywords.some(keyword => question.includes(keyword))) return "growth";
  
  return "general";
}

function generateLoveReading(cards: any[]): string {
  return `💕 **연애 운세 해석**\n\n${cards.map((card, i) => 
    `**${i + 1}번째 카드 - ${card.nameKo}**: ${card.uprightInterpretation.replace(".", ". 연애에서는 ")}`
  ).join("\n\n")}\n\n❤️ 전체적으로 사랑에 대한 따뜻한 메시지가 전해지고 있습니다.`;
}

function generateCareerReading(cards: any[]): string {
  return `💼 **직장/진로 운세 해석**\n\n${cards.map((card, i) => 
    `**${i + 1}번째 카드 - ${card.nameKo}**: ${card.uprightInterpretation.replace(".", ". 직업적으로는 ")}`
  ).join("\n\n")}\n\n🎯 커리어 발전을 위한 중요한 시기입니다.`;
}

function generateMoneyReading(cards: any[]): string {
  return `💰 **금전 운세 해석**\n\n${cards.map((card, i) => 
    `**${i + 1}번째 카드 - ${card.nameKo}**: ${card.uprightInterpretation.replace(".", ". 재정적으로는 ")}`
  ).join("\n\n")}\n\n💎 현명한 금전 관리가 필요한 시기입니다.`;
}

function generateHealthReading(cards: any[]): string {
  return `🌿 **건강 운세 해석**\n\n${cards.map((card, i) => 
    `**${i + 1}번째 카드 - ${card.nameKo}**: ${card.uprightInterpretation.replace(".", ". 건강 면에서는 ")}`
  ).join("\n\n")}\n\n✨ 몸과 마음의 균형을 맞춰가세요.`;
}

function generateGrowthReading(cards: any[]): string {
  return `📚 **성장/학업 운세 해석**\n\n${cards.map((card, i) => 
    `**${i + 1}번째 카드 - ${card.nameKo}**: ${card.uprightInterpretation.replace(".", ". 성장 과정에서는 ")}`
  ).join("\n\n")}\n\n🌱 배움과 성장의 기회가 다가오고 있습니다.`;
}

function generateGeneralReading(cards: any[]): string {
  return `🔮 **종합 운세 해석**\n\n${cards.map((card, i) => 
    `**${i + 1}번째 카드 - ${card.nameKo}**: ${card.uprightInterpretation}`
  ).join("\n\n")}\n\n⭐ 우주의 지혜가 당신에게 전하는 메시지입니다.`;
}

export function generateRandomPosition(): 'upright' | 'reversed' {
  return 'upright'; // 항상 정방향으로 고정
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
  if (!card) return "새로운 카드가 준비되면 해석이 가능합니다.";
  return card.uprightInterpretation; // 항상 정방향 해석만 사용
}

export function shuffleCards(cards: TarotCard[]): TarotCard[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}