import { TarotCard, SelectedCard } from "@shared/schema";

// Import card images
import chariotImage from "@assets/chariot_1752571327917.webp";
import deathImage from "@assets/death_1752571327918.webp";
import ipuniImage from "@assets/ipuni_1752571327919.webp";
import magicianImage from "@assets/magician_1752571327920.webp";
import empressImage from "@assets/the empress_1752571327922.webp";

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

export const TAROT_CARDS: TarotCard[] = [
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
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "승리, 의지력, 통제, 전진",
    reversedMeaning: "통제력 상실, 방향감각 상실, 실패",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 전진하는 시기입니다. 모든 것을 통제하며 승리를 이룰 수 있습니다.",
    reversedInterpretation: "방향을 잃거나 통제력을 상실한 상태입니다.",
    keywords: ["승리", "의지력", "통제", "전진"],
    imageUrl: chariotImage
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 변환, 끝과 시작, 재생",
    reversedMeaning: "변화 거부, 정체, 미련",
    uprightInterpretation: "낡은 것이 끝나고 새로운 것이 시작되는 변화의 시기입니다. 두려워하지 말고 변화를 받아들이세요.",
    reversedInterpretation: "변화를 거부하거나 과거에 매달리는 상태입니다.",
    keywords: ["변화", "변환", "끝과시작", "재생"],
    imageUrl: deathImage
  },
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