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
  // Major Arcana Cards - 새로운 WebP 형식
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
    imageUrl: hierophant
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
    imageUrl: theLovers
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
    imageUrl: chariot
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
    imageUrl: strength
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    type: "major",
    uprightMeaning: "내면 탐구, 지혜, 성찰, 고독",
    reversedMeaning: "고립, 외로움, 내적 혼란",
    uprightInterpretation: "내면을 성찰하고 진정한 지혜를 찾는 시기입니다. 혼자만의 시간을 통해 자신을 더 깊이 이해하고 영적 성장을 이룰 수 있습니다. 침묵과 명상의 시간을 가져보세요.",
    reversedInterpretation: "과도한 고립이나 내적 혼란으로 길을 잃은 상태입니다.",
    keywords: ["내면탐구", "지혜", "성찰", "고독"],
    imageUrl: theHermit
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
    imageUrl: justice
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
    imageUrl: hangedMan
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
    imageUrl: death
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
    imageUrl: temperance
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
    imageUrl: devil
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    type: "major",
    uprightMeaning: "희망, 영감, 치유, 평화",
    reversedMeaning: "절망, 실망, 방향감각 상실",
    uprightInterpretation: "어둠 속에서 빛나는 희망의 별을 발견하는 시기입니다. 영적 치유와 평화가 찾아오며, 미래에 대한 긍정적인 비전을 가질 수 있습니다. 마음을 열고 우주의 지혜를 받아들이세요.",
    reversedInterpretation: "희망을 잃거나 방향을 찾지 못하는 상태입니다.",
    keywords: ["희망", "영감", "치유", "평화"],
    imageUrl: theStar
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    type: "major",
    uprightMeaning: "직관, 환상, 무의식, 신비",
    reversedMeaning: "혼란, 착각, 두려움 극복",
    uprightInterpretation: "무의식의 세계와 직관의 힘이 강해지는 시기입니다. 꿈과 상상력을 통해 새로운 통찰을 얻을 수 있지만, 환상과 현실을 구분하는 지혜가 필요합니다.",
    reversedInterpretation: "착각이나 혼란에서 벗어나 명확함을 찾는 시기입니다.",
    keywords: ["직관", "환상", "무의식", "신비"],
    imageUrl: theMoon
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
    imageUrl: sun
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
    imageUrl: judgement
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
    imageUrl: wheelOfFortune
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
    imageUrl: tower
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
    imageUrl: world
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
    id: 102,
    name: "Two of Cups",
    nameKo: "컵 2",
    type: "minor",
    suit: "cups",
    uprightMeaning: "사랑, 파트너십, 상호 연결, 조화",
    reversedMeaning: "관계 불화, 단절, 불균형",
    uprightInterpretation: "진정한 사랑이나 깊은 우정을 나누는 시기입니다. 상호 존중과 이해를 바탕으로 한 아름다운 관계가 형성됩니다. 마음을 열고 진정한 연결을 경험하세요.",
    reversedInterpretation: "관계에서 불화나 오해가 생길 수 있는 시기입니다.",
    keywords: ["사랑", "파트너십", "상호연결", "조화"],
    imageUrl: twoOfCups
  },
  {
    id: 103,
    name: "Three of Cups",
    nameKo: "컵 3",
    type: "minor",
    suit: "cups",
    uprightMeaning: "우정, 축하, 공동체, 기쁨",
    reversedMeaning: "고립, 사회적 불안, 과도한 방종",
    uprightInterpretation: "친구들과 함께 기쁨을 나누고 축하하는 시기입니다. 공동체 의식과 우정이 깊어지며, 함께하는 즐거움을 만끽할 수 있습니다. 사회적 관계를 소중히 여기세요.",
    reversedInterpretation: "사회적으로 고립되거나 과도한 방종으로 문제가 생길 수 있습니다.",
    keywords: ["우정", "축하", "공동체", "기쁨"],
    imageUrl: threeOfCups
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
    id: 106,
    name: "Six of Cups",
    nameKo: "컵 6",
    type: "minor",
    suit: "cups",
    uprightMeaning: "추억, 향수, 순수함, 과거와의 재연결",
    reversedMeaning: "과거에 얽매임, 현실 도피, 미성숙함",
    uprightInterpretation: "좋은 추억을 되돌아보고 과거의 소중한 사람들과 다시 연결되는 시기입니다. 순수했던 시절의 기쁨을 되찾을 수 있습니다.",
    reversedInterpretation: "과거에 너무 얽매여 현재를 놓치고 있는 상태입니다.",
    keywords: ["추억", "향수", "순수", "재연결"],
    imageUrl: sixOfCups
  },
  {
    id: 107,
    name: "Seven of Cups",
    nameKo: "컵 7",
    type: "minor",
    suit: "cups",
    uprightMeaning: "환상, 선택의 혼란, 꿈, 유혹",
    reversedMeaning: "현실 직시, 명확한 선택, 결단력",
    uprightInterpretation: "많은 선택지 앞에서 혼란스러워하는 시기입니다. 환상과 현실을 구분하고 진정으로 중요한 것이 무엇인지 명확히 해야 합니다.",
    reversedInterpretation: "혼란에서 벗어나 명확한 목표를 설정하는 시기입니다.",
    keywords: ["환상", "선택", "혼란", "결정"],
    imageUrl: sevenOfCups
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
    id: 110,
    name: "Ten of Cups",
    nameKo: "컵 10",
    type: "minor",
    suit: "cups",
    uprightMeaning: "가족 행복, 완전한 만족, 조화, 영적 성취",
    reversedMeaning: "가족 갈등, 불완전한 행복, 가치관 충돌",
    uprightInterpretation: "가족과 사랑하는 사람들과 함께 완전한 행복을 누리는 시기입니다. 감정적으로 충만하고 평화로운 상태를 경험할 수 있습니다.",
    reversedInterpretation: "가족이나 가까운 사람들과의 관계에서 어려움을 겪는 상태입니다.",
    keywords: ["가족행복", "완전한만족", "조화", "평화"],
    imageUrl: tenOfCups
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
  // Minor Arcana - Pentacles Suit (펜타클 슈트)
  {
    id: 201,
    name: "Ace of Pentacles",
    nameKo: "펜타클 에이스",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "새로운 기회, 물질적 시작, 번영, 안정",
    reversedMeaning: "기회 상실, 탐욕, 물질주의",
    uprightInterpretation: "새로운 물질적 기회나 안정적인 시작이 다가오고 있습니다. 실용적인 계획을 세우고 착실하게 노력하면 번영을 이룰 수 있습니다.",
    reversedInterpretation: "기회를 놓치거나 물질에 지나치게 집착하는 상태입니다.",
    keywords: ["기회", "번영", "안정", "시작"],
    imageUrl: "@assets/ace of pentacles_1752565151574.webp"
  },
  {
    id: 202,
    name: "Two of Pentacles",
    nameKo: "펜타클 2",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "균형, 다중 작업, 적응력, 우선순위",
    reversedMeaning: "불균형, 혼란, 시간 관리 부족",
    uprightInterpretation: "여러 가지 일을 동시에 처리하며 균형을 맞춰가는 시기입니다. 우선순위를 정하고 유연하게 상황에 적응하면 모든 것을 잘 해낼 수 있습니다.",
    reversedInterpretation: "너무 많은 일로 인해 균형을 잃고 혼란스러운 상태입니다.",
    keywords: ["균형", "다중작업", "적응력", "우선순위"],
    imageUrl: twoOfPentacles
  },
  {
    id: 203,
    name: "Three of Pentacles",
    nameKo: "펜타클 3",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "협력, 팀워크, 기술, 학습",
    reversedMeaning: "협력 부족, 개인주의, 기술 부족",
    uprightInterpretation: "다른 사람들과 협력하여 프로젝트를 성공시키는 시기입니다. 각자의 전문성을 인정하고 함께 일하면 훌륭한 결과를 얻을 수 있습니다.",
    reversedInterpretation: "협력이 잘 이루어지지 않거나 개인주의로 인해 문제가 생기는 상태입니다.",
    keywords: ["협력", "팀워크", "기술", "학습"],
    imageUrl: threeOfPentacles
  },
  {
    id: 204,
    name: "Four of Pentacles",
    nameKo: "펜타클 4",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "보수, 절약, 통제, 안전",
    reversedMeaning: "관대함, 투자, 변화 수용",
    uprightInterpretation: "안정을 위해 보수적으로 행동하고 있습니다. 때로는 필요하지만, 지나친 통제는 발전을 막을 수 있으니 균형을 찾으세요.",
    reversedInterpretation: "보수적인 태도를 벗어나 새로운 투자나 변화를 받아들이는 시기입니다.",
    keywords: ["보수", "절약", "통제", "안정"],
    imageUrl: "@assets/four of pentacles_1752565151577.webp"
  },
  {
    id: 205,
    name: "Five of Pentacles",
    nameKo: "펜타클 5",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "빈곤, 고난, 건강 문제, 외로움",
    reversedMeaning: "회복, 도움 받음, 희망",
    uprightInterpretation: "물질적 어려움이나 건강 문제를 겪고 있지만, 도움의 손길이 가까이 있습니다. 혼자 견디려 하지 말고 주변의 지원을 받아들이세요.",
    reversedInterpretation: "어려운 시기가 지나가고 회복의 조짐이 보이는 상태입니다.",
    keywords: ["고난", "빈곤", "회복", "도움"],
    imageUrl: "@assets/five of pentacles_1752565151577.webp"
  },
  {
    id: 206,
    name: "Six of Pentacles",
    nameKo: "펜타클 6",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "나눔, 관대함, 상호부조, 균형",
    reversedMeaning: "불공평, 빚, 이기심",
    uprightInterpretation: "베풀고 받는 균형이 잘 이루어지는 시기입니다. 관대한 마음으로 나누면서도 자신이 받을 것도 적절히 받는 지혜를 발휘하세요.",
    reversedInterpretation: "주고받는 관계가 불균형하거나 이기적인 행동을 하고 있는 상태입니다.",
    keywords: ["나눔", "관대함", "균형", "상호부조"],
    imageUrl: "@assets/six of pentacles_1752565151579.webp"
  },
  {
    id: 207,
    name: "Seven of Pentacles",
    nameKo: "펜타클 7",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "평가, 인내, 장기 투자, 성과 검토",
    reversedMeaning: "조급함, 단기 이익, 포기",
    uprightInterpretation: "지금까지의 노력을 평가하고 앞으로의 방향을 결정할 시기입니다. 인내심을 갖고 장기적인 관점에서 판단하세요.",
    reversedInterpretation: "성급하게 결과를 원하거나 중도에 포기하려는 유혹에 빠진 상태입니다.",
    keywords: ["평가", "인내", "투자", "검토"],
    imageUrl: "@assets/seven of pentacles_1752565151579.webp"
  },
  {
    id: 208,
    name: "Eight of Pentacles",
    nameKo: "펜타클 8",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "숙련, 전문성, 근면, 기술 향상",
    reversedMeaning: "완벽주의, 단조로움, 기술 부족",
    uprightInterpretation: "열심히 기술을 연마하고 전문성을 기르는 시기입니다. 꾸준한 노력과 연습을 통해 마스터의 경지에 이를 수 있습니다.",
    reversedInterpretation: "과도한 완벽주의에 빠지거나 기술 부족으로 어려움을 겪는 상태입니다.",
    keywords: ["숙련", "전문성", "근면", "향상"],
    imageUrl: "@assets/eight of pentacles_1752565151576.webp"
  },
  {
    id: 209,
    name: "Nine of Pentacles",
    nameKo: "펜타클 9",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "독립, 자급자족, 성취, 풍요",
    reversedMeaning: "의존, 불안정, 과시",
    uprightInterpretation: "독립적으로 성취를 이루고 물질적 풍요를 누리는 시기입니다. 자신의 노력으로 얻은 결과를 자랑스러워해도 좋습니다.",
    reversedInterpretation: "타인에게 의존하거나 허영심으로 과시하려는 상태입니다.",
    keywords: ["독립", "성취", "풍요", "자급자족"],
    imageUrl: "@assets/nine of pentacles_1752565151578.webp"
  },
  {
    id: 210,
    name: "Ten of Pentacles",
    nameKo: "펜타클 10",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "가족, 유산, 장기적 성공, 안정",
    reversedMeaning: "가족 갈등, 유산 분쟁, 불안정",
    uprightInterpretation: "가족과의 화목과 장기적인 안정을 이루는 최고의 성취 상태입니다. 여러 세대에 걸친 번영과 유산을 남길 수 있습니다.",
    reversedInterpretation: "가족 간의 갈등이나 유산 문제로 어려움을 겪는 상태입니다.",
    keywords: ["가족", "유산", "성공", "안정"],
    imageUrl: "@assets/ten of pentacles_1752565151579.webp"
  },
  {
    id: 211,
    name: "Page of Pentacles",
    nameKo: "펜타클 페이지",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "새로운 학습, 실용성, 계획, 성실함",
    reversedMeaning: "게으름, 비현실성, 계획 부족",
    uprightInterpretation: "새로운 기술이나 지식을 배우며 실용적인 계획을 세우는 시기입니다. 성실하고 근면한 태도로 임하면 좋은 결과를 얻을 것입니다.",
    reversedInterpretation: "게으르거나 비현실적인 계획으로 인해 진전이 없는 상태입니다.",
    keywords: ["학습", "실용성", "계획", "성실"],
    imageUrl: "@assets/page of pentacles_1752565151578.webp"
  },
  {
    id: 212,
    name: "Knight of Pentacles",
    nameKo: "펜타클 기사",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "근면, 신뢰성, 꾸준함, 책임감",
    reversedMeaning: "게으름, 고집, 답답함",
    uprightInterpretation: "꾸준하고 신뢰할 수 있는 방식으로 목표를 향해 나아가고 있습니다. 빠르지는 않지만 확실한 진전을 이루고 있습니다.",
    reversedInterpretation: "게으르거나 지나치게 고집스러워서 변화를 받아들이지 못하는 상태입니다.",
    keywords: ["근면", "신뢰", "꾸준함", "책임"],
    imageUrl: "@assets/knight of pentacles_1752565151578.webp"
  },
  {
    id: 213,
    name: "Queen of Pentacles",
    nameKo: "펜타클 여왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "풍요, 실용성, 보살핌, 안정감",
    reversedMeaning: "물질주의, 질투, 불안정",
    uprightInterpretation: "실용적이면서도 따뜻한 마음으로 타인을 돌보는 능력이 뛰어난 시기입니다. 물질적 풍요와 정서적 안정을 동시에 제공할 수 있습니다.",
    reversedInterpretation: "물질에 지나치게 집착하거나 질투심으로 불안해하는 상태입니다.",
    keywords: ["풍요", "실용성", "보살핌", "안정"],
    imageUrl: "@assets/queen of pentacle_1752565151579.webp"
  },
  {
    id: 214,
    name: "King of Pentacles",
    nameKo: "펜타클 왕",
    type: "minor",
    suit: "pentacles",
    uprightMeaning: "성공, 풍요, 리더십, 관대함",
    reversedMeaning: "탐욕, 부패, 권력 남용",
    uprightInterpretation: "물질적 성공과 더불어 지혜로운 리더십을 발휘하는 최고의 상태입니다. 성공을 다른 사람들과 나누는 관대함을 보여줍니다.",
    reversedInterpretation: "탐욕이나 권력 남용으로 인해 다른 사람들에게 해를 끼치는 상태입니다.",
    keywords: ["성공", "풍요", "리더십", "관대함"],
    imageUrl: "@assets/king of pentacles_1752565151578.webp"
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
    imageUrl: ipuni
  },

  // Minor Arcana - Swords Suit (소드 슈트)
  {
    id: 301,
    name: "Ace of Swords",
    nameKo: "소드 에이스",
    type: "minor",
    suit: "swords",
    uprightMeaning: "새로운 아이디어, 정신적 명료함, 진실, 돌파구",
    reversedMeaning: "혼란, 잘못된 정보, 정신적 혼돈",
    uprightInterpretation: "새로운 아이디어나 통찰력이 당신에게 다가오고 있습니다. 정신적으로 매우 명료한 상태이며, 진실이 드러나는 시기입니다. 중요한 결정을 내릴 때입니다.",
    reversedInterpretation: "혼란스러운 상태에서 명확한 판단이 어려울 수 있습니다.",
    keywords: ["새로운 아이디어", "명료함", "진실", "돌파구"],
    imageUrl: aceOfSwords
  },
  {
    id: 302,
    name: "Two of Swords",
    nameKo: "소드 2",
    type: "minor",
    suit: "swords",
    uprightMeaning: "딜레마, 우유부단, 균형, 어려운 선택",
    reversedMeaning: "결정, 명확함, 혼란 해결",
    uprightInterpretation: "어려운 선택의 기로에서 결정을 내리지 못하고 있는 상태입니다. 감정과 이성 사이에서 균형을 찾고, 충분한 정보를 수집한 후 결정하세요.",
    reversedInterpretation: "딜레마가 해결되고 명확한 결정을 내릴 수 있는 시기입니다.",
    keywords: ["딜레마", "선택", "균형", "우유부단"],
    imageUrl: twoOfSwords
  },
  {
    id: 303,
    name: "Three of Swords",
    nameKo: "소드 3",
    type: "minor",
    suit: "swords",
    uprightMeaning: "상심, 이별, 배신, 슬픔",
    reversedMeaning: "치유, 용서, 회복, 화해",
    uprightInterpretation: "감정적 상처나 이별의 아픔을 겪고 있는 시기입니다. 슬픔을 억누르지 말고 충분히 느끼고 표현한 후, 치유의 시간을 가지세요.",
    reversedInterpretation: "상처가 치유되고 용서와 화해의 길이 열리는 시기입니다.",
    keywords: ["상심", "이별", "슬픔", "치유"],
    imageUrl: threeOfSwords
  },
  {
    id: 304,
    name: "Four of Swords",
    nameKo: "소드 4",
    type: "minor",
    suit: "swords",
    uprightMeaning: "휴식, 명상, 회복, 평화",
    reversedMeaning: "불안, 스트레스, 회복 부족",
    uprightInterpretation: "몸과 마음의 휴식이 필요한 시기입니다. 명상이나 조용한 시간을 통해 내면의 평화를 되찾으세요. 충분한 휴식 후에 다시 시작하는 것이 좋습니다.",
    reversedInterpretation: "충분한 휴식을 취하지 못해 스트레스가 쌓이고 있습니다.",
    keywords: ["휴식", "명상", "회복", "평화"],
    imageUrl: fourOfSwords
  },
  {
    id: 305,
    name: "Five of Swords",
    nameKo: "소드 5",
    type: "minor",
    suit: "swords",
    uprightMeaning: "갈등, 패배, 불공정한 승리, 자기 이익",
    reversedMeaning: "화해, 용서, 갈등 해결",
    uprightInterpretation: "갈등 상황에서 승리했지만 그 대가가 클 수 있습니다. 다른 사람과의 관계에서 발생한 문제를 해결하는 것이 중요합니다. 진정한 승리가 무엇인지 생각해보세요.",
    reversedInterpretation: "갈등이 해결되고 화해의 기회가 다가오고 있습니다.",
    keywords: ["갈등", "승리", "관계", "해결"],
    imageUrl: fiveOfSwords
  },
  {
    id: 306,
    name: "Six of Swords",
    nameKo: "소드 6",
    type: "minor",
    suit: "swords",
    uprightMeaning: "이전, 여행, 변화, 희망",
    reversedMeaning: "정체, 변화 거부, 과거에 얽매임",
    uprightInterpretation: "어려운 상황에서 벗어나 새로운 곳으로 향하는 시기입니다. 과거의 아픔을 뒤로 하고 희망적인 미래를 향해 나아가세요. 변화가 당신에게 도움이 될 것입니다.",
    reversedInterpretation: "변화를 거부하거나 과거에 얽매여 있는 상태입니다.",
    keywords: ["이전", "변화", "희망", "새로운 시작"],
    imageUrl: sixOfSwords
  },
  {
    id: 307,
    name: "Seven of Swords",
    nameKo: "소드 7",
    type: "minor",
    suit: "swords",
    uprightMeaning: "기만, 전략, 혼자만의 계획, 도둑질",
    reversedMeaning: "진실, 정직, 협력",
    uprightInterpretation: "신중한 계획과 전략이 필요한 시기입니다. 혼자만의 노력으로 문제를 해결하려 하지만, 때로는 도움을 요청하는 것이 현명할 수 있습니다. 정직한 방법을 선택하세요.",
    reversedInterpretation: "진실이 드러나고 정직한 접근이 필요한 시기입니다.",
    keywords: ["전략", "계획", "독립", "신중함"],
    imageUrl: sevenOfSwords
  },
  {
    id: 308,
    name: "Eight of Swords",
    nameKo: "소드 8",
    type: "minor",
    suit: "swords",
    uprightMeaning: "제약, 감금, 무력감, 자기 제한",
    reversedMeaning: "자유, 해방, 자기 억압에서 벗어남",
    uprightInterpretation: "현재 제약과 한계를 느끼고 있지만, 대부분은 스스로 만든 것입니다. 새로운 관점으로 상황을 바라보면 해결책을 찾을 수 있습니다. 자신의 힘을 믿으세요.",
    reversedInterpretation: "제약에서 벗어나 자유를 되찾는 시기입니다.",
    keywords: ["제약", "한계", "자유", "새로운 관점"],
    imageUrl: eightOfSwords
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
    imageUrl: nineOfSwords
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
    keywords: ["끝", "새로운 시작", "극복", "회복"],
    imageUrl: tenOfSwords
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
    keywords: ["호기심", "학습", "새로운 아이디어", "탐구"],
    imageUrl: pageOfSwords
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
    imageUrl: knightOfSwords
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
    imageUrl: queenOfSwords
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
    keywords: ["권위", "리더십", "공정함", "지적 능력"],
    imageUrl: kingOfSwords
  },

  // Minor Arcana - Wands Suit (완드 슈트)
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
    keywords: ["새로운 시작", "창의력", "영감", "열정"],
    imageUrl: aceOfWands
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
    keywords: ["계획", "개인적 힘", "미래", "비전"],
    imageUrl: twoOfWands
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
    keywords: ["확장", "미래 계획", "리더십", "기회"],
    imageUrl: threeOfWands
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
    imageUrl: fourOfWands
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
    imageUrl: fiveOfWands
  },
  {
    id: 406,
    name: "Six of Wands",
    nameKo: "완드 6",
    type: "minor",
    suit: "wands",
    uprightMeaning: "승리, 성공, 인정, 자신감",
    reversedMeaning: "실패, 좌절, 자만심",
    uprightInterpretation: "노력의 결실을 맺어 승리와 성공을 경험하는 시기입니다. 다른 사람들로부터 인정받고 칭찬받으며, 자신감이 넘칩니다. 성취를 자랑스럽게 여기세요.",
    reversedInterpretation: "성공이 좌절되거나 자만심으로 인한 문제가 발생할 수 있습니다.",
    keywords: ["승리", "성공", "인정", "자신감"],
    imageUrl: sixOfWands
  },
  {
    id: 407,
    name: "Seven of Wands",
    nameKo: "완드 7",
    type: "minor",
    suit: "wands",
    uprightMeaning: "도전, 방어, 용기, 끈기",
    reversedMeaning: "포기, 압도됨, 자신감 부족",
    uprightInterpretation: "어려운 상황에서도 굴복하지 않고 자신의 입장을 지키는 시기입니다. 주변의 도전과 압력에 맞서 용기 있게 대응하세요. 끈기로 극복할 수 있습니다.",
    reversedInterpretation: "압박감에 굴복하거나 자신감을 잃을 수 있습니다.",
    keywords: ["도전", "방어", "용기", "끈기"],
    imageUrl: sevenOfWands
  },
  {
    id: 408,
    name: "Eight of Wands",
    nameKo: "완드 8",
    type: "minor",
    suit: "wands",
    uprightMeaning: "속도, 진전, 소식, 여행",
    reversedMeaning: "지연, 좌절, 내부 갈등",
    uprightInterpretation: "일이 빠르게 진행되고 좋은 소식이 들려오는 시기입니다. 계획했던 것들이 예상보다 빨리 실현되며, 여행이나 이동도 순조롭게 이뤄집니다. 변화의 속도에 맞춰 행동하세요.",
    reversedInterpretation: "진행이 지연되거나 내부적인 갈등으로 막힘을 경험할 수 있습니다.",
    keywords: ["속도", "진전", "소식", "여행"],
    imageUrl: eightOfWands
  },
  {
    id: 409,
    name: "Nine of Wands",
    nameKo: "완드 9",
    type: "minor",
    suit: "wands",
    uprightMeaning: "인내, 끈기, 방어, 마지막 노력",
    reversedMeaning: "지침, 포기, 방어력 약화",
    uprightInterpretation: "많은 시련을 겪었지만 마지막까지 포기하지 않는 강한 정신력을 보여주는 시기입니다. 목표 달성이 가까워졌으니 조금 더 인내하며 끝까지 버텨내세요.",
    reversedInterpretation: "지쳐서 포기하고 싶은 마음이 들거나 방어력이 약해진 상태입니다.",
    keywords: ["인내", "끈기", "방어", "마지막 노력"],
    imageUrl: nineOfWands
  },
  {
    id: 410,
    name: "Ten of Wands",
    nameKo: "완드 10",
    type: "minor",
    suit: "wands",
    uprightMeaning: "부담, 책임, 과로, 완성",
    reversedMeaning: "부담 덜기, 위임, 해방",
    uprightInterpretation: "많은 책임과 부담을 지고 있지만 목표 완성이 가까워진 시기입니다. 과로로 힘들지만 곧 결실을 맺을 수 있습니다. 조금 더 힘내어 마무리하세요.",
    reversedInterpretation: "과도한 부담에서 벗어나 책임을 나누거나 위임할 시기입니다.",
    keywords: ["부담", "책임", "과로", "완성"],
    imageUrl: tenOfWands
  },
  {
    id: 411,
    name: "Page of Wands",
    nameKo: "완드 시종",
    type: "minor",
    suit: "wands",
    uprightMeaning: "열정, 탐험, 자유, 새로운 모험",
    reversedMeaning: "조급함, 무모함, 계획 부족",
    uprightInterpretation: "새로운 경험과 모험을 추구하는 열정적인 시기입니다. 자유롭고 창의적인 사고로 새로운 길을 탐험해보세요. 젊은 에너지로 도전하는 것이 좋습니다.",
    reversedInterpretation: "너무 조급하거나 계획 없이 행동하려는 경향이 있습니다.",
    keywords: ["열정", "탐험", "자유", "새로운 모험"],
    imageUrl: pageOfWands
  },
  {
    id: 412,
    name: "Knight of Wands",
    nameKo: "완드 기사",
    type: "minor",
    suit: "wands",
    uprightMeaning: "모험, 충동, 자유, 변화",
    reversedMeaning: "무모함, 무책임, 조급함",
    uprightInterpretation: "자유로운 영혼으로 모험을 추구하는 시기입니다. 변화를 두려워하지 않고 새로운 경험을 적극적으로 추구하세요. 충동적이지만 열정적인 행동이 좋은 결과를 가져다줄 것입니다.",
    reversedInterpretation: "무모하거나 무책임한 행동으로 문제가 발생할 수 있습니다.",
    keywords: ["모험", "충동", "자유", "변화"],
    imageUrl: knightOfWands
  },
  {
    id: 413,
    name: "Queen of Wands",
    nameKo: "완드 여왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "자신감, 따뜻함, 리더십, 창의성",
    reversedMeaning: "질투, 이기심, 무관심",
    uprightInterpretation: "따뜻하고 자신감 넘치는 리더십을 발휘하는 시기입니다. 창의적인 아이디어로 다른 사람들을 이끌고 영감을 주세요. 긍정적인 에너지로 주변을 밝게 만들어보세요.",
    reversedInterpretation: "질투나 이기심으로 인해 관계에서 문제가 생길 수 있습니다.",
    keywords: ["자신감", "따뜻함", "리더십", "창의성"],
    imageUrl: queenOfWands
  },
  {
    id: 414,
    name: "King of Wands",
    nameKo: "완드 왕",
    type: "minor",
    suit: "wands",
    uprightMeaning: "리더십, 비전, 기업가 정신, 성취",
    reversedMeaning: "독단적, 성급함, 권력 남용",
    uprightInterpretation: "강력한 리더십과 명확한 비전으로 큰 성취를 이루는 시기입니다. 기업가적 정신으로 새로운 사업이나 프로젝트를 성공적으로 이끌어가세요. 카리스마와 추진력이 빛납니다.",
    reversedInterpretation: "독단적이거나 성급한 결정으로 문제가 발생할 수 있습니다.",
    keywords: ["리더십", "비전", "기업가 정신", "성취"],
    imageUrl: kingOfWands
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