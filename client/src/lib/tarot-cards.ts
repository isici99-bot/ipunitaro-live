import { TarotCard, SelectedCard } from "@shared/schema";

// Import actual card images
import chariotImage from "@assets/chariot_1752571327917.webp";
import deathImage from "@assets/death_1752571327918.webp";
import hangedManImage from "@assets/hanged man_1752571327918.webp";
import hierophantImage from "@assets/hierophant_1752571327918.webp";
import ipuniImage from "@assets/ipuni_1752571327919.webp";
import judgementImage from "@assets/judgement_1752571327919.webp";
import justiceImage from "@assets/justice_1752571327919.webp";
import magicianImage from "@assets/magician_1752571327920.webp";
import strengthImage from "@assets/strength_1752571327920.webp";
import sunImage from "@assets/sun_1752571327921.webp";
import temperanceImage from "@assets/temperance_1752571327921.webp";
import devilImage from "@assets/the devil_1752571327921.webp";
import emperorImage from "@assets/the emperor_1752571327922.webp";
import empressImage from "@assets/the empress_1752571327922.webp";

// New batch of 9 Major Arcana cards
import foolImage from "@assets/the fool_1752571831262.webp";
import hermitImage from "@assets/the hermit_1752571831263.webp";
import highPriestessImage from "@assets/the high priestess_1752571831263.webp";
import loversImage from "@assets/the lovers_1752571831263.webp";
import moonImage from "@assets/the moon_1752571831263.webp";
import starImage from "@assets/the star_1752571831263.webp";
import towerImage from "@assets/the tower_1752571831264.webp";
import wheelOfFortuneImage from "@assets/wheel of fortune_1752571831264.webp";
import worldImage from "@assets/world_1752571831264.webp";

// 카드 셔플 함수
export function shuffleCards(cards: TarotCard[]): TarotCard[] {
  return [...cards].sort(() => Math.random() - 0.5);
}

// 랜덤 포지션 생성 함수
export function generateRandomPosition() {
  const positions = ['past', 'present', 'future', 'conclusion'];
  return positions[Math.floor(Math.random() * positions.length)];
}

// 전체 해석 생성 함수
export function generateOverallReading(selectedCards: SelectedCard[]): string {
  return `당신이 선택한 ${selectedCards.length}장의 카드가 전하는 메시지입니다. 각 카드는 과거, 현재, 미래, 결론의 흐름 속에서 당신의 삶에 대한 깊은 통찰을 제공합니다.`;
}

// Cups Suit - 14 cards
import aceOfCupsImage from "@assets/ace of cups_1752572919615.webp";
import twoOfCupsImage from "@assets/two of cups_1752572919623.webp";
import threeOfCupsImage from "@assets/three of cups_1752572919623.webp";
import fourOfCupsImage from "@assets/four of cups_1752572919618.webp";
import fiveOfCupsImage from "@assets/five of cups_1752572919617.webp";
import sixOfCupsImage from "@assets/six of cups_1752572919623.webp";
import sevenOfCupsImage from "@assets/seven of cups_1752572919622.webp";
import eightOfCupsImage from "@assets/eight of cups_1752572919616.webp";
import nineOfCupsImage from "@assets/nine of cups_1752572919620.webp";
import tenOfCupsImage from "@assets/ten of cups_1752572919623.webp";
import pageOfCupsImage from "@assets/page of cups_1752572919621.webp";
import knightOfCupsImage from "@assets/knight of cups_1752572919620.webp";
import queenOfCupsImage from "@assets/queen of cups_1752572919622.webp";
import kingOfCupsImage from "@assets/king of cups_1752572919619.webp";

// Pentacles Suit - 14 cards
import aceOfPentaclesImage from "@assets/ace of pentacles_1752574548404.webp";
import twoOfPentaclesImage from "@assets/two of pentacles_1752574548408.webp";
import threeOfPentaclesImage from "@assets/three of pentacles_1752574548408.webp";
import fourOfPentaclesImage from "@assets/four of pentacles_1752574548405.webp";
import fiveOfPentaclesImage from "@assets/five of pentacles_1752574548404.webp";
import sixOfPentaclesImage from "@assets/six of pentacles_1752574548408.webp";
import sevenOfPentaclesImage from "@assets/seven of pentacles_1752574548407.webp";
import eightOfPentaclesImage from "@assets/eight of pentacles_1752574548404.webp";
import nineOfPentaclesImage from "@assets/nine of pentacles_1752574548406.webp";
import tenOfPentaclesImage from "@assets/ten of pentacles_1752574548408.webp";
import pageOfPentaclesImage from "@assets/page of pentacles_1752574548406.webp";
import knightOfPentaclesImage from "@assets/knight of pentacles_1752574548406.webp";
import queenOfPentaclesImage from "@assets/queen of pentacle_1752574548407.webp";
import kingOfPentaclesImage from "@assets/king of pentacles_1752574548406.webp";

// Swords Suit - 14 cards
import aceOfSwordsImage from "@assets/ace of swords_1752575210025.webp";
import fourOfSwordsImage from "@assets/four of swords_1752575210026.webp";
import fiveOfSwordsImage from "@assets/five of swords_1752575210026.webp";
import sixOfSwordsImage from "@assets/six of swords_1752575210029.webp";
import sevenOfSwordsImage from "@assets/seven of swords_1752575210028.webp";
import eightOfSwordsImage from "@assets/eight of swords_1752575210026.webp";
import nineOfSwordsImage from "@assets/nine of swords_1752575210027.webp";
import tenOfSwordsImage from "@assets/ten of swords_1752575210029.webp";
import pageOfSwordsImage from "@assets/page of swords_1752575210027.webp";
import knightOfSwordsImage from "@assets/knight of swords_1752575210027.webp";
import queenOfSwordsImage from "@assets/queen of swords_1752575210028.webp";
import kingOfSwordsImage from "@assets/king of swords_1752575210027.webp";
import twoOfSwordsImage from "@assets/two of swords_1752575210029.webp";
import threeOfSwordsImage from "@assets/three of swords_1752575210029.webp";

// Wands Suit - 14 cards
import aceOfWandsImage from "@assets/ace of wands_1752575486097.webp";
import fourOfWandsImage from "@assets/four of wands_1752575486102.webp";
import fiveOfWandsImage from "@assets/five of wands_1752575486100.webp";
import sixOfWandsImage from "@assets/six of wands_1752575486104.webp";
import sevenOfWandsImage from "@assets/seven of wands_1752575486104.webp";
import eightOfWandsImage from "@assets/eight of wands_1752575486099.webp";
import nineOfWandsImage from "@assets/nine of wands_1752575486103.webp";
import tenOfWandsImage from "@assets/ten of wands_1752575486104.webp";
import pageOfWandsImage from "@assets/page of wands_1752575486103.webp";
import knightOfWandsImage from "@assets/knight of wands_1752575486102.webp";
import queenOfWandsImage from "@assets/queen of wands_1752575486103.webp";
import kingOfWandsImage from "@assets/king of wands_1752575486102.webp";
import twoOfWandsImage from "@assets/two of wands_1752575486105.webp";
import threeOfWandsImage from "@assets/three of wands_1752575486105.webp";

// Placeholder for remaining cards
const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='200' viewBox='0 0 120 200'%3E%3Crect width='120' height='200' fill='%23e5e7eb' rx='10'/%3E%3Ctext x='60' y='100' text-anchor='middle' font-family='serif' font-size='14' fill='%23374151'%3ECard Image%3C/text%3E%3C/svg%3E";

export const TAROT_CARDS: TarotCard[] = [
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
    imageUrl: foolImage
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
    imageUrl: magicianImage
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
    imageUrl: highPriestessImage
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
    imageUrl: empressImage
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
    imageUrl: emperorImage
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "교황",
    type: "major",
    uprightMeaning: "전통, 지혜, 교육, 영성",
    reversedMeaning: "교조주의, 경직성, 반항",
    uprightInterpretation: "전통적 지혜와 교육을 통해 영적 성장을 이루는 시기입니다. 멘토나 스승의 조언을 구하는 것이 도움이 됩니다.",
    reversedInterpretation: "기존 관습에 얽매이거나 권위에 반항하는 상태입니다.",
    keywords: ["전통", "지혜", "교육", "영성"],
    imageUrl: hierophantImage
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "연인",
    type: "major",
    uprightMeaning: "사랑, 선택, 조화, 인간관계",
    reversedMeaning: "갈등, 결정 장애, 불화",
    uprightInterpretation: "중요한 선택의 순간이 왔습니다. 사랑과 조화로운 관계를 바탕으로 현명한 결정을 내리세요.",
    reversedInterpretation: "관계에서 갈등이나 어려운 선택에 직면한 상태입니다.",
    keywords: ["사랑", "선택", "조화", "인간관계"],
    imageUrl: loversImage
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "의지력, 승리, 통제, 진전",
    reversedMeaning: "통제력 상실, 좌절, 방향성 상실",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 전진하는 시기입니다. 어려움을 극복하고 승리를 거둘 수 있습니다.",
    reversedInterpretation: "방향성을 잃거나 통제력이 부족한 상태입니다.",
    keywords: ["의지", "승리", "통제", "진전"],
    imageUrl: chariotImage
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    type: "major",
    uprightMeaning: "내적 힘, 용기, 인내, 자제력",
    reversedMeaning: "약함, 두려움, 자제력 부족",
    uprightInterpretation: "내면의 힘과 용기로 어려움을 극복하는 시기입니다. 온화함과 인내로 상황을 다스리세요.",
    reversedInterpretation: "내면의 힘이 부족하거나 두려움에 휩싸인 상태입니다.",
    keywords: ["내적힘", "용기", "인내", "자제력"],
    imageUrl: strengthImage
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    type: "major",
    uprightMeaning: "내적 성찰, 지혜, 혼자만의 시간, 영적 탐구",
    reversedMeaning: "고립, 외로움, 내적 혼란",
    uprightInterpretation: "혼자만의 시간을 통해 내면을 탐구하고 지혜를 얻는 시기입니다. 성찰과 명상이 필요합니다.",
    reversedInterpretation: "과도한 고립이나 내적 혼란을 겪는 상태입니다.",
    keywords: ["성찰", "지혜", "혼자시간", "영적탐구"],
    imageUrl: hermitImage
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 바퀴",
    type: "major",
    uprightMeaning: "운명, 변화, 기회, 순환",
    reversedMeaning: "불운, 정체, 운명에 대한 저항",
    uprightInterpretation: "운명의 변화와 새로운 기회가 찾아오는 시기입니다. 변화를 받아들이고 흐름에 맞추세요.",
    reversedInterpretation: "운이 좋지 않거나 변화에 저항하는 상태입니다.",
    keywords: ["운명", "변화", "기회", "순환"],
    imageUrl: wheelOfFortuneImage
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "공정성, 균형, 진실, 법적 문제",
    reversedMeaning: "불공정, 편견, 거짓, 법적 문제",
    uprightInterpretation: "공정하고 균형잡힌 판단이 필요한 시기입니다. 진실과 정의가 승리할 것입니다.",
    reversedInterpretation: "불공정한 대우나 편견으로 인한 갈등이 있는 상태입니다.",
    keywords: ["공정성", "균형", "진실", "법적문제"],
    imageUrl: justiceImage
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 사람",
    type: "major",
    uprightMeaning: "희생, 대기, 새로운 관점, 깨달음",
    reversedMeaning: "무의미한 희생, 지연, 답답함",
    uprightInterpretation: "잠깐 멈추고 다른 관점에서 상황을 바라보는 시기입니다. 인내와 기다림이 필요합니다.",
    reversedInterpretation: "불필요한 희생이나 지나친 지연이 있는 상태입니다.",
    keywords: ["희생", "대기", "새관점", "깨달음"],
    imageUrl: hangedManImage
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 변환, 새로운 시작, 종료",
    reversedMeaning: "변화에 대한 저항, 정체, 두려움",
    uprightInterpretation: "한 단계가 끝나고 새로운 시작이 기다리는 시기입니다. 변화를 받아들이고 과거를 놓아주세요.",
    reversedInterpretation: "변화를 거부하거나 과거에 매달리는 상태입니다.",
    keywords: ["변화", "변환", "새시작", "종료"],
    imageUrl: deathImage
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    type: "major",
    uprightMeaning: "조화, 균형, 절제, 융합",
    reversedMeaning: "불균형, 과도함, 조화 부족",
    uprightInterpretation: "서로 다른 요소들을 조화롭게 융합하는 시기입니다. 균형과 절제가 중요합니다.",
    reversedInterpretation: "극단적이거나 불균형한 상태입니다.",
    keywords: ["조화", "균형", "절제", "융합"],
    imageUrl: temperanceImage
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "속박, 유혹, 물질주의, 중독",
    reversedMeaning: "해방, 자유, 깨달음, 회복",
    uprightInterpretation: "물질적 욕망이나 유혹에 사로잡힌 상태입니다. 진정한 자유를 위해 속박에서 벗어나야 합니다.",
    reversedInterpretation: "속박에서 벗어나 자유를 되찾는 상태입니다.",
    keywords: ["속박", "유혹", "물질주의", "중독"],
    imageUrl: devilImage
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    type: "major",
    uprightMeaning: "파괴, 갑작스런 변화, 깨달음, 해방",
    reversedMeaning: "내적 변화, 개인적 혼란, 변화 회피",
    uprightInterpretation: "갑작스런 변화와 파괴를 통해 새로운 깨달음을 얻는 시기입니다. 기존 구조의 붕괴는 새로운 시작을 의미합니다.",
    reversedInterpretation: "내적 혼란이나 변화에 대한 두려움이 있는 상태입니다.",
    keywords: ["파괴", "갑작스런변화", "깨달음", "해방"],
    imageUrl: towerImage
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    type: "major",
    uprightMeaning: "희망, 영감, 치유, 평화",
    reversedMeaning: "절망, 불안, 신뢰 부족",
    uprightInterpretation: "희망과 영감이 넘치는 시기입니다. 치유와 평화가 찾아와 마음이 안정됩니다.",
    reversedInterpretation: "희망을 잃거나 불안감에 휩싸인 상태입니다.",
    keywords: ["희망", "영감", "치유", "평화"],
    imageUrl: starImage
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    type: "major",
    uprightMeaning: "환상, 직관, 무의식, 신비",
    reversedMeaning: "현실 직면, 명확성, 진실 발견",
    uprightInterpretation: "직관과 무의식의 목소리에 귀를 기울이는 시기입니다. 신비로운 경험과 깊은 통찰이 있을 수 있습니다.",
    reversedInterpretation: "환상에서 벗어나 현실을 직면하는 상태입니다.",
    keywords: ["환상", "직관", "무의식", "신비"],
    imageUrl: moonImage
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    type: "major",
    uprightMeaning: "성공, 기쁨, 활력, 성취",
    reversedMeaning: "일시적 실패, 지연, 과도한 자신감",
    uprightInterpretation: "성공과 기쁨이 가득한 시기입니다. 활력과 긍정적 에너지로 모든 것이 밝게 빛납니다.",
    reversedInterpretation: "일시적인 어려움이나 과도한 자신감을 경계해야 하는 상태입니다.",
    keywords: ["성공", "기쁨", "활력", "성취"],
    imageUrl: sunImage
  },
  {
    id: 20,
    name: "Judgement",
    nameKo: "심판",
    type: "major",
    uprightMeaning: "재생, 각성, 용서, 새로운 시작",
    reversedMeaning: "후회, 자기비판, 용서 불가",
    uprightInterpretation: "과거를 정리하고 새로운 시작을 맞이하는 시기입니다. 용서와 화해를 통해 재생할 수 있습니다.",
    reversedInterpretation: "과거에 대한 후회나 자기비판에 사로잡힌 상태입니다.",
    keywords: ["재생", "각성", "용서", "새시작"],
    imageUrl: judgementImage
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    type: "major",
    uprightMeaning: "완성, 성취, 통합, 여행",
    reversedMeaning: "미완성, 지연, 목표 달성 실패",
    uprightInterpretation: "모든 것이 완성되고 성취되는 시기입니다. 하나의 사이클이 끝나고 새로운 여행이 시작됩니다.",
    reversedInterpretation: "목표 달성에 어려움이 있거나 미완성 상태입니다.",
    keywords: ["완성", "성취", "통합", "여행"],
    imageUrl: worldImage
  },

  // Cups Suit - 14 cards
  {
    id: 22,
    name: "Ace of Cups",
    nameKo: "컵 에이스",
    suit: "cups",
    type: "minor",
    uprightMeaning: "새로운 사랑, 감정의 시작, 직관, 영적 깨달음",
    reversedMeaning: "감정적 불안정, 사랑의 실패, 직관 부족",
    uprightInterpretation: "새로운 감정적 경험이나 사랑이 시작되는 시기입니다. 마음을 열고 직관을 신뢰하세요.",
    reversedInterpretation: "감정적으로 불안정하거나 사랑에 실망한 상태입니다.",
    keywords: ["새사랑", "감정시작", "직관", "영적깨달음"],
    imageUrl: aceOfCupsImage
  },
  {
    id: 23,
    name: "Two of Cups",
    nameKo: "컵 2",
    suit: "cups",
    type: "minor",
    uprightMeaning: "파트너십, 사랑, 협력, 조화",
    reversedMeaning: "관계 갈등, 불화, 별거",
    uprightInterpretation: "서로를 이해하고 조화로운 관계를 맺는 시기입니다. 사랑과 협력이 중요합니다.",
    reversedInterpretation: "관계에서 갈등이나 불화가 있는 상태입니다.",
    keywords: ["파트너십", "사랑", "협력", "조화"],
    imageUrl: twoOfCupsImage
  },
  {
    id: 24,
    name: "Three of Cups",
    nameKo: "컵 3",
    suit: "cups",
    type: "minor",
    uprightMeaning: "축하, 우정, 사회적 성공, 기쁨",
    reversedMeaning: "사회적 고립, 우정 파괴, 과도한 사교",
    uprightInterpretation: "친구들과 함께 기쁨을 나누고 축하하는 시기입니다. 사회적 활동이 활발합니다.",
    reversedInterpretation: "사회적으로 고립되거나 우정에 문제가 있는 상태입니다.",
    keywords: ["축하", "우정", "사회적성공", "기쁨"],
    imageUrl: threeOfCupsImage
  },
  {
    id: 25,
    name: "Four of Cups",
    nameKo: "컵 4",
    suit: "cups",
    type: "minor",
    uprightMeaning: "무관심, 지루함, 기회 놓침, 내성",
    reversedMeaning: "새로운 기회, 동기 부여, 관심 회복",
    uprightInterpretation: "현재 상황에 만족하지 못하거나 무관심한 상태입니다. 새로운 기회를 찾아보세요.",
    reversedInterpretation: "새로운 기회에 관심을 보이거나 동기를 되찾는 상태입니다.",
    keywords: ["무관심", "지루함", "기회놓침", "내성"],
    imageUrl: fourOfCupsImage
  },
  {
    id: 26,
    name: "Five of Cups",
    nameKo: "컵 5",
    suit: "cups",
    type: "minor",
    uprightMeaning: "슬픔, 실망, 상실, 후회",
    reversedMeaning: "희망 회복, 앞으로 나아가기, 극복",
    uprightInterpretation: "실망과 상실감에 빠진 상태입니다. 하지만 여전히 희망은 남아있습니다.",
    reversedInterpretation: "슬픔을 극복하고 희망을 되찾는 상태입니다.",
    keywords: ["슬픔", "실망", "상실", "후회"],
    imageUrl: fiveOfCupsImage
  },
  {
    id: 27,
    name: "Six of Cups",
    nameKo: "컵 6",
    suit: "cups",
    type: "minor",
    uprightMeaning: "과거, 향수, 어린 시절, 순수함",
    reversedMeaning: "과거에 매달림, 미래 계획, 성숙",
    uprightInterpretation: "과거의 좋은 기억이나 어린 시절의 순수함을 떠올리는 시기입니다.",
    reversedInterpretation: "과거에 너무 매달리거나 미래를 위한 계획이 필요한 상태입니다.",
    keywords: ["과거", "향수", "어린시절", "순수함"],
    imageUrl: sixOfCupsImage
  },
  {
    id: 28,
    name: "Seven of Cups",
    nameKo: "컵 7",
    suit: "cups",
    type: "minor",
    uprightMeaning: "환상, 선택의 어려움, 꿈, 혼란",
    reversedMeaning: "현실 직면, 명확한 선택, 집중",
    uprightInterpretation: "너무 많은 선택지나 환상에 혼란스러운 상태입니다. 현실적인 판단이 필요합니다.",
    reversedInterpretation: "명확한 선택을 하거나 현실에 집중하는 상태입니다.",
    keywords: ["환상", "선택어려움", "꿈", "혼란"],
    imageUrl: sevenOfCupsImage
  },
  {
    id: 29,
    name: "Eight of Cups",
    nameKo: "컵 8",
    suit: "cups",
    type: "minor",
    uprightMeaning: "포기, 떠남, 영적 탐구, 실망",
    reversedMeaning: "돌아옴, 회복, 재시도, 안주",
    uprightInterpretation: "현재 상황을 포기하고 새로운 길을 찾아 떠나는 시기입니다.",
    reversedInterpretation: "포기했던 것을 다시 시도하거나 돌아오는 상태입니다.",
    keywords: ["포기", "떠남", "영적탐구", "실망"],
    imageUrl: eightOfCupsImage
  },
  {
    id: 30,
    name: "Nine of Cups",
    nameKo: "컵 9",
    suit: "cups",
    type: "minor",
    uprightMeaning: "만족, 성취, 소원 성취, 행복",
    reversedMeaning: "불만족, 탐욕, 허영, 과도함",
    uprightInterpretation: "소원이 이루어지고 만족감을 느끼는 시기입니다. 행복과 성취감이 가득합니다.",
    reversedInterpretation: "겉으로는 만족해 보이지만 내면의 불만족이 있는 상태입니다.",
    keywords: ["만족", "성취", "소원성취", "행복"],
    imageUrl: nineOfCupsImage
  },
  {
    id: 31,
    name: "Ten of Cups",
    nameKo: "컵 10",
    suit: "cups",
    type: "minor",
    uprightMeaning: "가족 행복, 완전한 만족, 조화, 평화",
    reversedMeaning: "가족 갈등, 불화, 가치관 차이",
    uprightInterpretation: "가족과 함께하는 완전한 행복과 만족을 느끼는 시기입니다.",
    reversedInterpretation: "가족 간의 갈등이나 불화가 있는 상태입니다.",
    keywords: ["가족행복", "완전만족", "조화", "평화"],
    imageUrl: tenOfCupsImage
  },
  {
    id: 32,
    name: "Page of Cups",
    nameKo: "컵 시종",
    suit: "cups",
    type: "minor",
    uprightMeaning: "창의성, 직관적 메시지, 감정적 시작, 예술적 영감",
    reversedMeaning: "감정적 미숙함, 창의성 부족, 메시지 오해",
    uprightInterpretation: "새로운 창의적 아이디어나 감정적 메시지를 받는 시기입니다.",
    reversedInterpretation: "감정적으로 미숙하거나 창의성이 부족한 상태입니다.",
    keywords: ["창의성", "직관메시지", "감정시작", "예술영감"],
    imageUrl: pageOfCupsImage
  },
  {
    id: 33,
    name: "Knight of Cups",
    nameKo: "컵 기사",
    suit: "cups",
    type: "minor",
    uprightMeaning: "로맨스, 감정적 행동, 예술적 추구, 이상주의",
    reversedMeaning: "감정적 불안정, 현실 도피, 변덕",
    uprightInterpretation: "감정에 충실하고 로맨틱한 행동을 하는 시기입니다.",
    reversedInterpretation: "감정적으로 불안정하거나 현실을 외면하는 상태입니다.",
    keywords: ["로맨스", "감정행동", "예술추구", "이상주의"],
    imageUrl: knightOfCupsImage
  },
  {
    id: 34,
    name: "Queen of Cups",
    nameKo: "컵 여왕",
    suit: "cups",
    type: "minor",
    uprightMeaning: "직관, 감정적 성숙, 보살핌, 공감",
    reversedMeaning: "감정적 조작, 과보호, 의존성",
    uprightInterpretation: "감정적으로 성숙하고 직관적인 지혜를 가진 시기입니다.",
    reversedInterpretation: "감정적으로 조작하거나 과도한 보살핌을 하는 상태입니다.",
    keywords: ["직관", "감정성숙", "보살핌", "공감"],
    imageUrl: queenOfCupsImage
  },
  {
    id: 35,
    name: "King of Cups",
    nameKo: "컵 왕",
    suit: "cups",
    type: "minor",
    uprightMeaning: "감정적 균형, 지혜, 관대함, 자제력",
    reversedMeaning: "감정적 불안정, 조작, 냉담",
    uprightInterpretation: "감정을 잘 다스리고 지혜롭게 행동하는 시기입니다.",
    reversedInterpretation: "감정적 균형을 잃거나 냉담한 상태입니다.",
    keywords: ["감정균형", "지혜", "관대함", "자제력"],
    imageUrl: kingOfCupsImage
  },

  // Pentacles Suit - 14 cards
  {
    id: 36,
    name: "Ace of Pentacles",
    nameKo: "펜타클 에이스",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "새로운 기회, 물질적 시작, 번영, 잠재력",
    reversedMeaning: "기회 놓침, 물질적 손실, 게으름",
    uprightInterpretation: "새로운 물질적 기회나 사업의 시작을 알리는 시기입니다.",
    reversedInterpretation: "좋은 기회를 놓치거나 물질적 손실이 있는 상태입니다.",
    keywords: ["새기회", "물질시작", "번영", "잠재력"],
    imageUrl: aceOfPentaclesImage
  },
  {
    id: 37,
    name: "Two of Pentacles",
    nameKo: "펜타클 2",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "균형, 유연성, 적응, 다중 업무",
    reversedMeaning: "불균형, 우선순위 혼란, 과부하",
    uprightInterpretation: "여러 가지 일을 균형있게 처리하는 시기입니다. 유연성이 필요합니다.",
    reversedInterpretation: "일의 균형을 잃거나 우선순위가 혼란스러운 상태입니다.",
    keywords: ["균형", "유연성", "적응", "다중업무"],
    imageUrl: twoOfPentaclesImage
  },
  {
    id: 38,
    name: "Three of Pentacles",
    nameKo: "펜타클 3",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "협력, 팀워크, 기술, 학습",
    reversedMeaning: "협력 부족, 팀워크 실패, 기술 부족",
    uprightInterpretation: "팀워크와 협력을 통해 성과를 이루는 시기입니다.",
    reversedInterpretation: "협력이 부족하거나 팀워크가 잘 안 되는 상태입니다.",
    keywords: ["협력", "팀워크", "기술", "학습"],
    imageUrl: threeOfPentaclesImage
  },
  {
    id: 39,
    name: "Four of Pentacles",
    nameKo: "펜타클 4",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "안정, 보안, 절약, 소유욕",
    reversedMeaning: "관대함, 투자, 위험 감수, 나눔",
    uprightInterpretation: "안정과 보안을 추구하지만 지나친 소유욕을 경계해야 하는 시기입니다.",
    reversedInterpretation: "관대함을 보이거나 투자를 고려하는 상태입니다.",
    keywords: ["안정", "보안", "절약", "소유욕"],
    imageUrl: fourOfPentaclesImage
  },
  {
    id: 40,
    name: "Five of Pentacles",
    nameKo: "펜타클 5",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "곤궁, 물질적 어려움, 고립, 불안",
    reversedMeaning: "회복, 도움 받기, 개선, 희망",
    uprightInterpretation: "물질적 어려움이나 곤궁한 상황에 있는 시기입니다. 도움을 요청하세요.",
    reversedInterpretation: "어려운 상황에서 회복되거나 도움을 받는 상태입니다.",
    keywords: ["곤궁", "물질어려움", "고립", "불안"],
    imageUrl: fiveOfPentaclesImage
  },
  {
    id: 41,
    name: "Six of Pentacles",
    nameKo: "펜타클 6",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "관대함, 나눔, 공정한 교환, 도움",
    reversedMeaning: "이기심, 불공정, 의존, 부채",
    uprightInterpretation: "관대함과 나눔을 통해 공정한 교환이 이루어지는 시기입니다.",
    reversedInterpretation: "이기적이거나 불공정한 거래가 있는 상태입니다.",
    keywords: ["관대함", "나눔", "공정교환", "도움"],
    imageUrl: sixOfPentaclesImage
  },
  {
    id: 42,
    name: "Seven of Pentacles",
    nameKo: "펜타클 7",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "인내, 장기투자, 평가, 지속성",
    reversedMeaning: "조급함, 단기 이익, 투자 실패",
    uprightInterpretation: "인내심을 가지고 장기적인 투자나 계획을 평가하는 시기입니다.",
    reversedInterpretation: "조급함으로 인해 단기 이익만 추구하는 상태입니다.",
    keywords: ["인내", "장기투자", "평가", "지속성"],
    imageUrl: sevenOfPentaclesImage
  },
  {
    id: 43,
    name: "Eight of Pentacles",
    nameKo: "펜타클 8",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "숙련, 전문성, 근면, 완벽주의",
    reversedMeaning: "게으름, 완벽주의 과도, 기술 부족",
    uprightInterpretation: "근면하고 성실한 노력을 통해 전문성을 키우는 시기입니다.",
    reversedInterpretation: "게으름을 피우거나 과도한 완벽주의에 빠진 상태입니다.",
    keywords: ["숙련", "전문성", "근면", "완벽주의"],
    imageUrl: eightOfPentaclesImage
  },
  {
    id: 44,
    name: "Nine of Pentacles",
    nameKo: "펜타클 9",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "독립, 자립, 풍요, 성취",
    reversedMeaning: "의존, 물질적 불안, 외로움",
    uprightInterpretation: "독립적이고 자립적인 삶을 통해 풍요로움을 누리는 시기입니다.",
    reversedInterpretation: "의존적이거나 물질적 불안감을 느끼는 상태입니다.",
    keywords: ["독립", "자립", "풍요", "성취"],
    imageUrl: nineOfPentaclesImage
  },
  {
    id: 45,
    name: "Ten of Pentacles",
    nameKo: "펜타클 10",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "가족 번영, 유산, 안정, 전통",
    reversedMeaning: "가족 갈등, 재정 문제, 불안정",
    uprightInterpretation: "가족의 번영과 안정된 유산을 누리는 시기입니다.",
    reversedInterpretation: "가족 간의 재정 문제나 갈등이 있는 상태입니다.",
    keywords: ["가족번영", "유산", "안정", "전통"],
    imageUrl: tenOfPentaclesImage
  },
  {
    id: 46,
    name: "Page of Pentacles",
    nameKo: "펜타클 시종",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "학습, 새로운 시작, 실용성, 근면",
    reversedMeaning: "게으름, 실용성 부족, 학습 의욕 부족",
    uprightInterpretation: "새로운 것을 배우고 실용적인 접근을 하는 시기입니다.",
    reversedInterpretation: "학습 의욕이 부족하거나 실용성이 떨어지는 상태입니다.",
    keywords: ["학습", "새시작", "실용성", "근면"],
    imageUrl: pageOfPentaclesImage
  },
  {
    id: 47,
    name: "Knight of Pentacles",
    nameKo: "펜타클 기사",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "근면, 신뢰성, 책임감, 인내",
    reversedMeaning: "게으름, 무책임, 고집, 정체",
    uprightInterpretation: "근면하고 신뢰할 수 있는 방식으로 일을 처리하는 시기입니다.",
    reversedInterpretation: "게으름을 피우거나 무책임한 태도를 보이는 상태입니다.",
    keywords: ["근면", "신뢰성", "책임감", "인내"],
    imageUrl: knightOfPentaclesImage
  },
  {
    id: 48,
    name: "Queen of Pentacles",
    nameKo: "펜타클 여왕",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "실용성, 보살핌, 풍요, 가정적",
    reversedMeaning: "물질주의, 질투, 불안정",
    uprightInterpretation: "실용적이고 보살핌이 많은 태도로 풍요로운 삶을 누리는 시기입니다.",
    reversedInterpretation: "물질주의에 빠지거나 질투심을 보이는 상태입니다.",
    keywords: ["실용성", "보살핌", "풍요", "가정적"],
    imageUrl: queenOfPentaclesImage
  },
  {
    id: 49,
    name: "King of Pentacles",
    nameKo: "펜타클 왕",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "성공, 풍요, 관대함, 안정",
    reversedMeaning: "탐욕, 고집, 물질주의, 불안정",
    uprightInterpretation: "성공과 풍요를 바탕으로 관대함을 베푸는 시기입니다.",
    reversedInterpretation: "탐욕이나 물질주의에 빠져 불안정한 상태입니다.",
    keywords: ["성공", "풍요", "관대함", "안정"],
    imageUrl: kingOfPentaclesImage
  },

  // Swords Suit - 14 cards
  {
    id: 50,
    name: "Ace of Swords",
    nameKo: "소드 에이스",
    suit: "swords",
    type: "minor",
    uprightMeaning: "명확한 사고, 진실, 새로운 아이디어, 정의",
    reversedMeaning: "혼란, 거짓, 아이디어 부족, 불공정",
    uprightInterpretation: "명확한 사고와 진실로 새로운 아이디어를 얻는 시기입니다.",
    reversedInterpretation: "사고가 혼란스럽거나 진실을 보지 못하는 상태입니다.",
    keywords: ["명확사고", "진실", "새아이디어", "정의"],
    imageUrl: aceOfSwordsImage
  },
  {
    id: 51,
    name: "Two of Swords",
    nameKo: "소드 2",
    suit: "swords",
    type: "minor",
    uprightMeaning: "결정 곤란, 균형, 고민, 평화",
    reversedMeaning: "결정, 혼란 해소, 진실 직면",
    uprightInterpretation: "어려운 결정을 앞두고 고민하는 시기입니다. 균형을 유지하며 신중히 판단하세요.",
    reversedInterpretation: "결정을 내리거나 혼란에서 벗어나는 상태입니다.",
    keywords: ["결정곤란", "균형", "고민", "평화"],
    imageUrl: twoOfSwordsImage
  },
  {
    id: 52,
    name: "Three of Swords",
    nameKo: "소드 3",
    suit: "swords",
    type: "minor",
    uprightMeaning: "상처, 슬픔, 이별, 배신",
    reversedMeaning: "치유, 회복, 용서, 극복",
    uprightInterpretation: "깊은 상처나 슬픔을 경험하는 시기입니다. 치유의 시간이 필요합니다.",
    reversedInterpretation: "상처에서 회복되거나 용서를 통해 치유하는 상태입니다.",
    keywords: ["상처", "슬픔", "이별", "배신"],
    imageUrl: threeOfSwordsImage
  },
  {
    id: 53,
    name: "Four of Swords",
    nameKo: "소드 4",
    suit: "swords",
    type: "minor",
    uprightMeaning: "휴식, 회복, 명상, 평화",
    reversedMeaning: "불안, 스트레스, 휴식 부족, 활동 재개",
    uprightInterpretation: "휴식과 회복이 필요한 시기입니다. 명상이나 평화로운 시간을 가지세요.",
    reversedInterpretation: "불안감이나 스트레스로 휴식을 취하지 못하는 상태입니다.",
    keywords: ["휴식", "회복", "명상", "평화"],
    imageUrl: fourOfSwordsImage
  },
  {
    id: 54,
    name: "Five of Swords",
    nameKo: "소드 5",
    suit: "swords",
    type: "minor",
    uprightMeaning: "갈등, 패배, 불공정, 이기심",
    reversedMeaning: "화해, 용서, 배움, 성장",
    uprightInterpretation: "갈등이나 불공정한 상황에서 패배감을 느끼는 시기입니다.",
    reversedInterpretation: "갈등을 해결하거나 화해를 통해 성장하는 상태입니다.",
    keywords: ["갈등", "패배", "불공정", "이기심"],
    imageUrl: fiveOfSwordsImage
  },
  {
    id: 55,
    name: "Six of Swords",
    nameKo: "소드 6",
    suit: "swords",
    type: "minor",
    uprightMeaning: "이동, 변화, 회복, 여행",
    reversedMeaning: "저항, 정체, 과거 집착, 어려운 변화",
    uprightInterpretation: "어려운 상황에서 벗어나 새로운 곳으로 이동하는 시기입니다.",
    reversedInterpretation: "변화에 저항하거나 과거에 집착하는 상태입니다.",
    keywords: ["이동", "변화", "회복", "여행"],
    imageUrl: sixOfSwordsImage
  },
  {
    id: 56,
    name: "Seven of Swords",
    nameKo: "소드 7",
    suit: "swords",
    type: "minor",
    uprightMeaning: "속임수, 회피, 전략, 독립",
    reversedMeaning: "정직, 책임, 진실, 협력",
    uprightInterpretation: "전략적 사고가 필요하지만 속임수나 회피는 피해야 하는 시기입니다.",
    reversedInterpretation: "정직하고 책임감 있는 태도를 보이는 상태입니다.",
    keywords: ["속임수", "회피", "전략", "독립"],
    imageUrl: sevenOfSwordsImage
  },
  {
    id: 57,
    name: "Eight of Swords",
    nameKo: "소드 8",
    suit: "swords",
    type: "minor",
    uprightMeaning: "속박, 제한, 혼란, 두려움",
    reversedMeaning: "자유, 해방, 명확성, 용기",
    uprightInterpretation: "제한이나 속박감을 느끼지만 실제로는 자유로울 수 있는 시기입니다.",
    reversedInterpretation: "제한에서 벗어나 자유를 찾는 상태입니다.",
    keywords: ["속박", "제한", "혼란", "두려움"],
    imageUrl: eightOfSwordsImage
  },
  {
    id: 58,
    name: "Nine of Swords",
    nameKo: "소드 9",
    suit: "swords",
    type: "minor",
    uprightMeaning: "불안, 걱정, 악몽, 고민",
    reversedMeaning: "회복, 희망, 문제 해결, 안정",
    uprightInterpretation: "불안과 걱정으로 잠 못 이루는 시기입니다. 과도한 스트레스를 주의하세요.",
    reversedInterpretation: "불안에서 벗어나 문제를 해결하는 상태입니다.",
    keywords: ["불안", "걱정", "악몽", "고민"],
    imageUrl: nineOfSwordsImage
  },
  {
    id: 59,
    name: "Ten of Swords",
    nameKo: "소드 10",
    suit: "swords",
    type: "minor",
    uprightMeaning: "끝, 배신, 파멸, 고통",
    reversedMeaning: "회복, 새로운 시작, 희망, 재생",
    uprightInterpretation: "한 시대의 끝과 고통스러운 경험을 하는 시기입니다. 하지만 새로운 시작이 기다립니다.",
    reversedInterpretation: "고통에서 벗어나 새로운 시작을 맞이하는 상태입니다.",
    keywords: ["끝", "배신", "파멸", "고통"],
    imageUrl: tenOfSwordsImage
  },
  {
    id: 60,
    name: "Page of Swords",
    nameKo: "소드 시종",
    suit: "swords",
    type: "minor",
    uprightMeaning: "호기심, 학습, 소통, 새로운 정보",
    reversedMeaning: "거짓말, 가십, 경솔함, 부정확한 정보",
    uprightInterpretation: "호기심이 많고 새로운 정보를 배우는 시기입니다.",
    reversedInterpretation: "잘못된 정보나 가십에 휘둘리는 상태입니다.",
    keywords: ["호기심", "학습", "소통", "새정보"],
    imageUrl: pageOfSwordsImage
  },
  {
    id: 61,
    name: "Knight of Swords",
    nameKo: "소드 기사",
    suit: "swords",
    type: "minor",
    uprightMeaning: "행동력, 용기, 직진, 충동",
    reversedMeaning: "무모함, 조급함, 공격성, 실수",
    uprightInterpretation: "빠른 행동력과 용기로 목표를 향해 나아가는 시기입니다.",
    reversedInterpretation: "무모하거나 조급한 행동으로 실수를 하는 상태입니다.",
    keywords: ["행동력", "용기", "직진", "충동"],
    imageUrl: knightOfSwordsImage
  },
  {
    id: 62,
    name: "Queen of Swords",
    nameKo: "소드 여왕",
    suit: "swords",
    type: "minor",
    uprightMeaning: "독립성, 명확성, 정직, 지적",
    reversedMeaning: "냉정함, 비판적, 감정 억제, 복수",
    uprightInterpretation: "독립적이고 명확한 사고로 정직하게 행동하는 시기입니다.",
    reversedInterpretation: "지나치게 냉정하거나 비판적인 태도를 보이는 상태입니다.",
    keywords: ["독립성", "명확성", "정직", "지적"],
    imageUrl: queenOfSwordsImage
  },
  {
    id: 63,
    name: "King of Swords",
    nameKo: "소드 왕",
    suit: "swords",
    type: "minor",
    uprightMeaning: "지혜, 권위, 공정, 논리",
    reversedMeaning: "독재, 냉혹함, 권력 남용, 편견",
    uprightInterpretation: "지혜와 논리로 공정하게 판단하는 시기입니다.",
    reversedInterpretation: "권력을 남용하거나 지나치게 냉혹한 상태입니다.",
    keywords: ["지혜", "권위", "공정", "논리"],
    imageUrl: kingOfSwordsImage
  },

  // Wands Suit - 14 cards
  {
    id: 64,
    name: "Ace of Wands",
    nameKo: "완드 에이스",
    suit: "wands",
    type: "minor",
    uprightMeaning: "새로운 시작, 창조력, 영감, 에너지",
    reversedMeaning: "창조력 부족, 지연, 에너지 부족",
    uprightInterpretation: "새로운 창조적 프로젝트나 열정적인 시작을 알리는 시기입니다.",
    reversedInterpretation: "창조력이 부족하거나 시작이 지연되는 상태입니다.",
    keywords: ["새시작", "창조력", "영감", "에너지"],
    imageUrl: aceOfWandsImage
  },
  {
    id: 65,
    name: "Two of Wands",
    nameKo: "완드 2",
    suit: "wands",
    type: "minor",
    uprightMeaning: "계획, 미래 전망, 개인적 권력, 진전",
    reversedMeaning: "계획 부족, 두려움, 개인적 목표 부족",
    uprightInterpretation: "미래를 계획하고 개인적 권력을 키우는 시기입니다.",
    reversedInterpretation: "계획이 부족하거나 미래에 대한 두려움이 있는 상태입니다.",
    keywords: ["계획", "미래전망", "개인권력", "진전"],
    imageUrl: twoOfWandsImage
  },
  {
    id: 66,
    name: "Three of Wands",
    nameKo: "완드 3",
    suit: "wands",
    type: "minor",
    uprightMeaning: "확장, 예견, 리더십, 진전",
    reversedMeaning: "지연, 좌절, 계획 실패, 부족한 예견",
    uprightInterpretation: "사업이나 계획이 확장되고 리더십을 발휘하는 시기입니다.",
    reversedInterpretation: "계획이 지연되거나 좌절을 겪는 상태입니다.",
    keywords: ["확장", "예견", "리더십", "진전"],
    imageUrl: threeOfWandsImage
  },
  {
    id: 67,
    name: "Four of Wands",
    nameKo: "완드 4",
    suit: "wands",
    type: "minor",
    uprightMeaning: "축하, 조화, 성취, 안정",
    reversedMeaning: "불안정, 갈등, 성취 지연, 불화",
    uprightInterpretation: "성취를 축하하고 조화로운 환경을 누리는 시기입니다.",
    reversedInterpretation: "불안정하거나 갈등으로 인한 불화가 있는 상태입니다.",
    keywords: ["축하", "조화", "성취", "안정"],
    imageUrl: fourOfWandsImage
  },
  {
    id: 68,
    name: "Five of Wands",
    nameKo: "완드 5",
    suit: "wands",
    type: "minor",
    uprightMeaning: "경쟁, 갈등, 도전, 다툼",
    reversedMeaning: "갈등 해결, 협력, 내적 갈등, 회피",
    uprightInterpretation: "경쟁이나 갈등 상황에서 도전을 받는 시기입니다.",
    reversedInterpretation: "갈등이 해결되거나 협력을 통해 문제를 푸는 상태입니다.",
    keywords: ["경쟁", "갈등", "도전", "다툼"],
    imageUrl: fiveOfWandsImage
  },
  {
    id: 69,
    name: "Six of Wands",
    nameKo: "완드 6",
    suit: "wands",
    type: "minor",
    uprightMeaning: "승리, 성공, 인정, 자신감",
    reversedMeaning: "실패, 지연, 자신감 부족, 개인적 성취",
    uprightInterpretation: "승리와 성공으로 주변의 인정을 받는 시기입니다.",
    reversedInterpretation: "실패나 지연으로 자신감이 부족한 상태입니다.",
    keywords: ["승리", "성공", "인정", "자신감"],
    imageUrl: sixOfWandsImage
  },
  {
    id: 70,
    name: "Seven of Wands",
    nameKo: "완드 7",
    suit: "wands",
    type: "minor",
    uprightMeaning: "방어, 도전, 고집, 용기",
    reversedMeaning: "포기, 압도, 자신감 부족, 취약성",
    uprightInterpretation: "자신의 위치를 방어하고 도전에 맞서는 시기입니다.",
    reversedInterpretation: "압도되거나 포기하고 싶은 상태입니다.",
    keywords: ["방어", "도전", "고집", "용기"],
    imageUrl: sevenOfWandsImage
  },
  {
    id: 71,
    name: "Eight of Wands",
    nameKo: "완드 8",
    suit: "wands",
    type: "minor",
    uprightMeaning: "속도, 진전, 소통, 여행",
    reversedMeaning: "지연, 좌절, 소통 문제, 조급함",
    uprightInterpretation: "빠른 속도로 일이 진전되고 소통이 활발한 시기입니다.",
    reversedInterpretation: "지연이나 소통 문제로 좌절하는 상태입니다.",
    keywords: ["속도", "진전", "소통", "여행"],
    imageUrl: eightOfWandsImage
  },
  {
    id: 72,
    name: "Nine of Wands",
    nameKo: "완드 9",
    suit: "wands",
    type: "minor",
    uprightMeaning: "인내, 끈기, 방어, 마지막 도전",
    reversedMeaning: "포기, 편집증, 고집, 피로",
    uprightInterpretation: "마지막 도전에서 인내와 끈기를 발휘하는 시기입니다.",
    reversedInterpretation: "피로하거나 고집으로 인해 포기하고 싶은 상태입니다.",
    keywords: ["인내", "끈기", "방어", "마지막도전"],
    imageUrl: nineOfWandsImage
  },
  {
    id: 73,
    name: "Ten of Wands",
    nameKo: "완드 10",
    suit: "wands",
    type: "minor",
    uprightMeaning: "부담, 책임, 과로, 성취",
    reversedMeaning: "부담 해소, 위임, 번아웃, 책임 회피",
    uprightInterpretation: "과도한 부담과 책임을 지고 있지만 성취가 가까운 시기입니다.",
    reversedInterpretation: "부담을 덜거나 번아웃 상태에 있는 상태입니다.",
    keywords: ["부담", "책임", "과로", "성취"],
    imageUrl: tenOfWandsImage
  },
  {
    id: 74,
    name: "Page of Wands",
    nameKo: "완드 시종",
    suit: "wands",
    type: "minor",
    uprightMeaning: "열정, 모험, 새로운 아이디어, 자유",
    reversedMeaning: "계획 부족, 충동, 에너지 부족, 방해",
    uprightInterpretation: "열정과 모험심으로 새로운 아이디어를 추구하는 시기입니다.",
    reversedInterpretation: "계획 없이 충동적으로 행동하는 상태입니다.",
    keywords: ["열정", "모험", "새아이디어", "자유"],
    imageUrl: pageOfWandsImage
  },
  {
    id: 75,
    name: "Knight of Wands",
    nameKo: "완드 기사",
    suit: "wands",
    type: "minor",
    uprightMeaning: "행동, 충동, 모험, 열정",
    reversedMeaning: "무모함, 조급함, 불안정, 에너지 낭비",
    uprightInterpretation: "열정적이고 충동적인 행동으로 모험을 시작하는 시기입니다.",
    reversedInterpretation: "무모하거나 조급한 행동으로 에너지를 낭비하는 상태입니다.",
    keywords: ["행동", "충동", "모험", "열정"],
    imageUrl: knightOfWandsImage
  },
  {
    id: 76,
    name: "Queen of Wands",
    nameKo: "완드 여왕",
    suit: "wands",
    type: "minor",
    uprightMeaning: "자신감, 활력, 독립, 따뜻함",
    reversedMeaning: "질투, 이기심, 복수, 불안정",
    uprightInterpretation: "자신감과 활력으로 독립적이고 따뜻한 모습을 보이는 시기입니다.",
    reversedInterpretation: "질투나 이기심으로 불안정한 상태입니다.",
    keywords: ["자신감", "활력", "독립", "따뜻함"],
    imageUrl: queenOfWandsImage
  },
  {
    id: 77,
    name: "King of Wands",
    nameKo: "완드 왕",
    suit: "wands",
    type: "minor",
    uprightMeaning: "리더십, 비전, 명예, 기업가 정신",
    reversedMeaning: "독재, 무책임, 충동, 오만",
    uprightInterpretation: "강한 리더십과 비전으로 기업가 정신을 발휘하는 시기입니다.",
    reversedInterpretation: "독재적이거나 무책임한 태도를 보이는 상태입니다.",
    keywords: ["리더십", "비전", "명예", "기업가정신"],
    imageUrl: kingOfWandsImage
  },

  // Special card
  {
    id: 78,
    name: "Ipuni",
    nameKo: "이푸니",
    type: "major",
    uprightMeaning: "순수함, 마법, 신비, 직관",
    reversedMeaning: "혼란, 착각, 신비주의 과몰입",
    uprightInterpretation: "순수한 마음과 직관으로 신비로운 경험을 하는 시기입니다.",
    reversedInterpretation: "혼란스럽거나 신비주의에 과도하게 빠진 상태입니다.",
    keywords: ["순수", "마법", "신비", "직관"],
    imageUrl: ipuniImage
  }
];

export const TAROT_CARDS = COMPLETE_TAROT_DECK;

// Helper functions
export function generateRandomPosition(): 'upright' | 'reversed' {
  return Math.random() > 0.5 ? 'upright' : 'reversed';
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
  return position === 'upright' ? card.uprightInterpretation : card.reversedInterpretation;
}

export function shuffleCards(cards: TarotCard[]): TarotCard[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateOverallReading(cards: any[], tier: 'free' | 'basic' | 'premium' | 'vip' = 'free'): string {
  switch (tier) {
    case 'free':
      return getFreeInterpretation(cards);
    case 'basic':
      return getBasicInterpretation(cards);
    case 'premium':
      return getPremiumInterpretation(cards);
    case 'vip':
      return getVipInterpretation(cards);
    default:
      return getFreeInterpretation(cards);
  }
}

// 무료 사용자: 매우 간단한 해석
function getFreeInterpretation(cards: any[]): string {
  const cardNames = cards.map(card => card.nameKo).join(', ');
  return `${cardNames} 카드들이 나타났습니다. 기본적인 메시지를 전달하고 있으니 참고하세요.`;
}

// 베이직 사용자: 기본 해석
function getBasicInterpretation(cards: any[]): string {
  const currentCard = cards[0];
  const adviceCard = cards[2];
  
  return `현재 상황: ${currentCard.nameKo} - ${currentCard.uprightMeaning}
조언: ${adviceCard.nameKo} - ${adviceCard.uprightMeaning}

전반적으로 카드들이 긍정적인 방향을 제시하고 있습니다.`;
}

// 프리미엄 사용자: 상세한 해석
function getPremiumInterpretation(cards: any[]): string {
  const currentCard = cards[0];
  const obstacleCard = cards[1];
  const adviceCard = cards[2];
  const futureCard = cards[3];

  return `## 🌟 종합 해석

**현재 상황 (${currentCard.nameKo})**
${currentCard.uprightInterpretation}

**극복해야 할 장애물 (${obstacleCard.nameKo})**
${obstacleCard.uprightInterpretation}

**조언 (${adviceCard.nameKo})**
${adviceCard.uprightInterpretation}

**미래 결과 (${futureCard.nameKo})**
${futureCard.uprightInterpretation}

### 💫 카드 조합 분석
이 네 장의 카드가 함께 나타내는 메시지는 현재의 상황을 받아들이고, 장애물을 지혜롭게 극복하여 긍정적인 미래를 만들어가라는 것입니다.`;
}

// VIP 사용자: 마스터급 해석
function getVipInterpretation(cards: any[]): string {
  const currentCard = cards[0];
  const obstacleCard = cards[1];
  const adviceCard = cards[2];
  const futureCard = cards[3];

  return `## ✨ VIP 마스터 해석 ✨

**🎯 현재 상황 (${currentCard.nameKo})**
${currentCard.uprightInterpretation}
*에너지 분석: ${currentCard.keywords.join(', ')}의 힘이 작용하고 있습니다.*

**⚡ 핵심 장애물 (${obstacleCard.nameKo})**
${obstacleCard.uprightInterpretation}
*극복 포인트: 이 장애물은 성장의 기회로 전환 가능합니다.*

**🌙 영적 조언 (${adviceCard.nameKo})**
${adviceCard.uprightInterpretation}
*실행 지침: 구체적으로 ${adviceCard.keywords[0]} 에너지를 활용하세요.*

**🔮 미래 전망 (${futureCard.nameKo})**
${futureCard.uprightInterpretation}
*시기 예측: 앞으로 2-3개월 내에 변화가 나타날 것입니다.*

### 🌟 마스터 통찰
카드들 간의 에너지 흐름을 보면, ${currentCard.nameKo}에서 시작된 에너지가 ${obstacleCard.nameKo}의 도전을 통해 정화되고, ${adviceCard.nameKo}의 지혜로 승화되어 최종적으로 ${futureCard.nameKo}의 완성에 이릅니다. 

### 🎭 심리학적 관점
이 조합은 당신의 내면에서 일어나는 변화 과정을 나타냅니다. 현재의 혼란이나 어려움은 더 높은 차원의 성장을 위한 필수 과정입니다.

### 📋 구체적 행동 지침
1. 이번 주: ${currentCard.keywords[0]}에 집중하세요
2. 다음 주: ${adviceCard.keywords[0]}를 실천하세요
3. 한 달 후: ${futureCard.keywords[0]}의 결과를 확인하세요`;
}

export function generatePersonalizedReading(userQuestion: string, cardNames: string[]): string {
  const category = getQuestionCategory(userQuestion);
  
  switch (category) {
    case 'love':
      return generateLoveReading(cardNames);
    case 'career':
      return generateCareerReading(cardNames);
    case 'money':
      return generateMoneyReading(cardNames);
    case 'health':
      return generateHealthReading(cardNames);
    case 'growth':
      return generateGrowthReading(cardNames);
    default:
      return generateGeneralReading(cardNames);
  }
}

function getQuestionCategory(question: string): string {
  const loveKeywords = ['사랑', '연애', '결혼', '이별', '짝사랑', '애인', '남자친구', '여자친구', '결혼', '이성'];
  const careerKeywords = ['직장', '일', '취업', '승진', '이직', '사업', '창업', '직업', '경력'];
  const moneyKeywords = ['돈', '재정', '투자', '사업', '수입', '지출', '저축', '부채', '재산'];
  const healthKeywords = ['건강', '병', '치료', '회복', '체력', '정신', '스트레스', '운동'];
  const growthKeywords = ['성장', '발전', '학습', '공부', '시험', '실력', '능력', '자기계발'];

  if (loveKeywords.some(keyword => question.includes(keyword))) return 'love';
  if (careerKeywords.some(keyword => question.includes(keyword))) return 'career';
  if (moneyKeywords.some(keyword => question.includes(keyword))) return 'money';
  if (healthKeywords.some(keyword => question.includes(keyword))) return 'health';
  if (growthKeywords.some(keyword => question.includes(keyword))) return 'growth';
  
  return 'general';
}

function generateLoveReading(cardNames: string[]): string {
  return `💕 **연애운 해석**

선택하신 카드들(${cardNames.join(', ')})을 통해 보는 연애운은 전반적으로 긍정적인 흐름을 보이고 있습니다. 

현재 상황에서는 진정한 감정의 교류와 상호 이해가 중요합니다. 상대방과의 관계에서 열린 마음과 진실한 소통을 통해 더 깊은 유대감을 형성할 수 있을 것입니다.

앞으로의 연애 발전을 위해서는 인내심을 갖고 자연스러운 흐름을 따르는 것이 좋겠습니다.`;
}

function generateCareerReading(cardNames: string[]): string {
  return `💼 **직장운 해석**

선택하신 카드들(${cardNames.join(', ')})을 통해 보는 직장운은 새로운 기회와 성장의 가능성을 시사합니다.

현재 직장에서의 상황은 도전과 기회가 함께 존재하는 시기입니다. 적극적인 자세와 전문성 개발을 통해 원하는 성과를 얻을 수 있을 것입니다.

앞으로의 커리어 발전을 위해서는 꾸준한 노력과 인내심이 필요하며, 새로운 스킬 습득에 집중하는 것이 도움이 될 것입니다.`;
}

function generateMoneyReading(cardNames: string[]): string {
  return `💰 **재물운 해석**

선택하신 카드들(${cardNames.join(', ')})을 통해 보는 재물운은 안정적인 관리와 점진적인 성장을 나타냅니다.

현재 재정 상황에서는 신중한 계획과 체계적인 관리가 중요합니다. 무리한 투자보다는 안정적인 저축과 합리적인 소비 패턴을 유지하는 것이 좋겠습니다.

앞으로의 재물 증식을 위해서는 장기적인 관점에서 꾸준한 노력과 현명한 판단이 필요합니다.`;
}

function generateHealthReading(cardNames: string[]): string {
  return `🌿 **건강운 해석**

선택하신 카드들(${cardNames.join(', ')})을 통해 보는 건강운은 전반적인 회복과 안정을 나타냅니다.

현재 건강 상태는 적절한 관리와 주의를 통해 개선될 수 있는 시기입니다. 규칙적인 생활 패턴과 균형잡힌 식단, 적당한 운동이 중요합니다.

앞으로의 건강 유지를 위해서는 스트레스 관리와 충분한 휴식, 그리고 정기적인 검진을 통한 예방이 필요합니다.`;
}

function generateGrowthReading(cardNames: string[]): string {
  return `🌱 **성장운 해석**

선택하신 카드들(${cardNames.join(', ')})을 통해 보는 성장운은 새로운 학습과 발전의 기회를 의미합니다.

현재 상황에서는 새로운 지식과 경험을 받아들이는 열린 자세가 중요합니다. 도전을 두려워하지 말고 적극적으로 새로운 분야에 관심을 가져보세요.

앞으로의 성장을 위해서는 꾸준한 노력과 인내심, 그리고 실패를 통한 학습이 필요합니다.`;
}

function generateGeneralReading(cardNames: string[]): string {
  return `🌟 **종합 운세 해석**

선택하신 카드들(${cardNames.join(', ')})을 통해 보는 전반적인 운세는 균형과 조화를 이루며 발전해나가는 모습을 보여줍니다.

현재 상황에서는 내면의 평화와 안정을 찾는 것이 중요합니다. 주변 환경과 조화를 이루며 자신만의 길을 찾아가는 시기입니다.

앞으로의 운세 발전을 위해서는 긍정적인 마음가짐과 꾸준한 노력, 그리고 주변 사람들과의 좋은 관계 유지가 필요합니다.`;
}