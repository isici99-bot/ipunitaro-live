import { TarotCard } from "@shared/schema";

// 간단하고 안정적인 타로 카드 데이터
// 각 카드마다 하나의 확실한 이미지를 직접 할당

export const TAROT_CARDS: TarotCard[] = [
  // 메이저 아르카나
  {
    id: 0,
    name: "The Fool",
    nameKo: "바보",
    type: "major",
    uprightMeaning: "새로운 시작, 순수함, 자유로운 영혼",
    reversedMeaning: "경솔함, 무모함, 미숙함",
    uprightInterpretation: "새로운 시작과 모험의 기운이 강하게 나타나고 있습니다. 현재 당신은 새로운 도전을 앞두고 있으며, 순수한 마음으로 미지의 길을 걸어갈 준비가 되어 있는 상태입니다.",
    reversedInterpretation: "신중함이 부족하여 실수를 범할 가능성이 있습니다. 너무 성급하게 행동하지 말고 충분한 준비와 계획을 세운 후 행동하는 것이 좋겠습니다.",
    keywords: ["새로운 시작", "순수함", "모험", "자유", "무한한 가능성"],
    imageUrl: "/src/assets/fool_1750753399569.webp"
  },
  {
    id: 1,
    name: "The Magician",
    nameKo: "마법사",
    type: "major",
    uprightMeaning: "의지력, 창조력, 행동력",
    reversedMeaning: "자기기만, 남용, 조작",
    uprightInterpretation: "강한 의지력과 창조적 에너지로 목표를 실현시킬 수 있는 시기입니다. 모든 자원과 능력을 활용하여 원하는 것을 창조해 나가세요.",
    reversedInterpretation: "능력을 잘못된 방향으로 사용하거나 자만심에 빠져있을 수 있습니다. 겸손한 마음으로 진정한 목적을 되새겨보세요.",
    keywords: ["의지력", "창조력", "행동력", "집중", "실현"],
    imageUrl: "/src/assets/magician_1750754236247.webp"
  },
  {
    id: 2,
    name: "The High Priestess",
    nameKo: "여제사",
    type: "major",
    uprightMeaning: "직감, 신비, 내면의 지혜",
    reversedMeaning: "비밀, 직감 무시, 표면적 지식",
    uprightInterpretation: "직감과 내면의 지혜에 귀를 기울이는 시기입니다. 신비로운 통찰이 찾아올 수 있습니다.",
    reversedInterpretation: "직감을 무시하거나 표면적인 정보에만 의존하고 있을 수 있습니다. 내면의 목소리를 들어보세요.",
    keywords: ["직감", "신비", "내면의 지혜", "영성", "비밀"],
    imageUrl: "/src/assets/high_priestess_1750753546935.webp"
  },
  {
    id: 3,
    name: "The Empress",
    nameKo: "여제",
    type: "major",
    uprightMeaning: "풍요, 창조성, 모성",
    reversedMeaning: "의존성, 창조성 부족, 과잉보호",
    uprightInterpretation: "풍요로움과 창조적 에너지가 넘치는 시기입니다. 자연과 조화를 이루며 무언가를 창조하거나 양육할 때입니다.",
    reversedInterpretation: "창조적 에너지가 막혀있거나 과도한 의존성을 보일 수 있습니다. 독립성과 균형을 찾아보세요.",
    keywords: ["풍요", "창조성", "모성", "자연", "양육"],
    imageUrl: "/src/assets/empress_1750753399568.webp"
  },
  {
    id: 4,
    name: "The Emperor",
    nameKo: "황제",
    type: "major",
    uprightMeaning: "권위, 구조, 안정성",
    reversedMeaning: "독재, 경직성, 권위 남용",
    uprightInterpretation: "안정된 구조와 질서 속에서 목표를 달성하는 시기입니다. 리더십을 발휘하고 체계적으로 접근하세요.",
    reversedInterpretation: "너무 경직되거나 권위적인 태도로 문제가 생길 수 있습니다. 유연성과 겸손함이 필요합니다.",
    keywords: ["권위", "구조", "안정성", "리더십", "질서"],
    imageUrl: "/src/assets/emperor_1750753399568.webp"
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "교황",
    type: "major",
    uprightMeaning: "전통, 교육, 영적 지도",
    reversedMeaning: "반항, 자유사상, 독창성",
    uprightInterpretation: "전통적인 가치와 지혜를 통해 배움을 얻는 시기입니다. 스승이나 멘토의 조언에 귀를 기울이세요.",
    reversedInterpretation: "기존의 관습에서 벗어나 자신만의 길을 찾고자 하는 욕구가 강할 수 있습니다. 균형을 찾아보세요.",
    keywords: ["전통", "교육", "영적 지도", "종교", "관습"],
    imageUrl: "/src/assets/hierophant_1750753546935.webp"
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "연인",
    type: "major",
    uprightMeaning: "사랑, 선택, 조화",
    reversedMeaning: "불화, 선택의 어려움, 관계 문제",
    uprightInterpretation: "사랑과 조화로운 관계가 중요한 시기입니다. 중요한 선택을 앞두고 있을 수 있으며, 마음의 소리를 따르세요.",
    reversedInterpretation: "관계에서 갈등이나 선택의 어려움을 겪고 있을 수 있습니다. 소통과 이해가 필요합니다.",
    keywords: ["사랑", "선택", "조화", "관계", "결합"],
    imageUrl: "/src/assets/lovers_1750754236245.webp"
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "승리, 의지력, 통제",
    reversedMeaning: "무력감, 방향성 상실, 충돌",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 달성하는 시기입니다. 자신감을 가지고 앞으로 나아가세요.",
    reversedInterpretation: "방향성을 잃거나 통제력을 상실할 수 있습니다. 목표를 재정립하고 집중력을 회복하세요.",
    keywords: ["승리", "의지력", "통제", "결단력", "성취"],
    imageUrl: "/src/assets/chariot_1750753399567.webp"
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    type: "major",
    uprightMeaning: "내적 힘, 용기, 인내",
    reversedMeaning: "의심, 약함, 성급함",
    uprightInterpretation: "부드러운 힘과 인내로 어려움을 극복하는 시기입니다. 내면의 강함을 믿고 차분하게 대처하세요.",
    reversedInterpretation: "자신감 부족이나 성급함으로 문제가 생길 수 있습니다. 내면의 힘을 기르고 인내심을 가지세요.",
    keywords: ["내적 힘", "용기", "인내", "자제력", "극복"],
    imageUrl: "/src/assets/strength_1750756185942.webp"
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    type: "major",
    uprightMeaning: "내적 탐구, 지혜, 고독",
    reversedMeaning: "고립, 고집, 외로움",
    uprightInterpretation: "내면의 성찰과 영적 탐구가 필요한 시기입니다. 혼자만의 시간을 통해 진정한 지혜를 찾아보세요.",
    reversedInterpretation: "지나친 고립이나 완고함으로 문제가 생길 수 있습니다. 다른 사람들과의 소통도 필요합니다.",
    keywords: ["내적 탐구", "지혜", "고독", "성찰", "영적 여행"],
    imageUrl: "/src/assets/hermit_1750753546935.webp"
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 바퀴",
    type: "major",
    uprightMeaning: "운명, 순환, 변화",
    reversedMeaning: "불운, 통제 부족, 저항",
    uprightInterpretation: "운명의 큰 변화가 다가오고 있습니다. 변화의 흐름에 맡기고 새로운 기회를 받아들이세요.",
    reversedInterpretation: "변화에 저항하거나 나쁜 운이 계속될 수 있습니다. 긍정적인 마음가짐으로 흐름을 바꿔보세요.",
    keywords: ["운명", "순환", "변화", "기회", "카르마"],
    imageUrl: "/src/assets/wheel_of_fortune_1750756404178.webp"
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "공정함, 균형, 진실",
    reversedMeaning: "불공정, 편견, 회피",
    uprightInterpretation: "공정함과 진실이 중요한 시기입니다. 균형잡힌 판단으로 올바른 결정을 내리세요.",
    reversedInterpretation: "불공정한 대우를 받거나 편견에 사로잡힐 수 있습니다. 객관적인 시각이 필요합니다.",
    keywords: ["공정함", "균형", "진실", "판단", "법칙"],
    imageUrl: "/src/assets/justice_1750753546936.webp"
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 남자",
    type: "major",
    uprightMeaning: "희생, 관점 전환, 인내",
    reversedMeaning: "지연, 저항, 헛된 희생",
    uprightInterpretation: "다른 관점에서 상황을 바라보는 시기입니다. 잠깐의 희생이나 기다림이 필요할 수 있습니다.",
    reversedInterpretation: "불필요한 희생을 하거나 변화를 거부하고 있을 수 있습니다. 새로운 시각이 필요합니다.",
    keywords: ["희생", "관점 전환", "인내", "정지", "깨달음"],
    imageUrl: "/src/assets/hanged_man_1750753546934.webp"
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 끝과 시작, 재생",
    reversedMeaning: "변화 저항, 정체, 두려움",
    uprightInterpretation: "큰 변화와 전환의 시기입니다. 오래된 것을 놓아주고 새로운 시작을 준비하세요.",
    reversedInterpretation: "변화를 두려워하거나 과거에 집착하고 있을 수 있습니다. 변화를 받아들이는 용기가 필요합니다.",
    keywords: ["변화", "끝과 시작", "재생", "전환", "새로움"],
    imageUrl: "/src/assets/death_1750753399567.webp"
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    type: "major",
    uprightMeaning: "조화, 균형, 절제",
    reversedMeaning: "불균형, 과잉, 충돌",
    uprightInterpretation: "조화롭고 균형잡힌 접근이 필요한 시기입니다. 서로 다른 요소들을 조화롭게 결합하세요.",
    reversedInterpretation: "극단적이거나 불균형한 상태일 수 있습니다. 중도를 찾고 절제가 필요합니다.",
    keywords: ["조화", "균형", "절제", "융합", "중도"],
    imageUrl: "/src/assets/temperance_1750756185943.webp"
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "유혹, 집착, 속박",
    reversedMeaning: "해방, 각성, 자유",
    uprightInterpretation: "물질적 욕망이나 나쁜 습관에 얽매여 있을 수 있습니다. 진정한 자유를 위해 이를 극복해야 합니다.",
    reversedInterpretation: "속박에서 벗어나 자유를 찾는 시기입니다. 새로운 관점으로 문제를 해결할 수 있습니다.",
    keywords: ["유혹", "집착", "속박", "욕망", "그림자"],
    imageUrl: "/src/assets/devil_1750753399568.webp"
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    type: "major",
    uprightMeaning: "급작스런 변화, 파괴, 각성",
    reversedMeaning: "재건, 회복, 내적 변화",
    uprightInterpretation: "예상치 못한 급작스러운 변화가 일어날 수 있습니다. 이는 새로운 시작을 위한 과정입니다.",
    reversedInterpretation: "파괴 후 재건의 시기입니다. 내적 변화를 통해 더 강해질 수 있습니다.",
    keywords: ["급작스런 변화", "파괴", "각성", "해방", "진실"],
    imageUrl: "/src/assets/the_tower_1750756404175.webp"
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    type: "major",
    uprightMeaning: "희망, 영감, 치유",
    reversedMeaning: "절망, 방향성 상실, 실망",
    uprightInterpretation: "희망과 영감이 가득한 시기입니다. 꿈을 향해 나아가며 치유와 회복의 에너지를 받으세요.",
    reversedInterpretation: "실망이나 절망감을 느끼고 있을 수 있습니다. 내면의 빛을 다시 찾아야 합니다.",
    keywords: ["희망", "영감", "치유", "꿈", "영성"],
    imageUrl: "/src/assets/star_1750756185940.webp"
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    type: "major",
    uprightMeaning: "환상, 직감, 무의식",
    reversedMeaning: "진실 발견, 명확성, 혼란 해소",
    uprightInterpretation: "직감과 무의식의 메시지에 귀를 기울이는 시기입니다. 환상과 현실을 구분하는 지혜가 필요합니다.",
    reversedInterpretation: "숨겨진 진실이 드러나거나 혼란이 해소되는 시기입니다. 명확한 시각을 얻게 됩니다.",
    keywords: ["환상", "직감", "무의식", "신비", "착각"],
    imageUrl: "/src/assets/moon_1750754236247.webp"
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    type: "major",
    uprightMeaning: "기쁨, 성공, 활력",
    reversedMeaning: "일시적 실패, 낙관주의 부족",
    uprightInterpretation: "기쁨과 성공이 가득한 시기입니다. 긍정적 에너지와 활력으로 모든 것이 잘 풀려갑니다.",
    reversedInterpretation: "일시적인 어려움이 있을 수 있지만 곧 해결될 것입니다. 긍정적인 마음가짐을 유지하세요.",
    keywords: ["기쁨", "성공", "활력", "명확성", "축복"],
    imageUrl: "/src/assets/sun_1750756185942.webp"
  },
  {
    id: 20,
    name: "Judgement",
    nameKo: "심판",
    type: "major",
    uprightMeaning: "재생, 각성, 결정",
    reversedMeaning: "자기 비판, 회피, 지연",
    uprightInterpretation: "새로운 각성과 재생의 시기입니다. 과거를 정리하고 새로운 삶의 단계로 나아가세요.",
    reversedInterpretation: "자기 비판이나 결정 회피로 진전이 없을 수 있습니다. 용기를 내어 결단을 내리세요.",
    keywords: ["재생", "각성", "결정", "부활", "평가"],
    imageUrl: "/src/assets/judgement_1750753546935.webp"
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    type: "major",
    uprightMeaning: "완성, 성취, 통합",
    reversedMeaning: "미완성, 지연, 목표 부족",
    uprightInterpretation: "모든 것이 완성되고 성취되는 시기입니다. 한 단계가 마무리되며 새로운 시작을 준비할 수 있습니다.",
    reversedInterpretation: "목표가 아직 완성되지 않았거나 더 많은 노력이 필요합니다. 끝까지 포기하지 마세요.",
    keywords: ["완성", "성취", "통합", "달성", "순환"],
    imageUrl: "/src/assets/world_1750756404179.webp"
  },

  // 마이너 아르카나 - 컵 슈트 (감정, 사랑, 관계)
  {
    id: 22,
    name: "Ace of Cups",
    nameKo: "컵의 에이스",
    type: "minor",
    suit: "cups",
    uprightMeaning: "새로운 사랑, 감정의 시작",
    reversedMeaning: "감정적 막힘, 실망",
    uprightInterpretation: "새로운 사랑이나 깊은 감정적 연결이 시작되는 시기입니다.",
    reversedInterpretation: "감정적으로 막혀있거나 사랑에 실망할 수 있습니다.",
    keywords: ["새로운 사랑", "감정", "직감", "영성", "창조성"],
    imageUrl: "/src/assets/ace_of_cup_1750753399565.webp"
  },
  {
    id: 23,
    name: "Two of Cups",
    nameKo: "컵의 2",
    type: "minor",
    suit: "cups",
    uprightMeaning: "상호 사랑, 파트너십",
    reversedMeaning: "관계 문제, 불균형",
    uprightInterpretation: "서로 사랑하고 존중하는 건강한 파트너십을 나타냅니다.",
    reversedInterpretation: "관계에서 불균형이나 갈등이 있을 수 있습니다.",
    keywords: ["파트너십", "상호 사랑", "조화", "연결", "균형"],
    imageUrl: "/src/assets/ace_of_cups-1_1750753399566.webp"
  },
  {
    id: 24,
    name: "Three of Cups",
    nameKo: "컵의 3",
    type: "minor",
    suit: "cups",
    uprightMeaning: "우정, 축하, 사회적 연결",
    reversedMeaning: "외로움, 사회적 고립",
    uprightInterpretation: "친구들과의 즐거운 시간과 축하할 일이 있습니다.",
    reversedInterpretation: "사회적으로 고립되거나 외로움을 느낄 수 있습니다.",
    keywords: ["우정", "축하", "사회성", "기쁨", "연대"],
    imageUrl: "/src/assets/ace_of_cups_1750753399566.webp"
  },
  {
    id: 25,
    name: "Four of Cups",
    nameKo: "컵의 4",
    type: "minor",
    suit: "cups",
    uprightMeaning: "무관심, 기회 놓침",
    reversedMeaning: "새로운 기회, 각성",
    uprightInterpretation: "현재 상황에 만족하지 못하고 새로운 기회를 놓치고 있을 수 있습니다.",
    reversedInterpretation: "새로운 기회를 인식하고 받아들일 준비가 되었습니다.",
    keywords: ["무관심", "기회", "성찰", "재평가", "선택"],
    imageUrl: "/src/assets/four_of_cups_1750753546932.webp"
  },
  {
    id: 26,
    name: "Five of Cups",
    nameKo: "컵의 5",
    type: "minor",
    suit: "cups",
    uprightMeaning: "실망, 상실, 슬픔",
    reversedMeaning: "회복, 받아들임, 앞으로 나아감",
    uprightInterpretation: "상실이나 실망으로 슬픔을 겪고 있지만, 여전히 희망은 남아있습니다.",
    reversedInterpretation: "슬픔에서 회복되고 새로운 희망을 찾고 있습니다.",
    keywords: ["실망", "상실", "슬픔", "회복", "희망"],
    imageUrl: "/src/assets/five_of_cups_1750753399569.webp"
  },
  {
    id: 27,
    name: "Six of Cups",
    nameKo: "컵의 6",
    type: "minor",
    suit: "cups",
    uprightMeaning: "향수, 순수함, 과거의 기억",
    reversedMeaning: "과거에 얽매임, 미성숙",
    uprightInterpretation: "과거의 좋은 기억이나 어린 시절의 순수함을 떠올리는 시기입니다.",
    reversedInterpretation: "과거에 너무 얽매여 현재를 놓치고 있을 수 있습니다.",
    keywords: ["향수", "순수함", "과거", "기억", "동심"],
    imageUrl: "/src/assets/five_1750753399569.webp"
  },
  {
    id: 28,
    name: "Seven of Cups",
    nameKo: "컵의 7",
    type: "minor",
    suit: "cups",
    uprightMeaning: "환상, 선택의 혼란, 유혹",
    reversedMeaning: "명확성, 결정, 현실성",
    uprightInterpretation: "너무 많은 선택지로 혼란스럽거나 비현실적인 꿈에 빠져있을 수 있습니다.",
    reversedInterpretation: "명확한 목표를 설정하고 현실적인 결정을 내릴 시기입니다.",
    keywords: ["환상", "선택", "혼란", "유혹", "꿈"],
    imageUrl: "/src/assets/five2_1750753399569.webp"
  },
  {
    id: 29,
    name: "Eight of Cups",
    nameKo: "컵의 8",
    type: "minor",
    suit: "cups",
    uprightMeaning: "포기, 떠남, 영적 탐구",
    reversedMeaning: "두려움, 회피, 정체",
    uprightInterpretation: "현재 상황을 떠나 더 의미있는 것을 찾아 나서는 시기입니다.",
    reversedInterpretation: "변화를 두려워하여 정체되어 있을 수 있습니다.",
    keywords: ["포기", "떠남", "탐구", "변화", "성장"],
    imageUrl: "/src/assets/five3_1750753399569.webp"
  },
  {
    id: 30,
    name: "Nine of Cups",
    nameKo: "컵의 9",
    type: "minor",
    suit: "cups",
    uprightMeaning: "만족, 소원 성취, 행복",
    reversedMeaning: "자만, 과욕, 공허함",
    uprightInterpretation: "소원이 이루어지고 만족스러운 상태입니다. 감사한 마음을 가지세요.",
    reversedInterpretation: "겉으로는 만족해 보이지만 내면은 공허할 수 있습니다.",
    keywords: ["만족", "소원 성취", "행복", "감사", "풍요"],
    imageUrl: "/src/assets/nine_of_cups_1750754236248.webp"
  },
  {
    id: 31,
    name: "Ten of Cups",
    nameKo: "컵의 10",
    type: "minor",
    suit: "cups",
    uprightMeaning: "가족 행복, 완성된 사랑",
    reversedMeaning: "가족 갈등, 조화 부족",
    uprightInterpretation: "가족과의 조화로운 관계와 완성된 행복을 나타냅니다.",
    reversedInterpretation: "가족이나 가까운 사람들과의 갈등이 있을 수 있습니다.",
    keywords: ["가족", "행복", "조화", "완성", "사랑"],
    imageUrl: "/src/assets/nine_of_cups_1750754236248.webp"
  },
  {
    id: 32,
    name: "Page of Cups",
    nameKo: "컵의 페이지",
    type: "minor",
    suit: "cups",
    uprightMeaning: "감성, 창조적 메시지, 순수함",
    reversedMeaning: "감정적 미성숙, 환상",
    uprightInterpretation: "새로운 감정적 메시지나 창조적 영감을 받는 시기입니다.",
    reversedInterpretation: "감정적으로 미성숙하거나 비현실적인 기대를 가질 수 있습니다.",
    keywords: ["감성", "메시지", "창조성", "순수함", "직감"],
    imageUrl: "/src/assets/page_of_cups_1750754236248.webp"
  },
  {
    id: 33,
    name: "Knight of Cups",
    nameKo: "컵의 기사",
    type: "minor",
    suit: "cups",
    uprightMeaning: "로맨스, 감성적 행동, 따뜻함",
    reversedMeaning: "감정적 불안정, 변덕",
    uprightInterpretation: "감정에 따라 행동하며 로맨틱하고 따뜻한 에너지를 가진 시기입니다.",
    reversedInterpretation: "감정적으로 불안정하거나 변덕스러울 수 있습니다.",
    keywords: ["로맨스", "감성", "따뜻함", "행동력", "이상주의"],
    imageUrl: "/src/assets/page_of_cups_1750754236248.webp"
  },
  {
    id: 34,
    name: "Queen of Cups",
    nameKo: "컵의 여왕",
    type: "minor",
    suit: "cups",
    uprightMeaning: "직감, 양육, 감정적 지지",
    reversedMeaning: "감정적 의존, 과민함",
    uprightInterpretation: "강한 직감과 양육적 성향으로 다른 사람들을 돕는 시기입니다.",
    reversedInterpretation: "감정적으로 불안정하거나 다른 사람에게 과도하게 의존할 수 있습니다.",
    keywords: ["직감", "양육", "감정적 지지", "공감", "치유"],
    imageUrl: "/src/assets/queen_of_cups_1750754236249.webp"
  },
  {
    id: 35,
    name: "King of Cups",
    nameKo: "컵의 왕",
    type: "minor",
    suit: "cups",
    uprightMeaning: "감정적 균형, 지혜, 관대함",
    reversedMeaning: "감정적 조작, 변덕",
    uprightInterpretation: "감정적으로 성숙하고 균형잡힌 관점으로 상황을 다루는 시기입니다.",
    reversedInterpretation: "감정적으로 조작적이거나 일관성이 없을 수 있습니다.",
    keywords: ["감정적 균형", "지혜", "관대함", "성숙함", "평온"],
    imageUrl: "/src/assets/king_of_cups_1750753546936.webp"
  },

  // 마이너 아르카나 - 완드 슈트 (열정, 창조력, 행동력)
  {
    id: 36,
    name: "Ace of Wands",
    nameKo: "완드의 에이스",
    type: "minor",
    suit: "wands",
    uprightMeaning: "새로운 시작, 창조적 에너지",
    reversedMeaning: "창조력 부족, 지연",
    uprightInterpretation: "새로운 프로젝트나 창조적 아이디어가 시작되는 시기입니다.",
    reversedInterpretation: "창조적 에너지가 막히거나 시작이 지연될 수 있습니다.",
    keywords: ["새로운 시작", "창조성", "영감", "잠재력", "기회"],
    imageUrl: "/src/assets/ace_of_wands_1750753399566.webp"
  },
  {
    id: 37,
    name: "Two of Wands",
    nameKo: "완드의 2",
    type: "minor",
    suit: "wands",
    uprightMeaning: "계획, 미래 전망, 개인적 힘",
    reversedMeaning: "계획 부족, 두려움",
    uprightInterpretation: "미래를 계획하고 개인적 힘을 발휘하는 시기입니다.",
    reversedInterpretation: "계획이 부족하거나 미래에 대한 두려움이 있을 수 있습니다.",
    keywords: ["계획", "전망", "개인적 힘", "결정", "미래"],
    imageUrl: "/src/assets/ace_1750753399566.webp"
  },
  {
    id: 38,
    name: "Three of Wands",
    nameKo: "완드의 3",
    type: "minor",
    suit: "wands",
    uprightMeaning: "확장, 전망, 기다림",
    reversedMeaning: "지연, 좌절, 계획 실패",
    uprightInterpretation: "사업이나 계획이 확장되고 있으며 좋은 결과를 기다리는 시기입니다.",
    reversedInterpretation: "계획이 지연되거나 예상과 다른 결과가 나올 수 있습니다.",
    keywords: ["확장", "전망", "기다림", "진전", "협력"],
    imageUrl: "/src/assets/ace_1750753399566.webp"
  },
  {
    id: 39,
    name: "Four of Wands",
    nameKo: "완드의 4",
    type: "minor",
    suit: "wands",
    uprightMeaning: "축하, 안정성, 조화",
    reversedMeaning: "불안정, 갈등, 지연된 축하",
    uprightInterpretation: "성취를 축하하고 안정된 기반을 마련하는 시기입니다.",
    reversedInterpretation: "불안정한 상황이나 갈등으로 축하가 지연될 수 있습니다.",
    keywords: ["축하", "안정성", "조화", "성취", "기반"],
    imageUrl: "/src/assets/four_1750753546933.webp"
  },
  {
    id: 40,
    name: "Five of Wands",
    nameKo: "완드의 5",
    type: "minor",
    suit: "wands",
    uprightMeaning: "갈등, 경쟁, 장애물",
    reversedMeaning: "갈등 해결, 협력, 타협",
    uprightInterpretation: "경쟁이나 갈등 상황에 있지만 이를 통해 성장할 수 있습니다.",
    reversedInterpretation: "갈등이 해결되고 협력적인 해결책을 찾을 수 있습니다.",
    keywords: ["갈등", "경쟁", "장애물", "도전", "성장"],
    imageUrl: "/src/assets/eight_1750753399568.webp"
  },
  {
    id: 41,
    name: "Six of Wands",
    nameKo: "완드의 6",
    type: "minor",
    suit: "wands",
    uprightMeaning: "승리, 인정, 성공",
    reversedMeaning: "실패, 지연된 성공, 자만",
    uprightInterpretation: "노력이 인정받고 성공을 거두는 시기입니다.",
    reversedInterpretation: "성공이 지연되거나 겸손함이 필요할 수 있습니다.",
    keywords: ["승리", "인정", "성공", "리더십", "자신감"],
    imageUrl: "/src/assets/nine_1750754236248.webp"
  },
  {
    id: 42,
    name: "Seven of Wands",
    nameKo: "완드의 7",
    type: "minor",
    suit: "wands",
    uprightMeaning: "방어, 도전, 용기",
    reversedMeaning: "포기, 압박, 자신감 부족",
    uprightInterpretation: "어려운 상황에서도 자신의 입장을 방어하고 있습니다.",
    reversedInterpretation: "압박에 굴복하거나 자신감을 잃을 수 있습니다.",
    keywords: ["방어", "도전", "용기", "인내", "투지"],
    imageUrl: "/src/assets/ten_1750756185943.webp"
  },
  {
    id: 43,
    name: "Eight of Wands",
    nameKo: "완드의 8",
    type: "minor",
    suit: "wands",
    uprightMeaning: "빠른 행동, 진전, 소식",
    reversedMeaning: "지연, 좌절, 성급함",
    uprightInterpretation: "상황이 빠르게 진전되고 있으며 좋은 소식이 올 수 있습니다.",
    reversedInterpretation: "계획이 지연되거나 성급한 행동으로 문제가 생길 수 있습니다.",
    keywords: ["빠른 행동", "진전", "소식", "움직임", "변화"],
    imageUrl: "/src/assets/eight_1750753399568.webp"
  },
  {
    id: 44,
    name: "Nine of Wands",
    nameKo: "완드의 9",
    type: "minor",
    suit: "wands",
    uprightMeaning: "인내, 방어, 마지막 노력",
    reversedMeaning: "포기, 피로, 의심",
    uprightInterpretation: "어려운 상황이지만 포기하지 않고 인내하고 있습니다.",
    reversedInterpretation: "피로나 의심으로 포기하고 싶을 수 있습니다.",
    keywords: ["인내", "방어", "끈기", "피로", "마지막"],
    imageUrl: "/src/assets/nine_1750754236248.webp"
  },
  {
    id: 45,
    name: "Ten of Wands",
    nameKo: "완드의 10",
    type: "minor",
    suit: "wands",
    uprightMeaning: "부담, 책임, 과로",
    reversedMeaning: "부담 덜기, 위임, 해방",
    uprightInterpretation: "많은 책임과 부담을 지고 있지만 완성이 가까워지고 있습니다.",
    reversedInterpretation: "부담을 덜거나 다른 사람에게 위임할 시기입니다.",
    keywords: ["부담", "책임", "과로", "완성", "성취"],
    imageUrl: "/src/assets/ten_1750756185943.webp"
  },
  {
    id: 46,
    name: "Page of Wands",
    nameKo: "완드의 페이지",
    type: "minor",
    suit: "wands",
    uprightMeaning: "열정, 탐구, 새로운 아이디어",
    reversedMeaning: "성급함, 계획 부족",
    uprightInterpretation: "새로운 아이디어와 열정으로 탐구하는 시기입니다.",
    reversedInterpretation: "너무 성급하거나 계획 없이 행동할 수 있습니다.",
    keywords: ["열정", "탐구", "아이디어", "학습", "호기심"],
    imageUrl: "/src/assets/page_of_wands_1750754236248.webp"
  },
  {
    id: 47,
    name: "Knight of Wands",
    nameKo: "완드의 기사",
    type: "minor",
    suit: "wands",
    uprightMeaning: "모험, 충동, 빠른 행동",
    reversedMeaning: "무모함, 성급함, 방향성 부족",
    uprightInterpretation: "모험심과 빠른 행동력으로 목표를 추구하는 시기입니다.",
    reversedInterpretation: "너무 무모하거나 성급한 행동으로 문제가 생길 수 있습니다.",
    keywords: ["모험", "충동", "행동", "에너지", "용기"],
    imageUrl: "/src/assets/page_1750754236249.webp"
  },
  {
    id: 48,
    name: "Queen of Wands",
    nameKo: "완드의 여왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "자신감, 따뜻함, 결단력",
    reversedMeaning: "질투, 이기심, 신경질",
    uprightInterpretation: "자신감과 따뜻함으로 다른 사람들을 이끌어가는 시기입니다.",
    reversedInterpretation: "질투나 이기심으로 인해 관계가 어려워질 수 있습니다.",
    keywords: ["자신감", "따뜻함", "결단력", "리더십", "매력"],
    imageUrl: "/src/assets/queen_of_wands_1750754236249.webp"
  },
  {
    id: 49,
    name: "King of Wands",
    nameKo: "완드의 왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "리더십, 비전, 영감",
    reversedMeaning: "독재, 성급함, 무책임",
    uprightInterpretation: "강한 리더십과 비전으로 다른 사람들에게 영감을 주는 시기입니다.",
    reversedInterpretation: "독재적이거나 무책임한 태도로 문제가 생길 수 있습니다.",
    keywords: ["리더십", "비전", "영감", "권위", "창조성"],
    imageUrl: "/src/assets/ace_of_wands_1750753399566.webp"
  },

  // 마이너 아르카나 - 소드 슈트 (생각, 지성, 갈등)
  {
    id: 50,
    name: "Ace of Swords",
    nameKo: "소드의 에이스",
    type: "minor",
    suit: "swords",
    uprightMeaning: "명확성, 새로운 아이디어, 진실",
    reversedMeaning: "혼란, 잘못된 정보, 막힌 소통",
    uprightInterpretation: "명확한 사고와 새로운 아이디어로 문제를 해결하는 시기입니다.",
    reversedInterpretation: "혼란스럽거나 잘못된 정보로 인해 어려움을 겪을 수 있습니다.",
    keywords: ["명확성", "아이디어", "진실", "소통", "지성"],
    imageUrl: "/src/assets/ace_of_cup_1750753399565.webp"
  },
  {
    id: 51,
    name: "Two of Swords",
    nameKo: "소드의 2",
    type: "minor",
    suit: "swords",
    uprightMeaning: "결정 곤란, 균형, 회피",
    reversedMeaning: "결정, 명확성, 해결",
    uprightInterpretation: "어려운 결정을 앞두고 있거나 상황을 회피하고 있을 수 있습니다.",
    reversedInterpretation: "결정을 내리고 명확한 방향을 찾을 시기입니다.",
    keywords: ["결정", "균형", "회피", "선택", "갈등"],
    imageUrl: "/src/assets/ace_of_cups-1_1750753399566.webp"
  },
  {
    id: 52,
    name: "Three of Swords",
    nameKo: "소드의 3",
    type: "minor",
    suit: "swords",
    uprightMeaning: "가슴 아픔, 배신, 이별",
    reversedMeaning: "치유, 용서, 회복",
    uprightInterpretation: "감정적 상처나 배신으로 고통받고 있는 시기입니다.",
    reversedInterpretation: "상처에서 치유되고 용서를 통해 회복하는 시기입니다.",
    keywords: ["상처", "배신", "이별", "슬픔", "고통"],
    imageUrl: "/src/assets/ace_of_cups_1750753399566.webp"
  },
  {
    id: 53,
    name: "Four of Swords",
    nameKo: "소드의 4",
    type: "minor",
    suit: "swords",
    uprightMeaning: "휴식, 평화, 성찰",
    reversedMeaning: "불안, 정체, 회피",
    uprightInterpretation: "휴식과 성찰이 필요한 시기입니다. 잠시 멈추고 생각해보세요.",
    reversedInterpretation: "불안하거나 회피하고 있을 수 있습니다. 행동이 필요합니다.",
    keywords: ["휴식", "평화", "성찰", "명상", "회복"],
    imageUrl: "/src/assets/four2_1750753546934.webp"
  },
  {
    id: 54,
    name: "Five of Swords",
    nameKo: "소드의 5",
    type: "minor",
    suit: "swords",
    uprightMeaning: "갈등, 패배, 이기심",
    reversedMeaning: "용서, 화해, 겸손",
    uprightInterpretation: "갈등이나 논쟁에서 이겼지만 관계가 손상되었을 수 있습니다.",
    reversedInterpretation: "용서하고 화해하려는 노력이 필요한 시기입니다.",
    keywords: ["갈등", "패배", "이기심", "논쟁", "관계"],
    imageUrl: "/src/assets/five_of_cups_1750753399569.webp"
  },
  {
    id: 55,
    name: "Six of Swords",
    nameKo: "소드의 6",
    type: "minor",
    suit: "swords",
    uprightMeaning: "이동, 여행, 문제 해결",
    reversedMeaning: "정체, 저항, 과거에 매임",
    uprightInterpretation: "어려운 상황에서 벗어나 더 나은 곳으로 이동하는 시기입니다.",
    reversedInterpretation: "과거에 매여 있거나 변화에 저항하고 있을 수 있습니다.",
    keywords: ["이동", "여행", "변화", "해결", "진전"],
    imageUrl: "/src/assets/five_1750753399569.webp"
  },
  {
    id: 56,
    name: "Seven of Swords",
    nameKo: "소드의 7",
    type: "minor",
    suit: "swords",
    uprightMeaning: "속임수, 도둑질, 기만",
    reversedMeaning: "정직, 고백, 죄책감",
    uprightInterpretation: "누군가가 속이거나 숨기고 있는 것이 있을 수 있습니다.",
    reversedInterpretation: "진실을 고백하고 정직해질 시기입니다.",
    keywords: ["속임수", "기만", "비밀", "전략", "도피"],
    imageUrl: "/src/assets/five2_1750753399569.webp"
  },
  {
    id: 57,
    name: "Eight of Swords",
    nameKo: "소드의 8",
    type: "minor",
    suit: "swords",
    uprightMeaning: "제약, 갇힌 기분, 무력감",
    reversedMeaning: "해방, 자유, 제약 극복",
    uprightInterpretation: "제약이나 한계로 인해 갇힌 기분을 느끼고 있습니다.",
    reversedInterpretation: "제약에서 벗어나 자유를 찾는 시기입니다.",
    keywords: ["제약", "갇힌 기분", "무력감", "한계", "구속"],
    imageUrl: "/src/assets/five3_1750753399569.webp"
  },
  {
    id: 58,
    name: "Nine of Swords",
    nameKo: "소드의 9",
    type: "minor",
    suit: "swords",
    uprightMeaning: "걱정, 불안, 악몽",
    reversedMeaning: "희망, 회복, 깨달음",
    uprightInterpretation: "심한 걱정이나 불안으로 잠 못 이루는 시기입니다.",
    reversedInterpretation: "걱정에서 벗어나 희망을 찾는 시기입니다.",
    keywords: ["걱정", "불안", "악몽", "스트레스", "두려움"],
    imageUrl: "/src/assets/ace_of_wands_1750753399566.webp"
  },
  {
    id: 59,
    name: "Ten of Swords",
    nameKo: "소드의 10",
    type: "minor",
    suit: "swords",
    uprightMeaning: "끝, 배신, 고통의 절정",
    reversedMeaning: "회복, 재생, 새로운 시작",
    uprightInterpretation: "어려운 상황이 절정에 달했지만 곧 끝날 것입니다.",
    reversedInterpretation: "고통에서 회복되고 새로운 시작을 준비하는 시기입니다.",
    keywords: ["끝", "배신", "고통", "절망", "완성"],
    imageUrl: "/src/assets/ten2_1750756185943.webp"
  },
  {
    id: 60,
    name: "Page of Swords",
    nameKo: "소드의 페이지",
    type: "minor",
    suit: "swords",
    uprightMeaning: "호기심, 정보 수집, 새로운 아이디어",
    reversedMeaning: "가십, 속임수, 경솔함",
    uprightInterpretation: "새로운 정보나 아이디어에 대한 호기심이 강한 시기입니다.",
    reversedInterpretation: "잘못된 정보나 가십에 휘둘릴 수 있습니다.",
    keywords: ["호기심", "정보", "아이디어", "탐구", "학습"],
    imageUrl: "/src/assets/ace_of_cup_1750753399565.webp"
  },
  {
    id: 61,
    name: "Knight of Swords",
    nameKo: "소드의 기사",
    type: "minor",
    suit: "swords",
    uprightMeaning: "행동력, 용기, 성급함",
    reversedMeaning: "무모함, 충동, 공격성",
    uprightInterpretation: "빠른 행동력과 용기로 목표를 향해 달려나가는 시기입니다.",
    reversedInterpretation: "너무 성급하거나 무모한 행동으로 문제가 생길 수 있습니다.",
    keywords: ["행동력", "용기", "성급함", "결단력", "추진력"],
    imageUrl: "/src/assets/ace_of_cups-1_1750753399566.webp"
  },
  {
    id: 62,
    name: "Queen of Swords",
    nameKo: "소드의 여왕",
    type: "minor",
    suit: "swords",
    uprightMeaning: "지성, 독립성, 명확한 소통",
    reversedMeaning: "냉정함, 독선, 비판적",
    uprightInterpretation: "지성과 독립성으로 명확하게 소통하고 판단하는 시기입니다.",
    reversedInterpretation: "너무 냉정하거나 비판적인 태도로 인해 관계가 어려워질 수 있습니다.",
    keywords: ["지성", "독립성", "소통", "객관성", "판단력"],
    imageUrl: "/src/assets/ace_of_cups_1750753399566.webp"
  },
  {
    id: 63,
    name: "King of Swords",
    nameKo: "소드의 왕",
    type: "minor",
    suit: "swords",
    uprightMeaning: "권위, 지적 능력, 공정함",
    reversedMeaning: "독재, 냉혹함, 편견",
    uprightInterpretation: "지적 능력과 공정함으로 권위를 인정받는 시기입니다.",
    reversedInterpretation: "권위를 남용하거나 편견에 사로잡힐 수 있습니다.",
    keywords: ["권위", "지적 능력", "공정함", "리더십", "판단"],
    imageUrl: "/src/assets/ace_of_wands_1750753399566.webp"
  },

  // 마이너 아르카나 - 펜타클 슈트 (물질, 돈, 실용성)
  {
    id: 64,
    name: "Ace of Pentacles",
    nameKo: "펜타클의 에이스",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "새로운 기회, 물질적 시작",
    reversedMeaning: "기회 놓침, 탐욕",
    uprightInterpretation: "새로운 물질적 기회나 사업의 시작을 나타냅니다.",
    reversedInterpretation: "기회를 놓치거나 탐욕으로 문제가 생길 수 있습니다.",
    keywords: ["새로운 기회", "물질", "번영", "실용성", "기반"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 65,
    name: "Two of Pentacles",
    nameKo: "펜타클의 2",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "균형, 우선순위, 유연성",
    reversedMeaning: "불균형, 과부하, 스트레스",
    uprightInterpretation: "여러 일을 균형있게 처리하며 우선순위를 정하는 시기입니다.",
    reversedInterpretation: "일과 삶의 불균형이나 과부하로 스트레스를 받을 수 있습니다.",
    keywords: ["균형", "우선순위", "유연성", "변화", "적응"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 66,
    name: "Three of Pentacles",
    nameKo: "펜타클의 3",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "협력, 팀워크, 숙련",
    reversedMeaning: "협력 부족, 갈등, 미숙함",
    uprightInterpretation: "팀워크와 협력을 통해 좋은 결과를 얻는 시기입니다.",
    reversedInterpretation: "협력이 부족하거나 팀 내 갈등이 있을 수 있습니다.",
    keywords: ["협력", "팀워크", "숙련", "학습", "기술"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  },
  {
    id: 67,
    name: "Four of Pentacles",
    nameKo: "펜타클의 4",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "보안, 절약, 소유",
    reversedMeaning: "관대함, 나눔, 해방",
    uprightInterpretation: "안정성을 추구하며 소유한 것을 지키려는 시기입니다.",
    reversedInterpretation: "관대함을 보이거나 집착에서 해방되는 시기입니다.",
    keywords: ["보안", "절약", "소유", "안정", "통제"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 68,
    name: "Five of Pentacles",
    nameKo: "펜타클의 5",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "빈곤, 고립, 영적 도움 필요",
    reversedMeaning: "회복, 도움 받기, 개선",
    uprightInterpretation: "물질적 또는 정신적으로 어려운 시기를 겪고 있습니다.",
    reversedInterpretation: "어려운 상황이 점차 개선되고 있습니다.",
    keywords: ["빈곤", "고립", "도움", "어려움", "지원"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  },
  {
    id: 69,
    name: "Six of Pentacles",
    nameKo: "펜타클의 6",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "관대함, 나눔, 상호부조",
    reversedMeaning: "이기심, 불균등, 부채",
    uprightInterpretation: "관대하게 나누거나 도움을 받는 균형잡힌 시기입니다.",
    reversedInterpretation: "불균등한 관계나 이기적인 태도로 문제가 생길 수 있습니다.",
    keywords: ["관대함", "나눔", "균형", "도움", "선행"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 70,
    name: "Seven of Pentacles",
    nameKo: "펜타클의 7",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "인내, 평가, 투자",
    reversedMeaning: "조급함, 포기, 실망",
    uprightInterpretation: "오랜 노력의 결과를 평가하고 기다리는 시기입니다.",
    reversedInterpretation: "조급해하거나 결과에 실망할 수 있습니다.",
    keywords: ["인내", "평가", "투자", "결과", "기다림"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  },
  {
    id: 71,
    name: "Eight of Pentacles",
    nameKo: "펜타클의 8",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "숙련, 열심히 일함, 기술 향상",
    reversedMeaning: "게으름, 완벽주의, 미숙함",
    uprightInterpretation: "기술을 향상시키고 열심히 일하는 시기입니다.",
    reversedInterpretation: "게으르거나 완벽주의로 진전이 없을 수 있습니다.",
    keywords: ["숙련", "노력", "기술", "향상", "전문성"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  },
  {
    id: 72,
    name: "Nine of Pentacles",
    nameKo: "펜타클의 9",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "독립, 풍요, 성취",
    reversedMeaning: "의존, 과시, 허영",
    uprightInterpretation: "독립적이고 풍요로운 상태를 달성한 시기입니다.",
    reversedInterpretation: "다른 사람에게 의존하거나 허영에 빠질 수 있습니다.",
    keywords: ["독립", "풍요", "성취", "자급자족", "품격"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 73,
    name: "Ten of Pentacles",
    nameKo: "펜타클의 10",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "가족 재산, 전통, 안정",
    reversedMeaning: "가족 갈등, 재산 손실",
    uprightInterpretation: "가족의 안정과 재산이 확실하게 구축된 시기입니다.",
    reversedInterpretation: "가족 갈등이나 재산 손실이 있을 수 있습니다.",
    keywords: ["가족", "재산", "전통", "안정", "유산"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  },
  {
    id: 74,
    name: "Page of Pentacles",
    nameKo: "펜타클의 페이지",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "학습, 새로운 기회, 실용성",
    reversedMeaning: "게으름, 부족한 계획",
    uprightInterpretation: "새로운 기술이나 기회를 학습하는 시기입니다.",
    reversedInterpretation: "게으르거나 계획이 부족할 수 있습니다.",
    keywords: ["학습", "기회", "실용성", "성장", "준비"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 75,
    name: "Knight of Pentacles",
    nameKo: "펜타클의 기사",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "근면, 신실함, 실용성",
    reversedMeaning: "게으름, 완고함, 정체",
    uprightInterpretation: "꾸준하고 근면하게 목표를 향해 나아가는 시기입니다.",
    reversedInterpretation: "게으르거나 완고한 태도로 진전이 없을 수 있습니다.",
    keywords: ["근면", "신실함", "실용성", "꾸준함", "책임"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  },
  {
    id: 76,
    name: "Queen of Pentacles",
    nameKo: "펜타클의 여왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "풍요, 양육, 실용성",
    reversedMeaning: "과도한 물질주의, 자기중심적",
    uprightInterpretation: "풍요로운 환경에서 다른 사람을 양육하고 돌보는 시기입니다.",
    reversedInterpretation: "과도한 물질주의나 자기중심적인 태도를 보일 수 있습니다.",
    keywords: ["풍요", "양육", "실용성", "돌봄", "안정"],
    imageUrl: "/src/assets/ace1_1750753399567.webp"
  },
  {
    id: 77,
    name: "King of Pentacles",
    nameKo: "펜타클의 왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "성공, 풍요, 관대함",
    reversedMeaning: "탐욕, 완고함, 권위주의",
    uprightInterpretation: "물질적 성공과 풍요를 달성하며 다른 사람에게 관대함을 베푸는 시기입니다.",
    reversedInterpretation: "과도한 탐욕이나 완고한 태도로 문제가 생길 수 있습니다.",
    keywords: ["성공", "풍요", "관대함", "권위", "안정"],
    imageUrl: "/src/assets/7_1750753399565.webp"
  }
];

// 추가 함수들
export function generateOverallReading(cards: any[], isPremium: boolean = false): string {
  if (isPremium) {
    return getCjtTarotMasterStyleInterpretation(cards);
  } else {
    return getSimpleInterpretation(cards);
  }
}

function getSimpleInterpretation(cards: any[]): string {
  let interpretation = "";
  
  interpretation += "**카드 종합 분석**\n\n";
  const majorCount = cards.filter((c: any) => c.type === 'major').length;
  const minorCount = cards.filter((c: any) => c.type === 'minor').length;
  
  if (majorCount >= 3) {
    interpretation += "당신의 인생에 특별한 변화의 바람이 불고 있어요. 메이저 아르카나 카드들이 많이 나타나는 것은 운명이 당신에게 중요한 메시지를 전하고 있다는 뜻이에요.\n\n";
  } else if (minorCount >= 3) {
    interpretation += "지금 당신에게는 현실적이고 구체적인 행동이 가장 필요한 시기예요. 마이너 아르카나 카드들이 주를 이루는 것은 꿈만 꾸는 것이 아니라, 한 걸음씩 차근차근 목표를 향해 나아가야 할 때라는 뜻이에요.\n\n";
  } else {
    interpretation += "정말 아름다운 균형을 이루고 있네요. 메이저와 마이너 아르카나가 조화롭게 나타나는 것은 당신이 영적인 성장과 현실적인 행동 사이의 완벽한 밸런스를 찾을 수 있다는 뜻이에요.\n\n";
  }
  
  interpretation += "**종합 메시지**\n\n";
  interpretation += `지금 당신은 ${cards[0].uprightMeaning}의 시기에 있어요. 비록 ${cards[1].uprightMeaning}과 같은 어려움이 있지만, 이것은 더 나은 내일을 위한 소중한 배움의 과정입니다. `;
  interpretation += `당신에게 필요한 답은 ${cards[2].uprightMeaning} 안에 숨어 있어요. `;
  interpretation += `이러한 깨달음을 마음에 품고 행동한다면, ${cards[3].uprightMeaning}이 가져다주는 새로운 장이 펼쳐질 것입니다.\n\n`;
  interpretation += "타로는 당신 마음 깊은 곳에 이미 알고 있는 답을 일깨워주는 거울이에요. 카드가 전하는 메시지를 마음에 새기고, 당신만의 길을 용기 있게 걸어가세요.";
  
  return interpretation;
}

function getCjtTarotMasterStyleInterpretation(cards: any[]): string {
  let interpretation = "";
  
  interpretation += "**카드 종합 분석**\n\n";
  interpretation += analyzeCardCombination(cards) + "\n\n";
  
  interpretation += "**종합 메시지**\n\n";
  interpretation += `현재 ${cards[0].nameKo}가 보여주는 상황에서 ${cards[1].nameKo}로 상징되는 도전에 직면해 있습니다. `;
  interpretation += `${cards[2].nameKo}의 조언을 따라 행동한다면, ${cards[3].nameKo}가 나타내는 긍정적인 미래로 나아갈 수 있을 것입니다.\n`;
  interpretation += "타로 카드는 현재의 에너지와 가능성을 보여주는 도구입니다. 카드의 메시지를 참고하여 자신만의 길을 만들어가세요.";
  
  return interpretation;
}

function analyzeCardCombination(cards: any[]): string {
  const majorCount = cards.filter((c: any) => c.type === 'major').length;
  const minorCount = cards.filter((c: any) => c.type === 'minor').length;
  
  if (majorCount > minorCount) {
    return "메이저 아르카나 카드가 많이 나타난 것은 현재 당신의 삶에서 중요한 변화와 성장의 시기임을 의미합니다. 영적이고 깊이 있는 변화가 일어나고 있으며, 이는 단순한 일상적 변화를 넘어서는 근본적인 전환점입니다.";
  } else if (minorCount > majorCount) {
    return "마이너 아르카나 카드가 주를 이루는 것은 일상적이고 실용적인 영역에서의 변화와 성장에 집중해야 함을 나타냅니다. 구체적인 행동과 실천을 통해 목표를 달성할 수 있는 시기입니다.";
  } else {
    return "메이저와 마이너 아르카나가 균형을 이루고 있어, 영적 성장과 실용적 행동이 조화롭게 이루어져야 함을 보여줍니다. 내면의 깨달음을 현실에 적용하는 것이 중요합니다.";
  }
}

export function generatePersonalizedReading(userQuestion: string, cardNames: string[]): string {
  if (cardNames.length !== 3) {
    throw new Error("3장의 카드가 필요합니다.");
  }

  const questionLower = userQuestion.toLowerCase();
  let theme = 'general';
  
  if (questionLower.includes('사랑') || questionLower.includes('연애') || questionLower.includes('결혼')) {
    theme = 'love';
  } else if (questionLower.includes('사업') || questionLower.includes('돈') || questionLower.includes('직업')) {
    theme = 'business';
  } else if (questionLower.includes('영적') || questionLower.includes('성장') || questionLower.includes('깨달음')) {
    theme = 'spiritual';
  }

  return `${userQuestion}에 대한 답변입니다.

${cardNames[0]}은 현재 상황을 나타내고, ${cardNames[1]}은 영향을 받고 있는 요소를 보여주며, ${cardNames[2]}는 해결책을 제시합니다.

카드의 조합을 통해 보면, 현재 상황에서 중요한 것은 균형과 조화입니다. 어려움이 있더라도 내면의 지혜를 믿고 차근차근 나아가세요.`;
}

export function generateRandomPosition(): 'upright' | 'reversed' {
  return 'upright'; // 항상 정방향으로 고정
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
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