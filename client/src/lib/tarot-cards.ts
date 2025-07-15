import { TarotCard } from "@shared/schema";

// 모든 카드 이미지 Import - 올바른 파일명으로 수정
// Major Arcana
import foolCard from "@assets/fool_1750753399569.webp";
import magicianCard from "@assets/magician_1752564398946.webp";
import highPriestessCard from "@assets/high priestess_1750753546935.webp";
import empressCard from "@assets/empress_1750753399568.webp";
import emperorCard from "@assets/emperor_1750753399568.webp";
import hierophantCard from "@assets/hierophant_1752564398943.webp";
import loversCard from "@assets/lovers2_1750754236246.webp";
import chariotCard from "@assets/chariot_1752564398941.webp";
import strengthCard from "@assets/strength_1752564398946.webp";
import hermitCard from "@assets/hermit_1750753546935.webp";
import wheelCard from "@assets/wheel of fortune_1752564826842.webp";
import justiceCard from "@assets/justice_1752564398945.webp";
import hangedCard from "@assets/hanged man_1752564398942.webp";
import deathCard from "@assets/death_1752564398942.webp";
import temperanceCard from "@assets/temperance_1752564398947.webp";
import devilCard from "@assets/devil_1750753399568.webp";
import towerCard from "@assets/tower_1750756404177.webp";
import starCard from "@assets/star_1750756185940.webp";
import moonCard from "@assets/moon_1750754236247.webp";
import sunCard from "@assets/sun_1752564398947.webp";
import judgementCard from "@assets/judgement_1752564398945.webp";
import worldCard from "@assets/world_1752564826843.webp";
import ipuniCard from "@assets/ipuni_1752564398944.webp";

// Cups Suit
import aceOfCupsCard from "@assets/ace of cups_1752564849347.webp";
import twoOfCupsCard from "@assets/two of cups_1752564849356.webp";
import threeOfCupsCard from "@assets/three of cups_1752564849355.webp";
import fourOfCupsCard from "@assets/four of cups_1752564849350.webp";
import fiveOfCupsCard from "@assets/five of cups_1752564849349.webp";
import sixOfCupsCard from "@assets/six of cups_1752564849354.webp";
import sevenOfCupsCard from "@assets/seven of cups_1752564849354.webp";
import eightOfCupsCard from "@assets/eight of cups_1752564849348.webp";
import nineOfCupsCard from "@assets/nine of cups_1752564849353.webp";
import tenOfCupsCard from "@assets/ten of cups_1752564849355.webp";
import pageOfCupsCard from "@assets/page of cups_1752564849353.webp";
import knightOfCupsCard from "@assets/knight of cups_1752564849352.webp";
import queenOfCupsCard from "@assets/queen of cups_1752564849353.webp";
import kingOfCupsCard from "@assets/king of cups_1752564849351.webp";

// Pentacles Suit
import aceOfPentaclesCard from "@assets/ace of pentacles_1752565151574.webp";
import twoOfPentaclesCard from "@assets/two of pentacles_1752565151580.webp";
import threeOfPentaclesCard from "@assets/three of pentacles_1752565151580.webp";
import fourOfPentaclesCard from "@assets/four of pentacles_1752565151577.webp";
import fiveOfPentaclesCard from "@assets/five of pentacles_1752565151577.webp";
import sixOfPentaclesCard from "@assets/six of pentacles_1752565151579.webp";
import sevenOfPentaclesCard from "@assets/seven of pentacles_1752565151579.webp";
import eightOfPentaclesCard from "@assets/eight of pentacles_1752565151576.webp";
import nineOfPentaclesCard from "@assets/nine of pentacles_1752565151578.webp";
import tenOfPentaclesCard from "@assets/ten of pentacles_1752565151579.webp";
import pageOfPentaclesCard from "@assets/page of pentacles_1752565151578.webp";
import knightOfPentaclesCard from "@assets/knight of pentacles_1752565151578.webp";
import queenOfPentaclesCard from "@assets/queen of pentacle_1752565151579.webp";
import kingOfPentaclesCard from "@assets/king of pentacles_1752565151578.webp";

// Swords Suit
import aceOfSwordsCard from "@assets/ace of swords_1752565468162.webp";
import twoOfSwordsCard from "@assets/two of swords_1752565468168.webp";
import threeOfSwordsCard from "@assets/three of swords_1752565468167.webp";
import fourOfSwordsCard from "@assets/four of swords_1752565468164.webp";
import fiveOfSwordsCard from "@assets/five of swords_1752565468164.webp";
import sixOfSwordsCard from "@assets/six of swords_1752565468166.webp";
import sevenOfSwordsCard from "@assets/seven of swords_1752565468166.webp";
import eightOfSwordsCard from "@assets/eight of swords_1752565468163.webp";
import nineOfSwordsCard from "@assets/nine of swords_1752565468165.webp";
import tenOfSwordsCard from "@assets/ten of swords_1752565468167.webp";
import pageOfSwordsCard from "@assets/page of swords_1752565468165.webp";
import knightOfSwordsCard from "@assets/knight of swords_1752565468165.webp";
import queenOfSwordsCard from "@assets/queen of swords_1752565468165.webp";
import kingOfSwordsCard from "@assets/king of swords_1752565468164.webp";

// Wands Suit
import aceOfWandsCard from "@assets/ace of wands_1752565873505.webp";
import twoOfWandsCard from "@assets/two of wands_1752565873514.webp";
import threeOfWandsCard from "@assets/three of wands_1752565873513.webp";
import fourOfWandsCard from "@assets/four of wands_1752565873508.webp";
import fiveOfWandsCard from "@assets/five of wands_1752565873507.webp";
import sixOfWandsCard from "@assets/six of wands_1752565873512.webp";
import sevenOfWandsCard from "@assets/seven of wands_1752565873511.webp";
import eightOfWandsCard from "@assets/eight of wands_1752565873506.webp";
import nineOfWandsCard from "@assets/nine of wands_1752565873509.webp";
import tenOfWandsCard from "@assets/ten of wands_1752565873513.webp";
import pageOfWandsCard from "@assets/page of wands_1752565873509.webp";
import knightOfWandsCard from "@assets/knight of wands_1752565873509.webp";
import queenOfWandsCard from "@assets/queen of wands_1752565873510.webp";
import kingOfWandsCard from "@assets/king of wands_1752565873508.webp";

export const TAROT_CARDS: TarotCard[] = [
  // Major Arcana Cards
  {
    id: 0,
    name: "The Fool",
    nameKo: "바보",
    type: "major",
    uprightMeaning: "새로운 시작, 순수함, 모험, 자유",
    reversedMeaning: "무모함, 어리석음, 위험한 선택",
    uprightInterpretation: "새로운 여행과 모험을 시작할 때입니다. 순수한 마음과 열린 자세로 미지의 세계에 발을 내딛으세요. 과거에 얽매이지 말고 자유롭게 새로운 경험을 받아들이세요.",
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
    uprightInterpretation: "당신 안에 무한한 가능성이 있습니다. 의지와 집중력으로 원하는 것을 창조할 수 있는 시기입니다. 모든 도구와 능력이 갖춰져 있으니 자신감을 가지고 행동하세요.",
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
    uprightInterpretation: "내면의 목소리에 귀를 기울이고 직감을 신뢰하는 시기입니다. 논리적 사고보다는 직관과 내재된 지혜를 통해 답을 찾을 수 있습니다. 명상과 성찰의 시간을 가져보세요.",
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
    uprightInterpretation: "풍요로움과 창조적 에너지가 넘치는 시기입니다. 모성적 사랑과 보살핌을 통해 주변을 풍요롭게 만들 수 있습니다. 자연과 조화를 이루며 창조적인 활동에 전념하세요.",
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
    uprightInterpretation: "강한 리더십과 확고한 의지로 질서를 세우는 시기입니다. 책임감을 가지고 주변을 이끌며 안정된 기반을 구축하세요. 체계적이고 논리적인 접근이 필요합니다.",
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
    uprightInterpretation: "전통적인 지혜와 가르침이 필요한 시기입니다. 멘토나 스승의 조언을 구하거나, 체계적인 학습을 통해 성장할 수 있습니다. 영적인 가르침에 마음을 열어보세요.",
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
    uprightInterpretation: "중요한 관계나 선택의 기로에 서 있는 시기입니다. 진정한 사랑과 조화로운 관계를 추구하며, 마음의 소리에 따라 올바른 선택을 하세요. 균형과 조화가 중요합니다.",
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
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 나아가는 시기입니다. 상반된 힘들을 조화롭게 통제하여 승리를 쟁취할 수 있습니다. 자신감을 가지고 전진하세요.",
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
    uprightInterpretation: "물리적 힘보다는 정신적, 감정적 힘이 필요한 시기입니다. 인내와 사랑으로 어려움을 극복할 수 있습니다. 자신의 내면의 힘을 믿고 차분하게 대처하세요.",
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
    uprightInterpretation: "내면의 지혜를 찾기 위해 고요하고 평온한 시간이 필요합니다. 혼자만의 시간을 통해 자신을 깊이 있게 탐구하고 영적 성장을 이루세요. 답은 내면에 있습니다.",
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
    uprightInterpretation: "운명의 바퀴가 돌아가며 새로운 기회가 다가오고 있습니다. 변화를 받아들이고 흐름에 맞춰 행동하세요. 좋은 운이 따를 것입니다.",
    reversedInterpretation: "일시적인 불운이나 예상치 못한 변화에 직면한 상태입니다.",
    keywords: ["운명", "기회", "변화", "행운"],
    imageUrl: wheelCard
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "공정, 균형, 진실, 책임",
    reversedMeaning: "불공정, 편견, 거짓, 책임 회피",
    uprightInterpretation: "공정하고 균형잡힌 판단이 필요한 시기입니다. 진실과 정의가 밝혀지며, 과거의 행동에 대한 결과를 받게 됩니다. 정직하고 공정한 태도를 유지하세요.",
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
    uprightInterpretation: "현재 상황을 새로운 관점에서 바라볼 필요가 있습니다. 잠시 멈춰서 내면을 성찰하고 기다리는 것이 최선의 선택일 수 있습니다. 인내심을 가지고 때를 기다리세요.",
    reversedInterpretation: "무의미한 기다림이나 불필요한 희생을 하고 있는 상태입니다.",
    keywords: ["희생", "인내", "관점변화", "깨달음"],
    imageUrl: hangedCard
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
    imageUrl: deathCard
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
    imageUrl: temperanceCard
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "유혹, 속박, 물질주의, 욕망",
    reversedMeaning: "해방, 자유, 극복, 깨달음",
    uprightInterpretation: "물질적 욕망이나 나쁜 습관에 얽매여 있는 상태입니다. 자신을 속박하는 것들을 인식하고 이를 극복할 의지가 필요합니다. 진정한 자유를 위해 용기를 내세요.",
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
    uprightInterpretation: "희망과 영감이 가득한 시기입니다. 어려운 시기가 지나고 평화와 치유의 시간이 다가옵니다. 자신의 꿈과 이상을 믿고 계속 나아가세요.",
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
    uprightInterpretation: "직관과 잠재의식이 중요한 역할을 하는 시기입니다. 논리보다는 느낌과 직감을 신뢰하세요. 꿈과 상상력을 통해 새로운 통찰을 얻을 수 있습니다.",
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
    uprightInterpretation: "밝고 긍정적인 에너지가 가득한 시기입니다. 성공과 기쁨, 풍요로움이 당신을 기다리고 있습니다. 자신감을 가지고 당당하게 앞으로 나아가세요. 모든 일이 순조롭게 풀릴 것입니다.",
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
    uprightInterpretation: "과거를 돌아보고 깨달음을 얻는 시기입니다. 자신과 타인을 용서하고 새로운 기회를 맞이할 준비를 하세요. 영적인 각성과 함께 새로운 삶의 단계가 시작됩니다.",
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
    uprightInterpretation: "순수한 마음으로 직감을 따르세요. 이푸니의 마법적 지혜가 당신을 올바른 길로 안내할 것입니다. 복잡하게 생각하지 말고 마음의 소리에 귀 기울이세요.",
    reversedInterpretation: "직감이 흐려지거나 순수함을 잃어가는 상태입니다.",
    keywords: ["순수", "직감", "마법", "안내"],
    imageUrl: ipuniCard
  },

  // Minor Arcana - Cups Suit
  {
    id: 101,
    name: "Ace of Cups",
    nameKo: "컵 에이스",
    type: "minor",
    suit: "cups",
    uprightMeaning: "새로운 사랑, 감정의 풍요, 영적 깨달음",
    reversedMeaning: "감정 차단, 사랑 부족, 내적 공허",
    uprightInterpretation: "새로운 감정과 사랑이 당신의 삶에 들어올 준비가 되었습니다. 마음을 열고 순수한 감정을 받아들이세요. 영적인 깨달음과 내적 평화도 함께 따라올 것입니다.",
    reversedInterpretation: "감정을 차단하거나 사랑을 거부하는 상태입니다.",
    keywords: ["새로운 사랑", "감정풍요", "영적깨달음", "내적평화"],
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
    uprightInterpretation: "서로에 대한 깊은 이해와 사랑이 바탕이 된 관계가 형성되고 있습니다. 파트너십과 협력을 통해 더 큰 성과를 이룰 수 있습니다. 조화로운 관계를 유지하세요.",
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
    uprightInterpretation: "친구들과 함께 기쁨을 나누고 축하할 일이 생깁니다. 사회적 연결과 우정이 당신에게 힘이 되어줄 것입니다. 다른 사람들과의 관계를 소중히 여기세요.",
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
    uprightInterpretation: "현재 상황을 다시 돌아보고 내적 성찰을 통해 새로운 방향을 모색하는 시기입니다. 명상과 깊은 사색을 통해 답을 찾을 수 있습니다. 새로운 기회를 놓치지 마세요.",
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
    uprightInterpretation: "상실과 실망감을 경험하고 있지만, 아직 남아있는 것들에 감사하는 마음을 가져야 합니다. 과거의 후회보다는 미래의 가능성에 집중하세요. 시간이 상처를 치유해줄 것입니다.",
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
    uprightInterpretation: "과거의 소중한 기억들이 현재의 당신에게 위안과 힘을 주고 있습니다. 순수했던 시절의 감정을 되찾고 옛 친구들과의 재회를 통해 새로운 활력을 얻으세요.",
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
    uprightInterpretation: "많은 선택지 앞에서 혼란스러워하고 있습니다. 환상과 현실을 구분하고 실현 가능한 목표를 선택하세요. 너무 많은 선택에 압도되지 말고 차근차근 결정하세요.",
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
    uprightInterpretation: "현재의 상황을 떠나 새로운 영적 여행을 시작할 때입니다. 안전하지만 만족스럽지 않은 상황을 포기하고 더 깊은 의미를 찾기 위해 나아가세요.",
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
    uprightInterpretation: "감정적으로 매우 만족스러운 상태입니다. 원하던 것을 얻었고 행복감을 느끼고 있습니다. 이 순간의 기쁨을 충분히 누리되, 감사하는 마음을 잊지 마세요.",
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
    uprightInterpretation: "가족과 사랑하는 사람들과의 완전한 화합을 이루는 시기입니다. 감정적으로 매우 충족되고 행복한 상태입니다. 이 소중한 순간을 깊이 간직하세요.",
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
    uprightInterpretation: "새로운 창의적 아이디어와 감정적 영감을 받고 있습니다. 직관을 믿고 예술적 표현이나 창작 활동에 도전해보세요. 순수한 마음으로 새로운 경험을 받아들이세요.",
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
    uprightInterpretation: "감정에 이끌려 행동하는 시기입니다. 로맨틱한 만남이나 예술적 영감을 통해 새로운 활력을 얻을 수 있습니다. 마음의 소리를 따라 용기 있게 행동하세요.",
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
    uprightInterpretation: "뛰어난 직관력과 공감 능력을 발휘하여 다른 사람들을 이해하고 도울 수 있습니다. 감정적으로 성숙하고 안정된 상태에서 따뜻한 보살핌을 베풀어주세요.",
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
    uprightInterpretation: "감정과 이성의 완벽한 균형을 이루고 있습니다. 연민과 지혜를 바탕으로 한 리더십을 발휘하여 주변 사람들을 이끌어가세요. 감정적 성숙함이 빛을 발하는 시기입니다.",
    reversedInterpretation: "감정 조절에 실패하거나 감정을 조작하려는 상태입니다.",
    keywords: ["감정적균형", "연민", "지혜", "리더십"],
    imageUrl: kingOfCupsCard
  },

  // Minor Arcana - Pentacles Suit
  {
    id: 201,
    name: "Ace of Pentacles",
    nameKo: "펜타클 에이스",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "새로운 기회, 물질적 풍요, 실용성",
    reversedMeaning: "기회 놓침, 물질적 손실, 계획 부족",
    uprightInterpretation: "새로운 물질적 기회나 실용적인 프로젝트가 시작되려고 합니다. 안정적인 기반을 구축하고 실질적인 결과를 얻을 수 있는 시기입니다. 현실적인 접근이 성공의 열쇠입니다.",
    reversedInterpretation: "좋은 기회를 놓치거나 실용적인 계획이 부족한 상태입니다.",
    keywords: ["새로운기회", "물질적풍요", "실용성", "안정"],
    imageUrl: aceOfPentaclesCard
  },
  {
    id: 202,
    name: "Two of Pentacles",
    nameKo: "펜타클 2",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "균형, 적응력, 유연성, 다중 작업",
    reversedMeaning: "불균형, 과부하, 우선순위 혼란",
    uprightInterpretation: "여러 가지 일을 동시에 처리하면서도 균형을 유지하는 능력이 필요합니다. 유연성과 적응력을 발휘하여 변화하는 상황에 맞춰 대응하세요.",
    reversedInterpretation: "너무 많은 일로 인해 균형을 잃고 있는 상태입니다.",
    keywords: ["균형", "적응력", "유연성", "다중작업"],
    imageUrl: twoOfPentaclesCard
  },
  {
    id: 203,
    name: "Three of Pentacles",
    nameKo: "펜타클 3",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "협력, 팀워크, 기술, 전문성",
    reversedMeaning: "협력 부족, 의견 충돌, 실력 부족",
    uprightInterpretation: "팀워크와 협력을 통해 훌륭한 성과를 달성할 수 있습니다. 전문성과 기술력을 인정받고 다른 사람들과 함께 일하는 기쁨을 느끼세요.",
    reversedInterpretation: "협력이 잘 이루어지지 않거나 기술적인 문제가 있는 상태입니다.",
    keywords: ["협력", "팀워크", "기술", "전문성"],
    imageUrl: threeOfPentaclesCard
  },
  {
    id: 204,
    name: "Four of Pentacles",
    nameKo: "펜타클 4",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "안정, 보수성, 절약, 통제",
    reversedMeaning: "관대함, 투자, 위험 감수",
    uprightInterpretation: "안정을 추구하고 보수적인 접근을 하는 시기입니다. 절약하고 계획적으로 관리하여 안전한 기반을 유지하세요. 때로는 변화보다 안정이 더 중요합니다.",
    reversedInterpretation: "너무 보수적이던 태도에서 벗어나 새로운 투자나 변화를 시도하는 시기입니다.",
    keywords: ["안정", "보수성", "절약", "통제"],
    imageUrl: fourOfPentaclesCard
  },
  {
    id: 205,
    name: "Five of Pentacles",
    nameKo: "펜타클 5",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "재정 어려움, 궁핍, 외로움, 도움 필요",
    reversedMeaning: "회복, 도움 받기, 재정 호전",
    uprightInterpretation: "경제적 어려움이나 물질적 부족함을 경험하고 있습니다. 하지만 도움을 요청하고 받아들이는 것을 주저하지 마세요. 어려운 시기는 지나갈 것입니다.",
    reversedInterpretation: "어려운 시기에서 벗어나 회복하고 있는 상태입니다.",
    keywords: ["재정어려움", "궁핍", "외로움", "회복"],
    imageUrl: fiveOfPentaclesCard
  },
  {
    id: 206,
    name: "Six of Pentacles",
    nameKo: "펜타클 6",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "관대함, 나눔, 공정성, 호혜",
    reversedMeaning: "이기심, 불공정, 의존성",
    uprightInterpretation: "주고받는 균형이 잘 이루어지고 있습니다. 관대한 마음으로 나눔을 실천하고, 받을 때는 감사하는 마음으로 받아들이세요. 공정한 교환이 이루어지는 시기입니다.",
    reversedInterpretation: "이기적이 되거나 불공정한 거래가 이루어지고 있는 상태입니다.",
    keywords: ["관대함", "나눔", "공정성", "호혜"],
    imageUrl: sixOfPentaclesCard
  },
  {
    id: 207,
    name: "Seven of Pentacles",
    nameKo: "펜타클 7",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "인내, 평가, 장기적 계획, 기다림",
    reversedMeaning: "조급함, 단기적 사고, 포기",
    uprightInterpretation: "지금까지의 노력을 평가하고 미래의 계획을 세우는 시기입니다. 인내심을 가지고 장기적인 관점에서 접근하세요. 결실을 맺기까지 조금 더 기다림이 필요합니다.",
    reversedInterpretation: "조급해하거나 단기적인 결과만을 추구하는 상태입니다.",
    keywords: ["인내", "평가", "장기적계획", "기다림"],
    imageUrl: sevenOfPentaclesCard
  },
  {
    id: 208,
    name: "Eight of Pentacles",
    nameKo: "펜타클 8",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "숙련, 전문성, 집중, 완벽주의",
    reversedMeaning: "완벽주의 과도, 실력 부족, 집중 부족",
    uprightInterpretation: "기술과 전문성을 기르기 위해 집중하고 노력하는 시기입니다. 완벽을 추구하며 세밀한 작업에 몰두하세요. 꾸준한 연습과 노력이 마스터의 경지로 이끌어줄 것입니다.",
    reversedInterpretation: "과도한 완벽주의나 실력 부족으로 인해 어려움을 겪고 있는 상태입니다.",
    keywords: ["숙련", "전문성", "집중", "완벽주의"],
    imageUrl: eightOfPentaclesCard
  },
  {
    id: 209,
    name: "Nine of Pentacles",
    nameKo: "펜타클 9",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "자립, 풍요, 성취, 독립성",
    reversedMeaning: "의존성, 재정 불안, 고립",
    uprightInterpretation: "독립적이고 자립적인 삶을 통해 물질적 풍요와 안정을 이루었습니다. 자신의 노력으로 얻은 성취를 충분히 즐기고 자부심을 가지세요. 혼자서도 충분히 행복한 상태입니다.",
    reversedInterpretation: "독립성이 부족하거나 재정적 불안정을 겪고 있는 상태입니다.",
    keywords: ["자립", "풍요", "성취", "독립성"],
    imageUrl: nineOfPentaclesCard
  },
  {
    id: 210,
    name: "Ten of Pentacles",
    nameKo: "펜타클 10",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "풍요, 가족 유산, 안정, 전통",
    reversedMeaning: "재정 손실, 가족 갈등, 불안정",
    uprightInterpretation: "가족과 함께 물질적 풍요와 안정을 누리는 시기입니다. 전통과 유산을 소중히 여기며 다음 세대에게 물려줄 수 있는 기반을 구축하세요. 완전한 안정과 성취를 의미합니다.",
    reversedInterpretation: "가족 간의 재정 문제나 갈등으로 인해 불안정한 상태입니다.",
    keywords: ["풍요", "가족유산", "안정", "전통"],
    imageUrl: tenOfPentaclesCard
  },
  {
    id: 211,
    name: "Page of Pentacles",
    nameKo: "펜타클 시종",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "학습, 새로운 기회, 실용성, 성실함",
    reversedMeaning: "게으름, 기회 놓침, 비현실적",
    uprightInterpretation: "새로운 기술이나 지식을 배우고 실용적인 경험을 쌓는 시기입니다. 성실하고 꾸준한 노력으로 실질적인 결과를 얻을 수 있습니다. 기초를 탄탄히 다지는 것이 중요합니다.",
    reversedInterpretation: "학습에 대한 의욕이 부족하거나 비현실적인 기대를 하고 있는 상태입니다.",
    keywords: ["학습", "새로운기회", "실용성", "성실함"],
    imageUrl: pageOfPentaclesCard
  },
  {
    id: 212,
    name: "Knight of Pentacles",
    nameKo: "펜타클 기사",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "꾸준함, 신뢰성, 책임감, 인내",
    reversedMeaning: "게으름, 완고함, 진전 없음",
    uprightInterpretation: "꾸준하고 신뢰할 수 있는 접근 방식으로 목표를 달성해 나가는 시기입니다. 빠르지는 않지만 확실한 진전을 보이며, 책임감 있는 태도로 임무를 완수하세요.",
    reversedInterpretation: "너무 완고하거나 진전이 없어 답답한 상태입니다.",
    keywords: ["꾸준함", "신뢰성", "책임감", "인내"],
    imageUrl: knightOfPentaclesCard
  },
  {
    id: 213,
    name: "Queen of Pentacles",
    nameKo: "펜타클 여왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "풍요, 실용성, 보살핌, 안정",
    reversedMeaning: "물질주의, 질투, 불안정",
    uprightInterpretation: "실용적이고 현실적인 접근으로 풍요로운 삶을 만들어가고 있습니다. 다른 사람들을 보살피고 안정된 환경을 제공하는 능력이 뛰어납니다. 물질과 정신의 균형을 잘 유지하세요.",
    reversedInterpretation: "물질에 치우치거나 질투심으로 인해 불안정한 상태입니다.",
    keywords: ["풍요", "실용성", "보살핌", "안정"],
    imageUrl: queenOfPentaclesCard
  },
  {
    id: 214,
    name: "King of Pentacles",
    nameKo: "펜타클 왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "성공, 리더십, 풍요, 안정",
    reversedMeaning: "탐욕, 독단, 물질주의",
    uprightInterpretation: "물질적 성공과 안정을 이루고 다른 사람들을 이끄는 리더십을 발휘하고 있습니다. 풍요로운 삶을 누리면서도 겸손함을 잃지 않고 다른 사람들을 도우세요.",
    reversedInterpretation: "탐욕이나 독단적인 태도로 인해 문제가 발생하고 있는 상태입니다.",
    keywords: ["성공", "리더십", "풍요", "안정"],
    imageUrl: kingOfPentaclesCard
  },

  // Minor Arcana - Swords Suit
  {
    id: 301,
    name: "Ace of Swords",
    nameKo: "소드 에이스",
    type: "minor",
    suit: "swords",
    uprightMeaning: "새로운 아이디어, 정신적 명확성, 진실, 승리",
    reversedMeaning: "혼란, 정신적 차단, 거짓",
    uprightInterpretation: "새로운 아이디어와 통찰이 명확하게 떠오르는 시기입니다. 정신적으로 매우 선명하고 진실을 꿰뚫어 보는 능력이 향상됩니다. 새로운 시작에 대한 확신을 가지세요.",
    reversedInterpretation: "사고가 혼란스럽거나 진실을 보지 못하고 있는 상태입니다.",
    keywords: ["새로운아이디어", "정신적명확성", "진실", "승리"],
    imageUrl: aceOfSwordsCard
  },
  {
    id: 302,
    name: "Two of Swords",
    nameKo: "소드 2",
    type: "minor",
    suit: "swords",
    uprightMeaning: "결정 곤란, 균형, 딜레마, 평화",
    reversedMeaning: "결정, 명확성, 갈등 해결",
    uprightInterpretation: "어려운 선택 앞에서 균형을 잡으려고 노력하고 있습니다. 감정을 배제하고 객관적으로 상황을 판단하세요. 때로는 결정을 미루는 것도 지혜로운 선택일 수 있습니다.",
    reversedInterpretation: "망설임에서 벗어나 명확한 결정을 내릴 수 있는 상태입니다.",
    keywords: ["결정곤란", "균형", "딜레마", "평화"],
    imageUrl: twoOfSwordsCard
  },
  {
    id: 303,
    name: "Three of Swords",
    nameKo: "소드 3",
    type: "minor",
    suit: "swords",
    uprightMeaning: "상처, 슬픔, 이별, 배신",
    reversedMeaning: "치유, 용서, 회복, 화해",
    uprightInterpretation: "마음의 상처와 슬픔을 경험하고 있습니다. 이별이나 배신으로 인한 아픔이 있지만, 이는 성장을 위한 과정임을 받아들이세요. 시간이 모든 상처를 치유해줄 것입니다.",
    reversedInterpretation: "상처에서 치유되고 용서를 통해 회복하고 있는 상태입니다.",
    keywords: ["상처", "슬픔", "이별", "치유"],
    imageUrl: threeOfSwordsCard
  },
  {
    id: 304,
    name: "Four of Swords",
    nameKo: "소드 4",
    type: "minor",
    suit: "swords",
    uprightMeaning: "휴식, 명상, 평화, 재충전",
    reversedMeaning: "불안, 스트레스, 활동 재개",
    uprightInterpretation: "정신적 휴식과 명상이 필요한 시기입니다. 바쁜 일상에서 벗어나 조용한 시간을 가지며 내면을 돌아보세요. 충분한 휴식이 새로운 에너지를 가져다줄 것입니다.",
    reversedInterpretation: "휴식에서 벗어나 활동을 재개하거나 불안한 상태입니다.",
    keywords: ["휴식", "명상", "평화", "재충전"],
    imageUrl: fourOfSwordsCard
  },
  {
    id: 305,
    name: "Five of Swords",
    nameKo: "소드 5",
    type: "minor",
    suit: "swords",
    uprightMeaning: "갈등, 패배, 이기심, 승리의 대가",
    reversedMeaning: "화해, 용서, 갈등 해결",
    uprightInterpretation: "갈등과 경쟁에서 이겼지만 진정한 승리는 아닙니다. 다른 사람을 이기는 것보다 자신을 이기는 것이 더 중요합니다. 이기심보다는 협력의 가치를 생각해보세요.",
    reversedInterpretation: "갈등이 해결되고 화해하려는 움직임이 있는 상태입니다.",
    keywords: ["갈등", "패배", "이기심", "화해"],
    imageUrl: fiveOfSwordsCard
  },
  {
    id: 306,
    name: "Six of Swords",
    nameKo: "소드 6",
    type: "minor",
    suit: "swords",
    uprightMeaning: "이동, 전환, 평정, 안정 찾기",
    reversedMeaning: "정체, 변화 거부, 과거 집착",
    uprightInterpretation: "어려운 시기에서 벗어나 더 나은 곳으로 이동하는 시기입니다. 과거의 문제들을 뒤로하고 새로운 환경에서 평정을 찾으세요. 변화가 가져다주는 안정을 받아들이세요.",
    reversedInterpretation: "변화를 거부하거나 과거에 집착하여 정체되어 있는 상태입니다.",
    keywords: ["이동", "전환", "평정", "안정찾기"],
    imageUrl: sixOfSwordsCard
  },
  {
    id: 307,
    name: "Seven of Swords",
    nameKo: "소드 7",
    type: "minor",
    suit: "swords",
    uprightMeaning: "속임수, 전략, 홀로 행동, 회피",
    reversedMeaning: "진실, 협력, 정직",
    uprightInterpretation: "혼자만의 힘으로 문제를 해결하려고 하거나 전략적인 접근이 필요한 시기입니다. 때로는 직접적인 대결보다는 우회적인 방법이 효과적일 수 있습니다.",
    reversedInterpretation: "숨겨진 것들이 드러나고 정직한 접근이 필요한 상태입니다.",
    keywords: ["속임수", "전략", "홀로행동", "회피"],
    imageUrl: sevenOfSwordsCard
  },
  {
    id: 308,
    name: "Eight of Swords",
    nameKo: "소드 8",
    type: "minor",
    suit: "swords",
    uprightMeaning: "제약, 두려움, 갇힘, 무력감",
    reversedMeaning: "해방, 자유, 제약 극복",
    uprightInterpretation: "스스로 만든 제약이나 두려움에 갇혀 있는 상태입니다. 실제로는 탈출할 수 있는 방법이 있지만 보지 못하고 있습니다. 용기를 내어 첫 걸음을 내딛으세요.",
    reversedInterpretation: "제약에서 벗어나 자유를 찾아가고 있는 상태입니다.",
    keywords: ["제약", "두려움", "갇힘", "해방"],
    imageUrl: eightOfSwordsCard
  },
  {
    id: 309,
    name: "Nine of Swords",
    nameKo: "소드 9",
    type: "minor",
    suit: "swords",
    uprightMeaning: "불안, 걱정, 악몽, 절망",
    reversedMeaning: "희망, 회복, 불안 극복",
    uprightInterpretation: "깊은 불안과 걱정에 사로잡혀 있는 상태입니다. 대부분의 두려움은 현실보다 과장되어 있습니다. 도움을 요청하고 부정적인 생각의 악순환에서 벗어나세요.",
    reversedInterpretation: "불안이 줄어들고 희망이 되돌아오는 시기입니다.",
    keywords: ["불안", "걱정", "두려움", "극복"],
    imageUrl: nineOfSwordsCard
  },
  {
    id: 310,
    name: "Ten of Swords",
    nameKo: "소드 10",
    type: "minor",
    suit: "swords",
    uprightMeaning: "끝, 배신, 고통, 새로운 시작",
    reversedMeaning: "회복, 재생, 최악의 상황 종료",
    uprightInterpretation: "어려운 시기가 끝나고 새로운 시작을 위한 준비가 되었습니다. 과거의 고통을 받아들이고 앞으로 나아갈 때입니다. 최악의 상황은 지나갔습니다.",
    reversedInterpretation: "고통의 시기가 끝나고 회복의 길이 열리고 있습니다.",
    keywords: ["끝", "새로운시작", "극복", "회복"],
    imageUrl: tenOfSwordsCard
  },
  {
    id: 311,
    name: "Page of Swords",
    nameKo: "소드 시종",
    type: "minor",
    suit: "swords",
    uprightMeaning: "호기심, 정보 수집, 새로운 아이디어, 학습",
    reversedMeaning: "허풍, 정보 부족, 경솔함",
    uprightInterpretation: "새로운 지식과 정보를 탐구하는 시기입니다. 호기심을 가지고 배우려는 자세가 좋은 결과를 가져다줄 것입니다. 창의적인 아이디어를 실행해보세요.",
    reversedInterpretation: "정보를 충분히 검토하지 않고 성급한 결정을 내릴 수 있습니다.",
    keywords: ["호기심", "학습", "새로운아이디어", "탐구"],
    imageUrl: pageOfSwordsCard
  },
  {
    id: 312,
    name: "Knight of Swords",
    nameKo: "소드 기사",
    type: "minor",
    suit: "swords",
    uprightMeaning: "행동력, 충동성, 직진, 용기",
    reversedMeaning: "무모함, 성급함, 폭력성",
    uprightInterpretation: "강한 행동력과 추진력을 발휘하는 시기입니다. 목표를 향해 직진하되, 너무 성급하지 않도록 주의하세요. 용기 있는 행동이 좋은 결과를 가져다줄 것입니다.",
    reversedInterpretation: "너무 성급하거나 무모한 행동을 피해야 합니다.",
    keywords: ["행동력", "추진력", "용기", "직진"],
    imageUrl: knightOfSwordsCard
  },
  {
    id: 313,
    name: "Queen of Swords",
    nameKo: "소드 여왕",
    type: "minor",
    suit: "swords",
    uprightMeaning: "지혜, 독립성, 직관, 명확한 의사소통",
    reversedMeaning: "냉정함, 비판적, 감정 억제",
    uprightInterpretation: "명확한 사고와 지혜로운 판단력을 발휘하는 시기입니다. 독립적으로 문제를 해결하고 정직하게 의사소통하세요. 감정보다는 이성적인 판단이 필요합니다.",
    reversedInterpretation: "너무 냉정하거나 비판적인 태도를 피해야 합니다.",
    keywords: ["지혜", "독립성", "명확함", "의사소통"],
    imageUrl: queenOfSwordsCard
  },
  {
    id: 314,
    name: "King of Swords",
    nameKo: "소드 왕",
    type: "minor",
    suit: "swords",
    uprightMeaning: "권위, 지적 능력, 공정함, 리더십",
    reversedMeaning: "독단적, 냉혹함, 권력 남용",
    uprightInterpretation: "강한 리더십과 공정한 판단력을 발휘하는 시기입니다. 지적 능력을 활용하여 문제를 해결하고 다른 사람들을 이끌어가세요. 공정하고 합리적인 결정을 내리세요.",
    reversedInterpretation: "권위를 남용하거나 너무 냉혹한 태도를 피해야 합니다.",
    keywords: ["권위", "리더십", "공정함", "지적능력"],
    imageUrl: kingOfSwordsCard
  },

  // Minor Arcana - Wands Suit
  {
    id: 401,
    name: "Ace of Wands",
    nameKo: "완드 에이스",
    type: "minor",
    suit: "wands",
    uprightMeaning: "새로운 시작, 창의력, 영감, 열정",
    reversedMeaning: "창의력 부족, 지연, 좌절",
    uprightInterpretation: "새로운 프로젝트나 아이디어를 시작하기에 완벽한 시기입니다. 창의적인 영감과 열정이 넘치며, 모든 것이 가능한 느낌입니다. 용기를 내어 첫 걸음을 내딛으세요.",
    reversedInterpretation: "창의적인 아이디어가 막히거나 시작을 망설이는 상태입니다.",
    keywords: ["새로운시작", "창의력", "영감", "열정"],
    imageUrl: aceOfWandsCard
  },
  {
    id: 402,
    name: "Two of Wands",
    nameKo: "완드 2",
    type: "minor",
    suit: "wands",
    uprightMeaning: "계획, 개인적 힘, 미래 계획",
    reversedMeaning: "계획 부족, 두려움, 경솔함",
    uprightInterpretation: "미래를 위한 계획을 세우고 개인적인 힘을 발휘하는 시기입니다. 장기적인 관점에서 목표를 설정하고 단계별로 접근하세요. 당신의 비전과 계획이 실현될 것입니다.",
    reversedInterpretation: "계획이 막연하거나 미래에 대한 두려움이 있는 상태입니다.",
    keywords: ["계획", "개인적힘", "미래", "비전"],
    imageUrl: twoOfWandsCard
  },
  {
    id: 403,
    name: "Three of Wands",
    nameKo: "완드 3",
    type: "minor",
    suit: "wands",
    uprightMeaning: "확장, 미래 계획, 리더십, 기회",
    reversedMeaning: "지연, 좌절, 계획 차질",
    uprightInterpretation: "사업이나 프로젝트가 확장되고 새로운 기회가 펼쳐지는 시기입니다. 미래에 대한 계획이 구체화되며, 리더십을 발휘하여 성공적인 결과를 얻을 수 있습니다.",
    reversedInterpretation: "계획이 예상보다 지연되거나 기회를 놓칠 수 있습니다.",
    keywords: ["확장", "미래계획", "리더십", "기회"],
    imageUrl: threeOfWandsCard
  },
  {
    id: 404,
    name: "Four of Wands",
    nameKo: "완드 4",
    type: "minor",
    suit: "wands",
    uprightMeaning: "축하, 성취, 안정, 하모니",
    reversedMeaning: "불안정, 갈등, 미완성",
    uprightInterpretation: "중요한 목표를 달성하여 축하받을 만한 시기입니다. 안정감과 조화로운 관계를 경험하며, 주변 사람들과 함께 성공을 나누세요. 기반이 탄탄하게 잡혔습니다.",
    reversedInterpretation: "목표 달성이 지연되거나 불안정한 상태입니다.",
    keywords: ["축하", "성취", "안정", "하모니"],
    imageUrl: fourOfWandsCard
  },
  {
    id: 405,
    name: "Five of Wands",
    nameKo: "완드 5",
    type: "minor",
    suit: "wands",
    uprightMeaning: "경쟁, 갈등, 도전, 다양성",
    reversedMeaning: "갈등 해결, 협력, 타협",
    uprightInterpretation: "경쟁적인 환경에서 자신의 능력을 시험받는 시기입니다. 다양한 의견과 관점이 충돌하지만, 이를 통해 성장할 수 있습니다. 건전한 경쟁을 즐기세요.",
    reversedInterpretation: "갈등이 해결되고 협력적인 분위기로 바뀌는 시기입니다.",
    keywords: ["경쟁", "갈등", "도전", "다양성"],
    imageUrl: fiveOfWandsCard
  },
  {
    id: 406,
    name: "Six of Wands",
    nameKo: "완드 6",
    type: "minor",
    suit: "wands",
    uprightMeaning: "승리, 성공, 인정, 자신감",
    reversedMeaning: "실패, 지연, 인정 부족",
    uprightInterpretation: "노력한 결과가 인정받고 성공을 거두는 시기입니다. 자신감을 가지고 성취를 축하하세요. 다른 사람들로부터 인정과 칭찬을 받으며 리더로서의 역할을 하게 됩니다.",
    reversedInterpretation: "기대했던 인정이나 성공이 지연되고 있는 상태입니다.",
    keywords: ["승리", "성공", "인정", "자신감"],
    imageUrl: sixOfWandsCard
  },
  {
    id: 407,
    name: "Seven of Wands",
    nameKo: "완드 7",
    type: "minor",
    suit: "wands",
    uprightMeaning: "방어, 끈기, 도전, 용기",
    reversedMeaning: "포기, 압도됨, 자신감 부족",
    uprightInterpretation: "어려운 상황에서도 자신의 입장을 지키고 방어하는 시기입니다. 끈기와 용기를 가지고 도전에 맞서세요. 포기하지 않으면 결국 승리할 수 있습니다.",
    reversedInterpretation: "압박감에 눌려 포기하고 싶은 상태입니다.",
    keywords: ["방어", "끈기", "도전", "용기"],
    imageUrl: sevenOfWandsCard
  },
  {
    id: 408,
    name: "Eight of Wands",
    nameKo: "완드 8",
    type: "minor",
    suit: "wands",
    uprightMeaning: "신속함, 진전, 소통, 행동",
    reversedMeaning: "지연, 좌절, 소통 부족",
    uprightInterpretation: "모든 일이 빠르게 진행되고 발전하는 시기입니다. 신속한 소통과 행동이 좋은 결과를 가져다줄 것입니다. 기회가 빠르게 지나가므로 즉시 행동하세요.",
    reversedInterpretation: "예상보다 진전이 지연되거나 소통에 문제가 있는 상태입니다.",
    keywords: ["신속함", "진전", "소통", "행동"],
    imageUrl: eightOfWandsCard
  },
  {
    id: 409,
    name: "Nine of Wands",
    nameKo: "완드 9",
    type: "minor",
    suit: "wands",
    uprightMeaning: "인내, 끈기, 방어, 마지막 노력",
    reversedMeaning: "포기, 탈진, 방어 해제",
    uprightInterpretation: "거의 목표에 다다랐지만 마지막 노력이 필요한 시기입니다. 지금까지의 노력을 포기하지 말고 끝까지 인내하세요. 방어적인 자세를 유지하면서 마지막 힘을 발휘하세요.",
    reversedInterpretation: "지쳐서 포기하고 싶거나 방어력이 약해진 상태입니다.",
    keywords: ["인내", "끈기", "방어", "마지막노력"],
    imageUrl: nineOfWandsCard
  },
  {
    id: 410,
    name: "Ten of Wands",
    nameKo: "완드 10",
    type: "minor",
    suit: "wands",
    uprightMeaning: "부담, 책임, 과부하, 완성",
    reversedMeaning: "부담 해소, 위임, 해방",
    uprightInterpretation: "많은 책임과 부담을 지고 있지만 목표 달성이 가까워진 시기입니다. 과부하를 느끼더라도 조금만 더 견디면 완성에 이를 수 있습니다. 필요하다면 도움을 요청하세요.",
    reversedInterpretation: "부담이 줄어들고 책임을 나누거나 해방되는 상태입니다.",
    keywords: ["부담", "책임", "과부하", "완성"],
    imageUrl: tenOfWandsCard
  },
  {
    id: 411,
    name: "Page of Wands",
    nameKo: "완드 시종",
    type: "minor",
    suit: "wands",
    uprightMeaning: "열정, 모험, 새로운 도전, 창의성",
    reversedMeaning: "계획 부족, 성급함, 충동성",
    uprightInterpretation: "새로운 도전에 대한 열정과 모험심이 가득한 시기입니다. 창의적인 아이디어를 실행하고 새로운 경험을 시도해보세요. 젊은 에너지와 열정으로 앞으로 나아가세요.",
    reversedInterpretation: "성급하거나 계획 없이 충동적으로 행동하는 상태입니다.",
    keywords: ["열정", "모험", "새로운도전", "창의성"],
    imageUrl: pageOfWandsCard
  },
  {
    id: 412,
    name: "Knight of Wands",
    nameKo: "완드 기사",
    type: "minor",
    suit: "wands",
    uprightMeaning: "행동력, 모험, 충동, 열정",
    reversedMeaning: "무모함, 성급함, 방향성 상실",
    uprightInterpretation: "강한 행동력과 모험심으로 목표를 향해 달려가는 시기입니다. 열정적이고 충동적인 에너지가 넘치지만, 방향성을 잃지 않도록 주의하세요. 용기 있는 행동이 필요합니다.",
    reversedInterpretation: "너무 성급하거나 무모한 행동으로 문제가 발생할 수 있습니다.",
    keywords: ["행동력", "모험", "충동", "열정"],
    imageUrl: knightOfWandsCard
  },
  {
    id: 413,
    name: "Queen of Wands",
    nameKo: "완드 여왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "자신감, 창의성, 리더십, 열정",
    reversedMeaning: "질투, 이기심, 독단",
    uprightInterpretation: "자신감 넘치고 창의적인 리더십을 발휘하는 시기입니다. 열정적이고 적극적인 태도로 다른 사람들을 이끌어가세요. 당신의 카리스마와 창의성이 빛을 발합니다.",
    reversedInterpretation: "질투나 이기심으로 인해 리더십에 문제가 생기는 상태입니다.",
    keywords: ["자신감", "창의성", "리더십", "열정"],
    imageUrl: queenOfWandsCard
  },
  {
    id: 414,
    name: "King of Wands",
    nameKo: "완드 왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "리더십, 비전, 기업가 정신, 성공",
    reversedMeaning: "독단, 성급함, 권력 남용",
    uprightInterpretation: "강력한 리더십과 비전을 가지고 성공을 이끌어가는 시기입니다. 기업가적 정신과 추진력으로 큰 성과를 달성할 수 있습니다. 다른 사람들을 영감으로 이끌어가세요.",
    reversedInterpretation: "독단적이거나 권력을 남용하려는 경향이 있는 상태입니다.",
    keywords: ["리더십", "비전", "기업가정신", "성공"],
    imageUrl: kingOfWandsCard
  }
];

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