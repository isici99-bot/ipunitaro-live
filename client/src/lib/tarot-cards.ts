import { TarotCard } from "@shared/schema";

// 깨끗한 타로 카드 데이터 구조
// WebP 형식의 새로운 카드들을 위한 준비

export const TAROT_CARDS: TarotCard[] = [
  // Major Arcana Cards - 새로운 WebP 형식
  {
    id: 1,
    name: "The Magician",
    nameKo: "마법사",
    type: "major",
    uprightMeaning: "의지력, 창조력, 능력, 집중력",
    reversedMeaning: "능력 부족, 의지력 약화, 조작",
    uprightInterpretation: "당신 안에 무한한 가능성이 있습니다. 의지와 집중력으로 원하는 것을 창조할 수 있는 시기입니다. 모든 도구와 능력이 갖춰져 있으니 자신감을 가지고 행동하세요.",
    reversedInterpretation: "능력을 의심하거나 집중력이 부족한 상태입니다.",
    keywords: ["의지", "창조", "능력", "집중"],
    imageUrl: "@assets/magician_1752564398946.webp"
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "교황",
    type: "major",
    uprightMeaning: "전통, 교육, 영성, 지혜 전수",
    reversedMeaning: "고정관념, 권위 거부, 독단",
    uprightInterpretation: "전통적인 지혜와 가르침이 필요한 시기입니다. 멘토나 스승의 조언을 구하거나, 체계적인 학습을 통해 성장할 수 있습니다. 영적인 가르침에 마음을 열어보세요.",
    reversedInterpretation: "기존의 권위나 관습에 의문을 제기하는 시기입니다.",
    keywords: ["전통", "교육", "영성", "지혜"],
    imageUrl: "@assets/hierophant_1752564398943.webp"
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "승리, 의지력, 자제력, 성공",
    reversedMeaning: "패배, 통제 불능, 방향성 상실",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 나아가는 시기입니다. 상반된 힘들을 조화롭게 통제하여 승리를 쟁취할 수 있습니다. 자신감을 가지고 전진하세요.",
    reversedInterpretation: "방향을 잃거나 통제력을 상실한 상태입니다.",
    keywords: ["승리", "의지", "자제력", "성공"],
    imageUrl: "@assets/chariot_1752564398941.webp"
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    type: "major",
    uprightMeaning: "용기, 인내, 자제력, 부드러운 힘",
    reversedMeaning: "나약함, 자제력 부족, 분노",
    uprightInterpretation: "물리적 힘보다는 정신적, 감정적 힘이 필요한 시기입니다. 인내와 사랑으로 어려움을 극복할 수 있습니다. 자신의 내면의 힘을 믿고 차분하게 대처하세요.",
    reversedInterpretation: "감정 조절이 어렵거나 내적 힘이 부족한 상태입니다.",
    keywords: ["용기", "인내", "자제력", "내적힘"],
    imageUrl: "@assets/strength_1752564398946.webp"
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "공정함, 균형, 진실, 책임",
    reversedMeaning: "불공정, 편견, 거짓, 책임 회피",
    uprightInterpretation: "공정하고 균형잡힌 판단이 필요한 시기입니다. 진실과 정의가 밝혀지며, 과거의 행동에 대한 결과를 받게 됩니다. 정직하고 공정한 태도를 유지하세요.",
    reversedInterpretation: "불공정한 대우를 받거나 편견에 사로잡혀 있는 상태입니다.",
    keywords: ["공정", "균형", "진실", "책임"],
    imageUrl: "@assets/justice_1752564398945.webp"
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 사람",
    type: "major",
    uprightMeaning: "희생, 인내, 새로운 관점, 깨달음",
    reversedMeaning: "무의미한 희생, 지연, 막힘",
    uprightInterpretation: "현재 상황을 새로운 관점에서 바라볼 필요가 있습니다. 잠시 멈춰서 내면을 성찰하고 기다리는 것이 최선의 선택일 수 있습니다. 인내심을 가지고 때를 기다리세요.",
    reversedInterpretation: "무의미한 기다림이나 불필요한 희생을 하고 있는 상태입니다.",
    keywords: ["희생", "인내", "관점변화", "깨달음"],
    imageUrl: "@assets/hanged man_1752564398942.webp"
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 종료, 재생, 새로운 시작",
    reversedMeaning: "변화 거부, 정체, 끝나지 않는 상황",
    uprightInterpretation: "큰 변화와 변혁의 시기입니다. 무언가가 끝나고 새로운 것이 시작됩니다. 변화를 두려워하지 말고 받아들이세요. 이는 성장과 발전을 위한 자연스러운 과정입니다.",
    reversedInterpretation: "필요한 변화를 거부하거나 정체되어 있는 상태입니다.",
    keywords: ["변화", "종료", "재생", "새시작"],
    imageUrl: "@assets/death_1752564398942.webp"
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    type: "major",
    uprightMeaning: "조화, 균형, 절제, 융합",
    reversedMeaning: "불균형, 과도함, 조화 부족",
    uprightInterpretation: "서로 다른 요소들을 조화롭게 결합하는 시기입니다. 절제와 인내심을 가지고 점진적으로 목표를 달성해 나가세요. 극단을 피하고 중도의 길을 걸으세요.",
    reversedInterpretation: "불균형이나 과도함으로 인해 조화가 깨진 상태입니다.",
    keywords: ["조화", "균형", "절제", "융합"],
    imageUrl: "@assets/temperance_1752564398947.webp"
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "유혹, 속박, 물질주의, 중독",
    reversedMeaning: "해방, 자유, 극복, 깨달음",
    uprightInterpretation: "물질적 욕망이나 나쁜 습관에 얽매여 있는 상태입니다. 자신을 속박하는 것들을 인식하고 이를 극복할 의지가 필요합니다. 진정한 자유를 위해 용기를 내세요.",
    reversedInterpretation: "속박에서 벗어나거나 나쁜 습관을 극복하는 시기입니다.",
    keywords: ["유혹", "속박", "물질주의", "극복"],
    imageUrl: "@assets/the devil_1752564398948.webp"
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    type: "major",
    uprightMeaning: "성공, 기쁨, 활력, 긍정",
    reversedMeaning: "실망, 지연, 에너지 부족",
    uprightInterpretation: "밝고 긍정적인 에너지가 가득한 시기입니다. 성공과 기쁨, 풍요로움이 당신을 기다리고 있습니다. 자신감을 가지고 당당하게 앞으로 나아가세요. 모든 일이 순조롭게 풀릴 것입니다.",
    reversedInterpretation: "일시적인 어려움이나 지연이 있을 수 있는 상태입니다.",
    keywords: ["성공", "기쁨", "활력", "긍정"],
    imageUrl: "@assets/sun_1752564398947.webp"
  },
  {
    id: 20,
    name: "The Judgement",
    nameKo: "심판",
    type: "major",
    uprightMeaning: "깨달음, 재생, 용서, 새로운 기회",
    reversedMeaning: "후회, 자기비판, 기회 놓침",
    uprightInterpretation: "과거를 돌아보고 깨달음을 얻는 시기입니다. 자신과 타인을 용서하고 새로운 기회를 맞이할 준비를 하세요. 영적인 각성과 함께 새로운 삶의 단계가 시작됩니다.",
    reversedInterpretation: "과거에 얽매여 있거나 자기 자신을 과도하게 비판하는 상태입니다.",
    keywords: ["깨달음", "재생", "용서", "기회"],
    imageUrl: "@assets/judgement_1752564398945.webp"
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 수레바퀴",
    type: "major",
    uprightMeaning: "운명, 기회, 변화의 바퀴, 행운",
    reversedMeaning: "불운, 통제 불능, 나쁜 타이밍",
    uprightInterpretation: "운명의 바퀴가 돌아가며 새로운 기회가 다가오고 있습니다. 변화를 받아들이고 흐름에 맞춰 행동하세요. 좋은 운이 따를 것입니다.",
    reversedInterpretation: "일시적인 불운이나 예상치 못한 변화에 직면한 상태입니다.",
    keywords: ["운명", "기회", "변화", "행운"],
    imageUrl: "@assets/wheel of fortune_1752564826842.webp"
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    type: "major",
    uprightMeaning: "급작스런 변화, 깨달음, 해방, 파괴와 재건",
    reversedMeaning: "내적 변화, 점진적 변화, 저항",
    uprightInterpretation: "기존의 틀이 무너지고 새로운 것이 시작되는 급격한 변화의 시기입니다. 충격적일 수 있지만 이는 더 나은 미래를 위한 필요한 과정입니다.",
    reversedInterpretation: "내면에서 일어나는 변화나 점진적인 깨달음의 과정입니다.",
    keywords: ["급변", "깨달음", "해방", "재건"],
    imageUrl: "@assets/the tower_1752564826841.webp"
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    type: "major",
    uprightMeaning: "완성, 성취, 조화, 성공",
    reversedMeaning: "미완성, 지연, 목표 부족",
    uprightInterpretation: "모든 것이 완성되고 조화를 이루는 최고의 성취 상태입니다. 긴 여정이 성공적으로 마무리되며 새로운 단계로 나아갈 준비가 되었습니다.",
    reversedInterpretation: "아직 완성되지 않은 과정이나 최종 목표에 도달하지 못한 상태입니다.",
    keywords: ["완성", "성취", "조화", "성공"],
    imageUrl: "@assets/world_1752564826843.webp"
  },
  // Minor Arcana - Cups Suit (컵 슈트)
  {
    id: 101,
    name: "Ace of Cups",
    nameKo: "컵 에이스",
    type: "minor",
    suit: "cups",
    uprightMeaning: "새로운 사랑, 감정의 시작, 영감, 직감",
    reversedMeaning: "감정 차단, 사랑의 상실, 영감 부족",
    uprightInterpretation: "새로운 감정이나 사랑이 시작되는 시기입니다. 마음을 열고 새로운 관계나 창작 활동에 몰입해보세요. 직감을 믿고 따라가세요.",
    reversedInterpretation: "감정적으로 막혀있거나 새로운 시작을 받아들이지 못하는 상태입니다.",
    keywords: ["새사랑", "감정", "영감", "직감"],
    imageUrl: "@assets/ace of cups_1752564849347.webp"
  },
  {
    id: 104,
    name: "Four of Cups",
    nameKo: "컵 4",
    type: "minor",
    suit: "cups",
    uprightMeaning: "무관심, 지루함, 명상, 내적 성찰",
    reversedMeaning: "새로운 기회, 동기 부여, 관심 회복",
    uprightInterpretation: "현재 상황에 만족하지 못하거나 무언가 빠진 느낌이 듭니다. 내면을 돌아보고 진정으로 원하는 것이 무엇인지 생각해보세요.",
    reversedInterpretation: "새로운 기회에 관심을 갖거나 동기를 되찾는 시기입니다.",
    keywords: ["무관심", "성찰", "명상", "재평가"],
    imageUrl: "@assets/four of cups_1752564849350.webp"
  },
  {
    id: 105,
    name: "Five of Cups",
    nameKo: "컵 5",
    type: "minor",
    suit: "cups",
    uprightMeaning: "상실, 후회, 슬픔, 실망",
    reversedMeaning: "회복, 용서, 앞으로 나아감, 새로운 희망",
    uprightInterpretation: "상실이나 실망감을 겪고 있지만, 아직 남아있는 기회들이 있습니다. 과거에 매몰되지 말고 앞으로 나아갈 용기를 내세요.",
    reversedInterpretation: "슬픔에서 벗어나 새로운 희망을 찾아가는 회복의 시기입니다.",
    keywords: ["상실", "후회", "회복", "희망"],
    imageUrl: "@assets/five of cups_1752564849349.webp"
  },
  {
    id: 108,
    name: "Eight of Cups",
    nameKo: "컵 8",
    type: "minor",
    suit: "cups",
    uprightMeaning: "포기, 떠남, 새로운 길, 영적 여행",
    reversedMeaning: "도피, 회피, 두려움, 변화 거부",
    uprightInterpretation: "현재 상황을 떠나 더 높은 목적을 추구해야 할 시기입니다. 어려운 결정이지만 영적 성장을 위해 필요한 여행입니다.",
    reversedInterpretation: "필요한 변화를 피하거나 두려움 때문에 현재에 머물러 있는 상태입니다.",
    keywords: ["포기", "여행", "성장", "탐구"],
    imageUrl: "@assets/eight of cups_1752564849348.webp"
  },
  {
    id: 109,
    name: "Nine of Cups",
    nameKo: "컵 9",
    type: "minor",
    suit: "cups",
    uprightMeaning: "만족, 소원 성취, 행복, 성공",
    reversedMeaning: "불만족, 과욕, 공허함, 피상적 행복",
    uprightInterpretation: "소원이 이루어지고 만족스러운 결과를 얻는 행복한 시기입니다. 지금까지의 노력이 결실을 맺어 기쁨을 누릴 수 있습니다.",
    reversedInterpretation: "겉으로는 성공했지만 내적으로는 공허함을 느끼는 상태입니다.",
    keywords: ["만족", "성취", "행복", "결실"],
    imageUrl: "@assets/nine of cups_1752564849353.webp"
  },
  {
    id: 111,
    name: "Page of Cups",
    nameKo: "컵 페이지",
    type: "minor",
    suit: "cups",
    uprightMeaning: "창조성, 순수함, 새로운 감정, 예술적 영감",
    reversedMeaning: "감정적 미성숙, 창조력 부족, 현실 도피",
    uprightInterpretation: "새로운 창작 활동이나 감정적 경험이 시작되는 시기입니다. 순수한 마음으로 예술이나 창작에 몰입해보세요.",
    reversedInterpretation: "감정적으로 미성숙하거나 창조적 에너지가 막혀있는 상태입니다.",
    keywords: ["창조", "순수", "영감", "예술"],
    imageUrl: "@assets/page of cups_1752564849353.webp"
  },
  {
    id: 112,
    name: "Knight of Cups",
    nameKo: "컵 기사",
    type: "minor",
    suit: "cups",
    uprightMeaning: "로맨스, 매력, 감정적 여행, 이상주의",
    reversedMeaning: "감정 과잉, 현실성 부족, 변덕",
    uprightInterpretation: "감정이 풍부하고 로맨틱한 시기입니다. 이상을 추구하며 감정에 따라 행동하는 것이 좋은 결과를 가져올 것입니다.",
    reversedInterpretation: "감정에 치우쳐 현실을 보지 못하거나 변덕스러운 행동을 하는 상태입니다.",
    keywords: ["로맨스", "매력", "이상", "감성"],
    imageUrl: "@assets/knight of cups_1752564849352.webp"
  },
  {
    id: 113,
    name: "Queen of Cups",
    nameKo: "컵 여왕",
    type: "minor",
    suit: "cups",
    uprightMeaning: "직관력, 공감능력, 감정적 지혜, 보살핌",
    reversedMeaning: "감정적 불안정, 과민성, 의존성",
    uprightInterpretation: "강한 직관력과 공감능력을 발휘하여 타인을 돌보고 이해하는 시기입니다. 감정적 지혜로 상황을 판단하세요.",
    reversedInterpretation: "감정적으로 불안정하거나 타인에게 과도하게 의존하는 상태입니다.",
    keywords: ["직관", "공감", "지혜", "보살핌"],
    imageUrl: "@assets/queen of cups_1752564849353.webp"
  },
  {
    id: 114,
    name: "King of Cups",
    nameKo: "컵 왕",
    type: "minor",
    suit: "cups",
    uprightMeaning: "감정적 성숙, 균형, 지혜로운 조언, 자비",
    reversedMeaning: "감정 조절 실패, 변덕, 조작",
    uprightInterpretation: "감정적으로 성숙하고 균형잡힌 상태입니다. 지혜로운 조언을 해줄 수 있고, 자비로운 마음으로 타인을 대할 수 있습니다.",
    reversedInterpretation: "감정 조절이 어렵거나 감정을 이용해 타인을 조작하려는 상태입니다.",
    keywords: ["성숙", "균형", "지혜", "자비"],
    imageUrl: "@assets/king of cups_1752564849351.webp"
  },
  // 특별 카드: Ipuni (브랜드 특별 카드)
  {
    id: 100,
    name: "Ipuni",
    nameKo: "이푸니",
    type: "major",
    uprightMeaning: "순수, 직감, 마법적 지혜, 영적 안내",
    reversedMeaning: "혼란, 방향성 상실, 직감 차단",
    uprightInterpretation: "순수한 마음으로 직감을 따르세요. 이푸니의 마법적 지혜가 당신을 올바른 길로 안내할 것입니다. 복잡하게 생각하지 말고 마음의 소리에 귀 기울이세요.",
    reversedInterpretation: "직감이 흐려지거나 순수함을 잃어가는 상태입니다.",
    keywords: ["순수", "직감", "마법", "안내"],
    imageUrl: "@assets/ipuni_1752564398944.webp"
  }
];

// 필수 함수들
export function generateOverallReading(cards: any[], isPremium: boolean = false): string {
  if (isPremium) {
    return getCjtTarotMasterStyleInterpretation(cards);
  } else {
    return getSimpleInterpretation(cards);
  }
}

function getSimpleInterpretation(cards: any[]): string {
  if (cards.length === 0) {
    return "카드를 선택해주세요.";
  }
  
  let interpretation = "";
  interpretation += "**카드 종합 분석**\n\n";
  
  // 각 카드의 기본적인 의미 요약
  cards.forEach((card, index) => {
    const positionNames = ["현재 상황", "장애물", "조언", "미래 결과"];
    interpretation += `**${positionNames[index]}** - ${card.nameKo}: ${card.uprightMeaning}\n\n`;
  });
  
  interpretation += "**종합 메시지**\n\n";
  interpretation += analyzeCardCombination(cards);
  
  return interpretation;
}

function getCjtTarotMasterStyleInterpretation(cards: any[]): string {
  if (cards.length === 0) {
    return "카드를 선택해주세요.";
  }
  
  let interpretation = "";
  interpretation += "## 🔮 전문 타로 마스터 해석\n\n";
  
  // 각 포지션별 상세 분석
  const positionNames = ["현재 상황", "장애물과 도전", "조언과 지혜", "미래 결과"];
  const positionAnalysis = [
    "현재 당신이 마주하고 있는 에너지와 상황을 나타냅니다.",
    "극복해야 할 장애물이나 주의해야 할 요소들을 보여줍니다.",
    "현명한 선택을 위한 우주의 지혜와 조언입니다.",
    "현재의 길을 계속 걸어갔을 때 맞이하게 될 결과입니다."
  ];
  
  cards.forEach((card, index) => {
    interpretation += `### ${positionNames[index]} - ${card.nameKo}\n`;
    interpretation += `*${positionAnalysis[index]}*\n\n`;
    interpretation += `**핵심 키워드**: ${card.keywords.join(', ')}\n\n`;
    interpretation += `${card.uprightInterpretation}\n\n`;
  });
  
  interpretation += "### 🌟 종합적인 영적 메시지\n\n";
  interpretation += analyzeCardCombination(cards);
  
  return interpretation;
}

function analyzeCardCombination(cards: any[]): string {
  if (cards.length < 4) return "완전한 리딩을 위해 4장의 카드가 필요합니다.";
  
  const [current, obstacle, advice, future] = cards;
  
  let analysis = "";
  
  // 현재 상황과 장애물의 관계 분석
  analysis += `현재 **${current.nameKo}**의 에너지가 흐르는 가운데, **${obstacle.nameKo}**라는 도전이 당신 앞에 놓여 있습니다. `;
  
  // 조언 카드의 해결책 제시
  analysis += `이를 극복하기 위해서는 **${advice.nameKo}**의 지혜가 필요합니다. `;
  
  // 미래 결과와 전체적인 흐름
  analysis += `이 조언을 따른다면 **${future.nameKo}**의 긍정적인 결과를 맞이할 수 있을 것입니다.\n\n`;
  
  // 카드들의 에너지 흐름 분석
  const energyTypes = cards.map(card => {
    if (card.keywords.includes("성공") || card.keywords.includes("기쁨") || card.keywords.includes("승리")) return "긍정";
    if (card.keywords.includes("변화") || card.keywords.includes("도전") || card.keywords.includes("극복")) return "변화";
    if (card.keywords.includes("인내") || card.keywords.includes("지혜") || card.keywords.includes("깨달음")) return "성장";
    return "중립";
  });
  
  const positiveCount = energyTypes.filter(e => e === "긍정").length;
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