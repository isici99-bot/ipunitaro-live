import { TarotCard } from "@shared/schema";

// 실제 존재하는 파일들만 import
// Major Arcana Cards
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
import wheelOfFortuneCard from "@assets/wheel of fortune_1752564826842.webp";
import justiceCard from "@assets/justice_1752564398945.webp";
import hangedManCard from "@assets/hanged man_1752564398942.webp";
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
  // Major Arcana Cards - 실제 존재하는 이미지만 사용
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
    imageUrl: wheelOfFortuneCard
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
    imageUrl: hangedManCard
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

  // Pentacles Suit
  {
    id: 201,
    name: "Ace of Pentacles",
    nameKo: "펜타클 에이스",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "새로운 기회, 물질적 풍요, 실용성",
    reversedMeaning: "기회 놓침, 물질적 손실, 불안정",
    uprightInterpretation: "새로운 물질적 기회가 다가오고 있습니다. 실용적이고 현실적인 접근을 통해 안정된 기반을 구축할 수 있습니다. 인내심을 가지고 천천히 발전시켜 나가세요.",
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

  // Swords Suit
  {
    id: 301,
    name: "Ace of Swords",
    nameKo: "소드 에이스",
    type: "minor",
    suit: "swords",
    uprightMeaning: "새로운 아이디어, 명확성, 진실, 돌파구",
    reversedMeaning: "혼란, 잘못된 정보, 막힌 사고",
    uprightInterpretation: "새로운 아이디어와 명확한 사고가 문제의 돌파구를 제시합니다. 진실이 밝혀지고 정신적 명료함을 얻게 됩니다. 논리적 사고로 상황을 정리하세요.",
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

  // Wands Suit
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