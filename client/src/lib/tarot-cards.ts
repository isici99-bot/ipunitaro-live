import { TarotCard } from "@shared/schema";

// WebP card images
import aceOfCupsImage1 from "@assets/ace of cup_1750753399565.webp";
import aceOfCupsImage2 from "@assets/ace of cups_1750753399566.webp";
import aceOfCupsImage3 from "@assets/ace of cups-1_1750753399566.webp";
import aceOfWandsImage1 from "@assets/ace of wands_1750753399566.webp";
import aceOfWandsImage2 from "@assets/ace_1750753399566.webp";
import aceOfPentaclesImage from "@assets/ace1_1750753399567.webp";
import chariotImage from "@assets/chariot_1750753399567.webp";
import deathImage from "@assets/death_1750753399567.webp";
import devilImage from "@assets/devil_1750753399568.webp";
import emperorImage from "@assets/emperor_1750753399568.webp";
import empressImage from "@assets/empress_1750753399568.webp";
import eightOfWandsImage1 from "@assets/eight_1750753399568.webp";
import eightOfWandsImage2 from "@assets/eihgt_1750753399568.webp";
import fiveOfCupsImage1 from "@assets/five of cups_1750753399569.webp";
import fiveOfCupsImage2 from "@assets/five_1750753399569.webp";
import fiveOfCupsImage3 from "@assets/five2_1750753399569.webp";
import fiveOfCupsImage4 from "@assets/five3_1750753399569.webp";
import foolImage1 from "@assets/fool_1750753399569.webp";
import foolImage2 from "@assets/fool2_1750753399570.webp";
import sevenOfPentaclesImage from "@assets/7_1750753399565.webp";

// New batch of cards
import fourOfCupsImage from "@assets/four of cups_1750753546932.webp";
import fourOfWandsImage from "@assets/four_1750753546933.webp";
import fourOfSwordsImage1 from "@assets/four2_1750753546934.webp";
import fourOfSwordsImage2 from "@assets/four3_1750753546934.webp";
import hangedManImage from "@assets/hanged man_1750753546934.webp";
import hermitImage from "@assets/hermit_1750753546935.webp";
import hierophantImage from "@assets/hierophant_1750753546935.webp";
import highPriestessImage from "@assets/high priestess_1750753546935.webp";
import judgementImage1 from "@assets/judgement_1750753546935.webp";
import judgementImage2 from "@assets/judgement2_1750753546935.webp";
import justiceImage from "@assets/justice_1750753546936.webp";
import kingOfCupsImage from "@assets/king of cups_1750753546936.webp";

// Latest batch of cards
import loversImage1 from "@assets/lovers_1750754236245.webp";
import loversImage2 from "@assets/lovers2_1750754236246.webp";
import magicianImage from "@assets/magician_1750754236247.webp";
import moonImage from "@assets/moon_1750754236247.webp";
import nineOfCupsImage1 from "@assets/nine of cups_1750754236248.webp";
import nineOfWandsImage from "@assets/nine_1750754236248.webp";
import pageOfCupsImage from "@assets/page of cups_1750754236248.webp";
import pageOfWandsImage from "@assets/page of wands_1750754236248.webp";
import knightOfWandsImage from "@assets/page_1750754236249.webp";
import queenOfCupsImage from "@assets/queen of cups_1750754236249.webp";
import queenOfWandsImage1 from "@assets/queen of wands_1750754236249.webp";
import queenOfWandsImage2 from "@assets/queen_1750754236249.webp";

// Final batch of cards
import starImage1 from "@assets/star_1750756185940.webp";
import starImage2 from "@assets/star2_1750756185941.webp";
import strengthImage from "@assets/strength_1750756185942.webp";
import sunImage1 from "@assets/sun_1750756185942.webp";
import sunImage2 from "@assets/sun2_1750756185942.webp";
import temperanceImage1 from "@assets/temperance_1750756185943.webp";
import temperanceImage2 from "@assets/temperance2_1750756185943.webp";
import tenOfWandsImage from "@assets/ten_1750756185943.webp";
import tenOfSwordsImage1 from "@assets/ten2_1750756185943.webp";
import tenOfSwordsImage2 from "@assets/ten3_1750756185944.webp";
import chariotImage2 from "@assets/The Chariot_1750756185944.webp";
import devilImage2 from "@assets/the devil_1750756185944.webp";

// Missing major arcana cards
import towerImage from "@assets/the tower_1750756404175.webp";
import wheelOfFortuneImage1 from "@assets/wheel of fortune_1750756404178.webp";
import wheelOfFortuneImage2 from "@assets/wheel-of-fortune_1750756404178.webp";
import worldImage1 from "@assets/world_1750756404179.webp";
import worldImage2 from "@assets/world2_1750756404179.webp";

// Card variations - each card can have multiple visual representations
const CARD_VARIATIONS = {
  fool: [foolImage1, foolImage2],
  magician: [magicianImage],
  highPriestess: [highPriestessImage],
  empress: [empressImage],
  emperor: [emperorImage],
  hierophant: [hierophantImage],
  lovers: [loversImage1, loversImage2],
  chariot: [chariotImage, chariotImage2],
  strength: [strengthImage],
  hermit: [hermitImage],
  justice: [justiceImage],
  hangedMan: [hangedManImage],
  death: [deathImage],
  temperance: [temperanceImage1, temperanceImage2],
  devil: [devilImage, devilImage2],
  tower: [towerImage],
  star: [starImage1, starImage2],
  moon: [moonImage],
  sun: [sunImage1, sunImage2],
  judgement: [judgementImage1, judgementImage2],
  world: [worldImage1, worldImage2],
  wheelOfFortune: [wheelOfFortuneImage1, wheelOfFortuneImage2],
  // Minor Arcana - Cups
  aceOfCups: [aceOfCupsImage1, aceOfCupsImage2, aceOfCupsImage3],
  fourOfCups: [fourOfCupsImage],
  fiveOfCups: [fiveOfCupsImage1, fiveOfCupsImage2, fiveOfCupsImage3, fiveOfCupsImage4],
  nineOfCups: [nineOfCupsImage1],
  pageOfCups: [pageOfCupsImage],
  queenOfCups: [queenOfCupsImage],
  kingOfCups: [kingOfCupsImage],
  // Minor Arcana - Wands
  aceOfWands: [aceOfWandsImage1, aceOfWandsImage2],
  fourOfWands: [fourOfWandsImage],
  eightOfWands: [eightOfWandsImage1, eightOfWandsImage2],
  nineOfWands: [nineOfWandsImage],
  tenOfWands: [tenOfWandsImage],
  pageOfWands: [pageOfWandsImage],
  knightOfWands: [knightOfWandsImage],
  queenOfWands: [queenOfWandsImage1, queenOfWandsImage2],
  // Minor Arcana - Swords
  fourOfSwords: [fourOfSwordsImage1, fourOfSwordsImage2],
  tenOfSwords: [tenOfSwordsImage1, tenOfSwordsImage2],
  // Minor Arcana - Pentacles
  aceOfPentacles: [aceOfPentaclesImage],
  sevenOfPentacles: [sevenOfPentaclesImage],
  // Additional Cards
  twoOfWands: [aceOfWandsImage1], // Using placeholder until proper image is added
  twoOfCups: [aceOfCupsImage1] // Using placeholder until proper image is added
};

// Function to randomly select a card variation
function getRandomCardImage(cardKey: keyof typeof CARD_VARIATIONS): string {
  const variations = CARD_VARIATIONS[cardKey];
  if (!variations || variations.length === 0) {
    return ""; // fallback
  }
  const randomIndex = Math.floor(Math.random() * variations.length);
  return variations[randomIndex];
}

export const TAROT_CARDS: TarotCard[] = [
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
    imageUrl: getRandomCardImage('fool')
  },
  {
    id: 2,
    name: "The High Priestess",
    nameKo: "여교황",
    type: "major",
    uprightMeaning: "직관, 신비, 내면의 지혜",
    reversedMeaning: "혼란, 무지, 직관 부족",
    uprightInterpretation: "직관과 내면의 지혜가 중요한 시기입니다. 겉으로 드러나지 않은 진실을 파악할 수 있는 능력이 높아져 있으며, 명상이나 성찰을 통해 깊은 깨달음을 얻을 수 있습니다.",
    reversedInterpretation: "직관력이 흐려져 있거나 내면의 소리를 듣지 못하고 있는 상태입니다. 마음을 차분히 가라앉히고 내면의 목소리에 귀 기울여보세요.",
    keywords: ["직관", "신비", "내면", "지혜", "영성"],
    imageUrl: getRandomCardImage('highPriestess')
  },
  {
    id: 3,
    name: "The Empress",
    nameKo: "여황제",
    type: "major",
    uprightMeaning: "모성, 풍요, 창조력",
    reversedMeaning: "의존성, 과보호, 창조력 부족",
    uprightInterpretation: "풍요롭고 창조적인 에너지가 넘치는 시기입니다. 모든 것이 자연스럽게 성장하고 번영하며, 사랑과 보살핌이 가득한 환경에서 새로운 가능성들이 꽃피우고 있습니다.",
    reversedInterpretation: "과도한 의존이나 보호로 인해 성장이 방해받고 있을 수 있습니다. 독립적인 판단력을 기르고 균형을 찾아가는 것이 필요합니다.",
    keywords: ["모성", "풍요", "창조", "번영", "자연"],
    imageUrl: getRandomCardImage('empress')
  },
  {
    id: 4,
    name: "The Emperor",
    nameKo: "황제",
    type: "major",
    uprightMeaning: "권위, 안정, 리더십",
    reversedMeaning: "독재, 완고함, 권력 남용",
    uprightInterpretation: "강한 리더십과 안정적인 기반 위에서 체계적으로 목표를 달성해 나가는 시기입니다. 명확한 계획과 규칙을 통해 성공적인 결과를 얻을 수 있습니다.",
    reversedInterpretation: "너무 완고하거나 독단적인 태도로 인해 갈등이 발생할 수 있습니다. 유연성과 배려심을 기르며 다른 사람들의 의견에도 귀 기울이는 것이 중요합니다.",
    keywords: ["권위", "안정", "리더십", "체계", "질서"],
    imageUrl: getRandomCardImage('emperor')
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "교황",
    type: "major",
    uprightMeaning: "전통, 교육, 영적 지도",
    reversedMeaning: "반항, 비순응, 독단",
    uprightInterpretation: "전통적인 방법과 기존의 시스템을 따르는 것이 도움이 될 것입니다. 멘토나 선배의 조언을 구하거나 정해진 규칙을 따르는 것이 현명합니다.",
    reversedInterpretation: "기존의 방식에 의문을 제기하거나 새로운 길을 찾고자 하는 욕구가 강합니다. 변화를 두려워하지 말고 자신만의 길을 개척하세요.",
    keywords: ["전통", "교육", "영적 지도", "규칙", "체계"],
    imageUrl: getRandomCardImage('hierophant')
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "연인",
    type: "major",
    uprightMeaning: "사랑, 조화, 선택",
    reversedMeaning: "갈등, 불화, 잘못된 선택",
    uprightInterpretation: "사랑과 조화가 가득한 시기입니다. 중요한 선택의 순간에서 마음과 이성이 모두 만족할 수 있는 결정을 내릴 수 있으며, 깊은 유대감과 상호 이해를 경험하게 됩니다.",
    reversedInterpretation: "관계에서 갈등이나 의견 충돌이 있을 수 있습니다. 성급한 결정보다는 충분한 소통과 이해를 통해 문제를 해결해 나가는 것이 중요합니다.",
    keywords: ["사랑", "조화", "선택", "유대감", "균형"],
    imageUrl: getRandomCardImage('lovers')
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "승리, 의지력, 전진",
    reversedMeaning: "패배, 방향 상실, 통제 부족",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 나아가는 시기입니다. 모든 장애물을 극복하고 승리를 쟁취할 수 있는 힘과 에너지가 충만해 있습니다.",
    reversedInterpretation: "방향을 잃거나 통제력을 상실한 상태일 수 있습니다. 목표를 다시 명확히 하고 차근차근 계획을 세워 나아가는 것이 필요합니다.",
    keywords: ["승리", "의지력", "전진", "통제", "결단"],
    imageUrl: getRandomCardImage('chariot')
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    type: "major",
    uprightMeaning: "내적 탐구, 지혜, 영적 안내",
    reversedMeaning: "고립, 외로움, 방향성 상실",
    uprightInterpretation: "내면의 목소리에 귀를 기울이고 혼자만의 시간을 통해 깊은 깨달음을 얻는 시기입니다. 진정한 자아를 발견하고 영적 성장을 이룰 수 있습니다.",
    reversedInterpretation: "과도한 고립이나 외로움을 느끼고 있을 수 있습니다. 다른 사람들과의 소통을 통해 균형을 찾는 것이 필요합니다.",
    keywords: ["내적 탐구", "지혜", "영적 안내", "성찰", "깨달음"],
    imageUrl: getRandomCardImage('hermit')
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 바퀴",
    type: "major",
    uprightMeaning: "운명, 변화, 행운의 순환",
    reversedMeaning: "불운, 통제 부족, 외부 압력",
    uprightInterpretation: "운명의 전환점에 서 있으며, 긍정적인 변화와 새로운 기회가 찾아오는 시기입니다. 우주의 흐름에 맞춰 자연스럽게 받아들이면 좋은 결과를 얻을 수 있습니다.",
    reversedInterpretation: "불운한 시기이거나 외부 상황에 의해 통제력을 잃고 있을 수 있습니다. 인내심을 갖고 기다리며, 자신이 할 수 있는 부분에 집중하는 것이 중요합니다.",
    keywords: ["운명", "변화", "순환", "기회", "전환점"],
    imageUrl: getRandomCardImage('wheelOfFortune')
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "공정함, 균형, 진실",
    reversedMeaning: "불공정, 편견, 책임 회피",
    uprightInterpretation: "공정하고 균형잡힌 판단이 필요한 시기입니다. 진실을 바탕으로 한 올바른 결정을 내리면 좋은 결과를 얻을 수 있습니다.",
    reversedInterpretation: "편견이나 불공정한 대우를 받고 있거나 자신이 그런 행동을 하고 있을 수 있습니다. 객관적인 시각으로 상황을 재평가해보세요.",
    keywords: ["공정함", "균형", "진실", "책임", "도덕"],
    imageUrl: getRandomCardImage('justice')
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 남자",
    type: "major",
    uprightMeaning: "희생, 인내, 새로운 관점",
    reversedMeaning: "무의미한 희생, 지연, 저항",
    uprightInterpretation: "현재의 상황을 다른 관점에서 바라보고 인내하는 것이 필요한 시기입니다. 일시적인 정체나 희생이 더 큰 깨달음으로 이어질 것입니다.",
    reversedInterpretation: "불필요한 희생을 하고 있거나 변화에 저항하고 있을 수 있습니다. 현실을 받아들이고 유연한 자세를 취하는 것이 중요합니다.",
    keywords: ["희생", "인내", "새로운 관점", "정체", "깨달음"],
    imageUrl: getRandomCardImage('hangedMan')
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 전환, 재생",
    reversedMeaning: "변화 거부, 정체, 두려움",
    uprightInterpretation: "중요한 변화와 전환의 시기가 다가오고 있습니다. 끝나는 것이 있다면 새로운 시작도 함께 올 것입니다. 변화를 두려워하지 말고 받아들이는 것이 중요합니다.",
    reversedInterpretation: "변화를 거부하거나 두려워하여 정체되어 있는 상태입니다. 변화는 피할 수 없는 것이니 점진적으로라도 받아들이고 적응해 나가는 것이 좋겠습니다.",
    keywords: ["변화", "전환", "재생", "끝과 시작", "해방"],
    imageUrl: getRandomCardImage('death')
  },
  {
    id: 1,
    name: "The Magician",
    nameKo: "마법사",
    type: "major",
    uprightMeaning: "의지력, 창조, 잠재력",
    reversedMeaning: "조작, 속임수, 능력 남용",
    uprightInterpretation: "강력한 의지력과 창조적 에너지로 원하는 것을 현실에서 구현할 수 있는 시기입니다. 모든 자원과 기술이 갖춰져 있으니 자신감을 가지고 목표를 추진하세요.",
    reversedInterpretation: "능력을 잘못된 방향으로 사용하거나 자신의 힘을 과신하고 있을 수 있습니다. 겸손함과 윤리적 책임감을 잃지 않도록 주의하세요.",
    keywords: ["의지력", "창조", "잠재력", "기술", "실현"],
    imageUrl: getRandomCardImage('magician')
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    type: "major",
    uprightMeaning: "내적 힘, 용기, 인내",
    reversedMeaning: "약함, 의심, 통제력 상실",
    uprightInterpretation: "진정한 힘은 폭력이 아닌 인내와 자제력에서 나옵니다. 내면의 강인함과 용기로 어려운 상황을 극복할 수 있으며, 온화함으로 다른 사람들을 이끌 수 있습니다.",
    reversedInterpretation: "자신감이 부족하거나 감정을 제대로 통제하지 못하고 있을 수 있습니다. 내면의 힘을 기르고 자신을 믿는 것이 중요합니다.",
    keywords: ["내적 힘", "용기", "인내", "자제력", "온화함"],
    imageUrl: getRandomCardImage('strength')
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "속박, 유혹, 물질적 욕망",
    reversedMeaning: "해방, 자유, 깨달음",
    uprightInterpretation: "물질적 욕망이나 나쁜 습관에 얽매여 있는 상태입니다. 자신을 속박하고 있는 것들을 객관적으로 바라보고 진정한 자유를 찾아가는 것이 필요합니다.",
    reversedInterpretation: "속박에서 벗어나 자유를 찾아가는 시기입니다. 그동안 당신을 괴롭혔던 문제들로부터 해방되어 새로운 가능성을 발견할 수 있습니다.",
    keywords: ["속박", "유혹", "욕망", "중독", "해방"],
    imageUrl: getRandomCardImage('devil')
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    type: "major",
    uprightMeaning: "급작스러운 변화, 파괴, 깨달음",
    reversedMeaning: "변화 회피, 내적 변화, 점진적 변화",
    uprightInterpretation: "급작스럽고 예상치 못한 변화가 일어나는 시기입니다. 기존의 구조나 믿음이 무너질 수 있지만, 이는 새로운 시작을 위한 필요한 과정입니다. 변화를 받아들이고 새로운 기반을 만들어가세요.",
    reversedInterpretation: "변화를 회피하거나 내적으로 변화가 일어나고 있는 상태입니다. 급작스러운 외적 변화 대신 점진적이고 내면적인 변화를 통해 성장할 수 있습니다.",
    keywords: ["급작스러운 변화", "파괴", "깨달음", "해방", "새로운 시작"],
    imageUrl: getRandomCardImage('tower')
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    type: "major",
    uprightMeaning: "균형, 조화, 절제",
    reversedMeaning: "과도함, 불균형, 부족한 인내",
    uprightInterpretation: "균형과 조화를 이루는 것이 중요한 시기입니다. 극단을 피하고 중용의 길을 걸으며, 인내심을 갖고 점진적으로 목표를 달성해 나가세요.",
    reversedInterpretation: "균형을 잃고 극단적인 행동을 하고 있을 수 있습니다. 절제와 인내심을 기르며 다시 균형을 찾아가는 것이 필요합니다.",
    keywords: ["균형", "조화", "절제", "인내", "중용"],
    imageUrl: getRandomCardImage('temperance')
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    type: "major",
    uprightMeaning: "희망, 영감, 치유",
    reversedMeaning: "절망, 실망, 방향성 상실",
    uprightInterpretation: "어둠 속에서 빛나는 희망의 별이 나타나는 시기입니다. 영적인 안내와 치유의 에너지가 당신을 감싸며, 새로운 가능성과 꿈을 향해 나아갈 수 있습니다.",
    reversedInterpretation: "희망을 잃고 절망감에 빠져 있을 수 있습니다. 작은 것부터 시작하여 다시 희망을 찾아가는 것이 중요합니다.",
    keywords: ["희망", "영감", "치유", "안내", "가능성"],
    imageUrl: getRandomCardImage('star')
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    type: "major",
    uprightMeaning: "환상, 직감, 무의식",
    reversedMeaning: "현실 직시, 명확성, 두려움 극복",
    uprightInterpretation: "무의식과 직감이 중요한 메시지를 전달하는 시기입니다. 겉으로 보이는 것과 실제 상황이 다를 수 있으니 내면의 목소리와 꿈, 징조에 주의를 기울이세요.",
    reversedInterpretation: "혼란과 환상에서 벗어나 현실을 명확히 보기 시작하는 시기입니다. 두려움을 극복하고 진실을 받아들일 준비가 되어 있습니다.",
    keywords: ["환상", "직감", "무의식", "신비", "내면의 목소리"],
    imageUrl: getRandomCardImage('moon')
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    type: "major",
    uprightMeaning: "기쁨, 성공, 활력",
    reversedMeaning: "일시적 좌절, 과도한 낙관, 지연",
    uprightInterpretation: "밝고 긍정적인 에너지가 넘치는 시기입니다. 모든 일이 순조롭게 진행되며 성공과 기쁨을 경험할 수 있습니다. 활력이 넘치고 자신감이 충만한 상태입니다.",
    reversedInterpretation: "일시적인 어려움이나 지연이 있을 수 있지만 곧 좋아질 것입니다. 너무 성급하게 생각하지 말고 인내심을 갖고 기다리세요.",
    keywords: ["기쁨", "성공", "활력", "긍정", "충만"],
    imageUrl: getRandomCardImage('sun')
  },
  {
    id: 20,
    name: "Judgement",
    nameKo: "심판",
    type: "major",
    uprightMeaning: "재생, 각성, 새로운 시작",
    reversedMeaning: "후회, 자기 비판, 거부",
    uprightInterpretation: "과거를 돌아보고 새로운 시작을 준비하는 중요한 전환점입니다. 내면의 목소리에 따라 올바른 방향으로 나아갈 수 있는 기회가 주어집니다.",
    reversedInterpretation: "과거의 실수에 대한 후회나 자기 비판에 빠져 있을 수 있습니다. 자신을 용서하고 앞으로 나아가는 것이 중요합니다.",
    keywords: ["재생", "각성", "새로운 시작", "판단", "부활"],
    imageUrl: getRandomCardImage('judgement')
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    type: "major",
    uprightMeaning: "완성, 성취, 통합",
    reversedMeaning: "미완성, 지연, 부족한 마무리",
    uprightInterpretation: "모든 것이 완성되고 통합되는 최고의 성취를 나타내는 카드입니다. 긴 여정의 끝에서 원하던 모든 것을 이루어 내고, 진정한 만족과 완전함을 경험하게 됩니다. 새로운 사이클의 시작을 준비하세요.",
    reversedInterpretation: "목표에 거의 도달했지만 아직 완전히 성취하지 못한 상태입니다. 조금 더 인내하고 마지막 단계에 집중하면 원하는 결과를 얻을 수 있습니다.",
    keywords: ["완성", "성취", "통합", "완전함", "새로운 사이클"],
    imageUrl: getRandomCardImage('world')
  },

  // Minor Arcana - Cups Suit
  {
    id: 22,
    name: "Ace of Cups",
    nameKo: "컵의 에이스",
    suit: "cups",
    type: "minor",
    uprightMeaning: "새로운 사랑, 감정의 시작, 영적 충만",
    reversedMeaning: "감정적 혼란, 사랑의 실망, 영적 공허",
    uprightInterpretation: "새로운 사랑이나 깊은 감정적 경험이 시작되는 시기입니다. 마음이 풍요로워지고 영적인 충만감을 느끼며, 타인과의 깊은 유대감을 형성할 수 있습니다.",
    reversedInterpretation: "감정적으로 혼란스럽거나 사랑에 실망을 느끼고 있는 상태입니다. 내면의 평화를 찾고 자신의 감정을 정리하는 시간이 필요합니다.",
    keywords: ["새로운 사랑", "감정", "직관", "영성", "충만"],
    imageUrl: getRandomCardImage('aceOfCups')
  },
  {
    id: 25,
    name: "Four of Cups",
    nameKo: "컵의 4",
    suit: "cups",
    type: "minor",
    uprightMeaning: "냉담, 무관심, 새로운 기회",
    reversedMeaning: "관심 회복, 동기 부여, 새로운 시작",
    uprightInterpretation: "현재 상황에 만족하지 못하고 무관심한 상태입니다. 하지만 새로운 기회가 다가오고 있으니 마음을 열고 받아들이는 것이 중요합니다.",
    reversedInterpretation: "무관심에서 벗어나 새로운 관심사를 찾아가는 시기입니다. 동기를 회복하고 새로운 시작을 위한 준비를 하는 것이 좋겠습니다.",
    keywords: ["냉담", "무관심", "새로운 기회", "성찰", "각성"],
    imageUrl: getRandomCardImage('fourOfCups')
  },
  {
    id: 26,
    name: "Five of Cups",
    nameKo: "컵의 5",
    suit: "cups",
    type: "minor",
    uprightMeaning: "실망, 슬픔, 상실감",
    reversedMeaning: "회복, 용서, 새로운 희망",
    uprightInterpretation: "실망이나 슬픔을 경험하고 있는 시기입니다. 하지만 모든 것을 잃은 것은 아니며, 남아있는 희망과 기회에 집중하는 것이 중요합니다.",
    reversedInterpretation: "슬픔에서 벗어나 회복의 길을 찾아가고 있습니다. 과거의 상처를 치유하고 새로운 희망을 품을 수 있는 시기입니다.",
    keywords: ["실망", "슬픔", "상실", "치유", "희망"],
    imageUrl: getRandomCardImage('fiveOfCups')
  },
  {
    id: 28,
    name: "Nine of Cups",
    nameKo: "컵의 9",
    suit: "cups",
    type: "minor",
    uprightMeaning: "만족, 성취, 소원 성취",
    reversedMeaning: "과도한 탐욕, 불만족, 허영",
    uprightInterpretation: "바라던 것을 성취하여 깊은 만족감을 느끼는 시기입니다. 감정적, 물질적 풍요를 누리며 행복한 상태에 있습니다.",
    reversedInterpretation: "겉으로는 성공한 것 같지만 내면의 공허함을 느끼고 있을 수 있습니다. 진정한 만족이 무엇인지 성찰해보는 것이 필요합니다.",
    keywords: ["만족", "성취", "소원 성취", "행복", "풍요"],
    imageUrl: getRandomCardImage('nineOfCups')
  },
  {
    id: 31,
    name: "Page of Cups",
    nameKo: "컵의 시종",
    suit: "cups",
    type: "minor",
    uprightMeaning: "새로운 감정, 창의성, 직관적 메시지",
    reversedMeaning: "감정적 미숙함, 환상, 현실 도피",
    uprightInterpretation: "새로운 감정적 경험이나 창의적 영감이 찾아오는 시기입니다. 순수한 마음으로 세상을 바라보며 직관적인 메시지에 귀 기울이세요.",
    reversedInterpretation: "감정적으로 미숙하거나 현실을 제대로 파악하지 못하고 있을 수 있습니다. 좀 더 성숙한 관점에서 상황을 바라보는 것이 필요합니다.",
    keywords: ["새로운 감정", "창의성", "직관", "순수함", "메시지"],
    imageUrl: getRandomCardImage('pageOfCups')
  },
  {
    id: 33,
    name: "Queen of Cups",
    nameKo: "컵의 여왕",
    suit: "cups",
    type: "minor",
    uprightMeaning: "직감, 공감, 감정적 지혜",
    reversedMeaning: "감정 과잉, 조작, 불안정",
    uprightInterpretation: "높은 직감력과 공감능력으로 다른 사람들을 이해하고 도울 수 있는 시기입니다. 감정적 지혜를 통해 올바른 판단을 내릴 수 있습니다.",
    reversedInterpretation: "감정에 휩쓸려 객관적인 판단을 내리지 못하고 있을 수 있습니다. 감정과 이성의 균형을 찾는 것이 중요합니다.",
    keywords: ["직감", "공감", "감정적 지혜", "이해", "돌봄"],
    imageUrl: getRandomCardImage('queenOfCups')
  },
  {
    id: 35,
    name: "King of Cups",
    nameKo: "컵의 왕",
    suit: "cups",
    type: "minor",
    uprightMeaning: "감정의 성숙, 지혜, 균형",
    reversedMeaning: "감정적 불안정, 조작, 억압",
    uprightInterpretation: "감정적으로 성숙하고 균형잡힌 상태에 도달한 시기입니다. 지혜로운 판단력과 따뜻한 마음으로 다른 사람들을 도울 수 있습니다.",
    reversedInterpretation: "감정적으로 불안정하거나 다른 사람을 조작하려는 경향이 있을 수 있습니다. 자신의 감정을 먼저 다스리는 것이 중요합니다.",
    keywords: ["감정적 성숙", "지혜", "균형", "리더십", "배려"],
    imageUrl: getRandomCardImage('kingOfCups')
  },

  // Minor Arcana - Wands Suit
  {
    id: 36,
    name: "Ace of Wands",
    nameKo: "완드의 에이스",
    suit: "wands",
    type: "minor",
    uprightMeaning: "새로운 시작, 창조적 에너지, 영감",
    reversedMeaning: "창조력 부족, 에너지 소진, 지연",
    uprightInterpretation: "새로운 프로젝트나 창조적인 활동을 시작하기에 완벽한 시기입니다. 영감과 열정이 넘치며, 강한 의지력으로 목표를 달성할 수 있습니다.",
    reversedInterpretation: "창조적 에너지가 부족하거나 새로운 시작이 지연되고 있는 상태입니다. 휴식을 취하고 에너지를 재충전하는 것이 필요합니다.",
    keywords: ["새로운 시작", "창조", "영감", "열정", "의지"],
    imageUrl: getRandomCardImage('aceOfWands')
  },
  {
    id: 39,
    name: "Four of Wands",
    nameKo: "완드의 4",
    suit: "wands",
    type: "minor",
    uprightMeaning: "축하, 안정, 완성",
    reversedMeaning: "불안정, 지연, 갈등",
    uprightInterpretation: "목표를 달성하고 축하할 만한 성과를 이룬 시기입니다. 안정적인 기반 위에서 더 큰 계획을 세울 수 있는 좋은 때입니다.",
    reversedInterpretation: "계획이 지연되거나 불안정한 상태일 수 있습니다. 기초를 다시 점검하고 차근차근 재건하는 것이 필요합니다.",
    keywords: ["축하", "안정", "완성", "성취", "기반"],
    imageUrl: getRandomCardImage('fourOfWands')
  },
  {
    id: 44,
    name: "Nine of Wands",
    nameKo: "완드의 9",
    suit: "wands",
    type: "minor",
    uprightMeaning: "인내, 끈기, 마지막 단계",
    reversedMeaning: "포기, 좌절, 에너지 고갈",
    uprightInterpretation: "어려운 여정의 마지막 단계에 있습니다. 지금까지 쌓아온 경험과 끈기로 마지막 장애물을 극복할 수 있습니다. 포기하지 마세요.",
    reversedInterpretation: "지쳐서 포기하고 싶은 마음이 들 수 있습니다. 잠시 휴식을 취하고 에너지를 재충전한 후 다시 도전하는 것이 좋겠습니다.",
    keywords: ["인내", "끈기", "마지막 단계", "경험", "의지"],
    imageUrl: getRandomCardImage('nineOfWands')
  },
  {
    id: 32,
    name: "Page of Wands",
    nameKo: "완드의 시종",
    suit: "wands",
    type: "minor",
    uprightMeaning: "열정, 모험, 새로운 아이디어",
    reversedMeaning: "성급함, 계획 부족, 좌절",
    uprightInterpretation: "새로운 아이디어와 열정이 넘치는 시기입니다. 모험적인 계획을 세우고 창의적인 활동을 시작하기에 좋은 때입니다.",
    reversedInterpretation: "성급하게 행동하거나 계획 없이 진행하여 좌절을 겪을 수 있습니다. 좀 더 신중하게 계획을 세우는 것이 필요합니다.",
    keywords: ["열정", "모험", "새로운 아이디어", "창의성", "활력"],
    imageUrl: getRandomCardImage('pageOfWands')
  },
  {
    id: 32,
    name: "Knight of Wands",
    nameKo: "완드의 기사",
    suit: "wands",
    type: "minor",
    uprightMeaning: "행동력, 충동성, 모험",
    reversedMeaning: "무모함, 성급함, 방향성 상실",
    uprightInterpretation: "강한 행동력과 추진력으로 목표를 향해 빠르게 나아가는 시기입니다. 모험을 두려워하지 말고 적극적으로 도전하세요.",
    reversedInterpretation: "너무 성급하거나 무모한 행동으로 문제가 발생할 수 있습니다. 신중함과 계획성을 갖추는 것이 중요합니다.",
    keywords: ["행동력", "충동성", "모험", "추진력", "역동성"],
    imageUrl: getRandomCardImage('knightOfWands')
  },
  {
    id: 34,
    name: "Queen of Wands",
    nameKo: "완드의 여왕",
    suit: "wands",
    type: "minor",
    uprightMeaning: "자신감, 리더십, 창의적 에너지",
    reversedMeaning: "자기중심적, 질투, 에너지 부족",
    uprightInterpretation: "강한 자신감과 리더십으로 다른 사람들에게 영감을 주는 시기입니다. 창의적인 에너지가 넘치며 목표를 성공적으로 달성할 수 있습니다.",
    reversedInterpretation: "자기중심적이거나 질투심이 강해져 다른 사람들과 갈등이 생길 수 있습니다. 겸손함과 배려심을 갖는 것이 필요합니다.",
    keywords: ["자신감", "리더십", "창의적 에너지", "영감", "카리스마"],
    imageUrl: getRandomCardImage('queenOfWands')
  },
  {
    id: 43,
    name: "Eight of Wands",
    nameKo: "완드의 8",
    suit: "wands",
    type: "minor",
    uprightMeaning: "빠른 진전, 의사소통, 행동",
    reversedMeaning: "지연, 소통 부족, 성급함",
    uprightInterpretation: "모든 일이 빠르게 진전되고 있는 시기입니다. 의사소통이 활발하며, 계획했던 일들이 순조롭게 실현되어 가고 있습니다.",
    reversedInterpretation: "진행이 지연되거나 소통에 문제가 있을 수 있습니다. 성급하게 행동하지 말고 차근차근 문제를 해결해 나가는 것이 좋겠습니다.",
    keywords: ["빠른 진전", "의사소통", "행동", "속도", "움직임"],
    imageUrl: getRandomCardImage('eightOfWands')
  },

  // Minor Arcana - Swords Suit
  {
    id: 53,
    name: "Four of Swords",
    nameKo: "검의 4",
    suit: "swords",
    type: "minor",
    uprightMeaning: "휴식, 명상, 회복",
    reversedMeaning: "불안, 스트레스, 번아웃",
    uprightInterpretation: "정신적 휴식과 회복이 필요한 시기입니다. 명상이나 조용한 성찰을 통해 마음의 평화를 찾고 에너지를 재충전할 수 있습니다.",
    reversedInterpretation: "과도한 스트레스나 불안감으로 고생하고 있을 수 있습니다. 적극적으로 휴식을 취하고 정신적 건강을 돌보는 것이 중요합니다.",
    keywords: ["휴식", "명상", "회복", "평화", "성찰"],
    imageUrl: getRandomCardImage('fourOfSwords')
  },

  // Minor Arcana - Pentacles Suit
  {
    id: 50,
    name: "Ace of Pentacles",
    nameKo: "펜타클의 에이스",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "새로운 기회, 물질적 시작, 번영",
    reversedMeaning: "기회 상실, 물질적 불안, 계획 부족",
    uprightInterpretation: "새로운 사업이나 투자 기회가 나타나는 시기입니다. 물질적 안정과 번영을 위한 탄탄한 기반을 마련할 수 있는 좋은 때입니다.",
    reversedInterpretation: "물질적 기회를 놓치거나 계획이 부족한 상태입니다. 보다 신중하게 접근하고 충분한 준비를 하는 것이 필요합니다.",
    keywords: ["새로운 기회", "물질적 시작", "번영", "안정", "투자"],
    imageUrl: getRandomCardImage('aceOfPentacles')
  },
  {
    id: 56,
    name: "Seven of Pentacles",
    nameKo: "펜타클의 7",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "인내, 평가, 장기적 성과",
    reversedMeaning: "조급함, 성과 부족, 계획 변경",
    uprightInterpretation: "지금까지의 노력을 평가하고 미래를 계획하는 시기입니다. 인내심을 가지고 기다리면 좋은 결과를 얻을 수 있습니다.",
    reversedInterpretation: "성과가 기대에 미치지 못하거나 너무 조급해하고 있는 상태입니다. 계획을 재검토하고 다른 접근법을 시도해 보는 것이 좋겠습니다.",
    keywords: ["인내", "평가", "장기적 성과", "기다림", "계획"],
    imageUrl: getRandomCardImage('sevenOfPentacles')
  },

  // Additional Minor Arcana - Wands Suit
  {
    id: 57,
    name: "Two of Wands",
    nameKo: "완드의 2",
    suit: "wands",
    type: "minor",
    uprightMeaning: "계획, 미래 전망, 개인적 힘",
    reversedMeaning: "계획 부족, 두려움, 의존",
    uprightInterpretation: "장기적인 계획을 세우고 미래를 내다보는 시기입니다. 개인적인 힘과 의지로 원하는 방향으로 나아갈 수 있습니다.",
    reversedInterpretation: "미래에 대한 두려움이나 계획 부족으로 망설이는 상황입니다. 보다 구체적인 목표를 설정하고 실행력을 기르는 것이 필요합니다.",
    keywords: ["계획", "미래 전망", "개인적 힘", "의지", "방향"],
    imageUrl: getRandomCardImage('twoOfWands')
  },

  // Additional Minor Arcana - Cups Suit
  {
    id: 23,
    name: "Two of Cups",
    nameKo: "컵의 2",
    suit: "cups",
    type: "minor",
    uprightMeaning: "사랑, 관계, 조화",
    reversedMeaning: "불화, 이별, 소통 부족",
    uprightInterpretation: "사랑이나 우정에서 깊은 연결과 조화를 경험하는 시기입니다. 상호 존중과 이해를 바탕으로 한 아름다운 관계가 형성됩니다.",
    reversedInterpretation: "관계에서 불화나 오해가 생기고 있는 상황입니다. 소통을 늘리고 서로의 입장을 이해하려는 노력이 필요합니다.",
    keywords: ["사랑", "관계", "조화", "연결", "상호 존중"],
    imageUrl: getRandomCardImage('twoOfCups')
  },

  // 추가 컵 슈트 카드들
  {
    id: 60,
    name: "Three of Cups",
    nameKo: "컵의 3",
    suit: "cups",
    type: "minor",
    uprightMeaning: "축하, 우정, 사회적 성공",
    reversedMeaning: "과도한 사교, 가십, 소외",
    uprightInterpretation: "친구들과의 즐거운 시간이나 축하할 일이 생기는 시기입니다. 사회적 관계에서 조화와 성공을 경험할 수 있습니다.",
    reversedInterpretation: "사회적 갈등이나 관계에서 소외감을 느낄 수 있습니다. 진정한 친구가 누구인지 되돌아볼 필요가 있습니다.",
    keywords: ["축하", "우정", "사회적 성공", "조화", "기쁨"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 61,
    name: "Six of Cups",
    nameKo: "컵의 6",
    suit: "cups",
    type: "minor",
    uprightMeaning: "향수, 과거, 순수함, 어린 시절",
    reversedMeaning: "과거에 얽매임, 미성숙, 현실 도피",
    uprightInterpretation: "과거의 좋은 기억이나 어린 시절의 순수함이 현재에 영향을 주는 시기입니다. 따뜻한 추억이 위로가 될 것입니다.",
    reversedInterpretation: "과거에 너무 얽매여 현재를 제대로 살지 못하고 있을 수 있습니다. 앞으로 나아갈 시간입니다.",
    keywords: ["향수", "과거", "순수함", "어린 시절", "추억"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 62,
    name: "Seven of Cups",
    nameKo: "컵의 7",
    suit: "cups",
    type: "minor",
    uprightMeaning: "환상, 선택의 혼란, 욕망",
    reversedMeaning: "현실 인식, 집중, 명확한 목표",
    uprightInterpretation: "많은 선택지 앞에서 혼란스러워하거나 환상에 빠져있는 시기입니다. 현실적인 판단이 필요합니다.",
    reversedInterpretation: "혼란에서 벗어나 명확한 목표를 설정할 수 있는 시기입니다. 현실을 직시하고 집중하세요.",
    keywords: ["환상", "선택의 혼란", "욕망", "상상", "망상"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 63,
    name: "Eight of Cups",
    nameKo: "컵의 8",
    suit: "cups",
    type: "minor",
    uprightMeaning: "포기, 탐색, 영적 여행",
    reversedMeaning: "회피, 두려움, 정체",
    uprightInterpretation: "현재 상황을 떠나 새로운 것을 찾아 나서는 시기입니다. 영적 성장을 위한 여행이 시작됩니다.",
    reversedInterpretation: "변화를 두려워하거나 현실에서 도피하려는 경향이 있습니다. 문제와 직면할 용기가 필요합니다.",
    keywords: ["포기", "탐색", "영적 여행", "떠남", "새로운 시작"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 64,
    name: "Ten of Cups",
    nameKo: "컵의 10",
    suit: "cups",
    type: "minor",
    uprightMeaning: "가족의 행복, 감정적 만족, 조화",
    reversedMeaning: "가족 갈등, 불화, 감정적 불만족",
    uprightInterpretation: "가족과의 완벽한 조화와 감정적 만족을 누리는 시기입니다. 진정한 행복을 경험할 수 있습니다.",
    reversedInterpretation: "가족 관계에서 갈등이나 감정적 불만족을 경험할 수 있습니다. 소통을 통해 해결책을 찾아보세요.",
    keywords: ["가족의 행복", "감정적 만족", "조화", "완성", "축복"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 완드 슈트 카드들
  {
    id: 65,
    name: "Three of Wands",
    nameKo: "완드의 3",
    suit: "wands",
    type: "minor",
    uprightMeaning: "진전, 확장, 시야",
    reversedMeaning: "지연, 계획 실패, 좁은 시야",
    uprightInterpretation: "계획이 순조롭게 진행되고 있으며 새로운 기회가 보이는 시기입니다. 넓은 시야로 미래를 바라보세요.",
    reversedInterpretation: "계획에 차질이 생기거나 예상보다 느린 진전을 보이고 있습니다. 인내심을 가지고 기다려보세요.",
    keywords: ["진전", "확장", "시야", "기회", "성장"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 66,
    name: "Five of Wands",
    nameKo: "완드의 5",
    suit: "wands",
    type: "minor",
    uprightMeaning: "경쟁, 갈등, 도전",
    reversedMeaning: "협력, 갈등 해결, 평화",
    uprightInterpretation: "경쟁이나 갈등 상황에 직면하게 되는 시기입니다. 건설적인 경쟁을 통해 성장할 수 있습니다.",
    reversedInterpretation: "갈등이 해결되고 협력적인 분위기가 조성됩니다. 평화로운 해결책을 찾을 수 있습니다.",
    keywords: ["경쟁", "갈등", "도전", "투쟁", "성장"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 67,
    name: "Six of Wands",
    nameKo: "완드의 6",
    suit: "wands",
    type: "minor",
    uprightMeaning: "승리, 인정, 성공",
    reversedMeaning: "실패, 지연, 자신감 부족",
    uprightInterpretation: "노력의 결실을 맺고 주변으로부터 인정받는 시기입니다. 자신감을 가지고 성공을 즐기세요.",
    reversedInterpretation: "예상했던 성과를 얻지 못하거나 인정받지 못하는 상황입니다. 다시 한번 도전해보세요.",
    keywords: ["승리", "인정", "성공", "영광", "자신감"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 68,
    name: "Seven of Wands",
    nameKo: "완드의 7",
    suit: "wands",
    type: "minor",
    uprightMeaning: "방어, 용기, 인내",
    reversedMeaning: "항복, 포기, 압박감",
    uprightInterpretation: "어려운 상황에서도 자신의 신념을 지키며 맞서는 시기입니다. 용기를 내어 끝까지 버티세요.",
    reversedInterpretation: "압박감에 굴복하거나 포기하고 싶은 마음이 들 수 있습니다. 다른 전략을 고려해보세요.",
    keywords: ["방어", "용기", "인내", "도전", "신념"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 69,
    name: "Ten of Wands",
    nameKo: "완드의 10",
    suit: "wands",
    type: "minor",
    uprightMeaning: "부담, 책임, 성취 직전",
    reversedMeaning: "부담 해소, 위임, 포기",
    uprightInterpretation: "무거운 책임감을 느끼지만 목표 달성이 가까워진 시기입니다. 조금만 더 버티면 성과를 얻을 수 있습니다.",
    reversedInterpretation: "과도한 부담에서 벗어나거나 책임을 다른 사람에게 위임할 때입니다. 혼자 모든 것을 감당하려 하지 마세요.",
    keywords: ["부담", "책임", "성취 직전", "인내", "완성"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 소드 슈트 카드들
  {
    id: 70,
    name: "Ace of Swords",
    nameKo: "소드의 에이스",
    suit: "swords",
    type: "minor",
    uprightMeaning: "새로운 아이디어, 정신적 명료함, 진실",
    reversedMeaning: "혼란, 잘못된 정보, 의사소통 장애",
    uprightInterpretation: "새로운 아이디어나 통찰이 떠오르는 시기입니다. 정신이 맑아지고 진실을 명확히 볼 수 있습니다.",
    reversedInterpretation: "생각이 혼란스럽거나 잘못된 정보에 휘둘릴 수 있습니다. 신중하게 판단하고 사실을 확인하세요.",
    keywords: ["새로운 아이디어", "정신적 명료함", "진실", "통찰", "명확성"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 71,
    name: "Two of Swords",
    nameKo: "소드의 2",
    suit: "swords",
    type: "minor",
    uprightMeaning: "결정 장애, 균형, 교착 상태",
    reversedMeaning: "결정, 정보 공개, 균형 회복",
    uprightInterpretation: "어려운 선택 앞에서 고민하고 있는 시기입니다. 균형을 유지하면서 신중하게 결정을 내려야 합니다.",
    reversedInterpretation: "오랜 고민 끝에 결정을 내리거나 새로운 정보가 공개되어 상황이 명확해집니다.",
    keywords: ["결정 장애", "균형", "교착 상태", "고민", "선택"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 72,
    name: "Three of Swords",
    nameKo: "소드의 3",
    suit: "swords",
    type: "minor",
    uprightMeaning: "상심, 이별, 슬픔",
    reversedMeaning: "치유, 용서, 화해",
    uprightInterpretation: "깊은 상처나 이별의 아픔을 경험하는 시기입니다. 슬픔을 받아들이고 시간을 두고 치유해야 합니다.",
    reversedInterpretation: "상처가 치유되고 용서를 통해 새로운 시작을 할 수 있는 시기입니다. 과거를 놓아주세요.",
    keywords: ["상심", "이별", "슬픔", "상처", "아픔"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 73,
    name: "Five of Swords",
    nameKo: "소드의 5",
    suit: "swords",
    type: "minor",
    uprightMeaning: "갈등, 패배, 불공정",
    reversedMeaning: "화해, 용서, 갈등 해결",
    uprightInterpretation: "갈등이나 경쟁에서 불공정한 상황을 경험할 수 있습니다. 때로는 물러서는 것이 지혜일 수 있습니다.",
    reversedInterpretation: "갈등이 해결되고 화해의 기회가 찾아옵니다. 과거의 실수를 용서하고 앞으로 나아가세요.",
    keywords: ["갈등", "패배", "불공정", "경쟁", "좌절"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 펜타클 슈트 카드들
  {
    id: 74,
    name: "Two of Pentacles",
    nameKo: "펜타클의 2",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "균형, 유연성, 변화 적응",
    reversedMeaning: "불균형, 과부하, 우선순위 혼란",
    uprightInterpretation: "여러 가지 일을 동시에 처리하며 균형을 유지하는 시기입니다. 유연성을 발휘해 변화에 적응하세요.",
    reversedInterpretation: "너무 많은 일로 인해 균형을 잃고 있습니다. 우선순위를 정하고 집중할 영역을 선택하세요.",
    keywords: ["균형", "유연성", "변화 적응", "다중 업무", "조화"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 75,
    name: "Three of Pentacles",
    nameKo: "펜타클의 3",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "협력, 팀워크, 숙련도",
    reversedMeaning: "협력 부족, 경쟁, 품질 저하",
    uprightInterpretation: "팀워크를 통해 훌륭한 결과를 만들어낼 수 있는 시기입니다. 다른 사람과의 협력이 성공의 열쇠입니다.",
    reversedInterpretation: "협력이 잘 이루어지지 않거나 의견 충돌이 있을 수 있습니다. 소통을 개선하고 공동 목표를 재확인하세요.",
    keywords: ["협력", "팀워크", "숙련도", "전문성", "공동 작업"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 76,
    name: "Four of Pentacles",
    nameKo: "펜타클의 4",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "보수성, 안정성, 절약",
    reversedMeaning: "관대함, 공유, 투자",
    uprightInterpretation: "안정과 보안을 중시하며 신중하게 자원을 관리하는 시기입니다. 절약과 저축이 중요합니다.",
    reversedInterpretation: "너무 보수적인 태도에서 벗어나 과감한 투자나 나눔을 고려해볼 때입니다.",
    keywords: ["보수성", "안정성", "절약", "저축", "신중함"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 77,
    name: "Ten of Pentacles",
    nameKo: "펜타클의 10",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "재정적 안정, 가족 유산, 성공",
    reversedMeaning: "재정 불안, 가족 갈등, 손실",
    uprightInterpretation: "재정적으로 안정되고 가족과 함께 번영을 누리는 시기입니다. 장기적인 성공과 유산을 구축할 수 있습니다.",
    reversedInterpretation: "재정적 어려움이나 가족 내 갈등이 있을 수 있습니다. 장기적인 계획을 재검토해야 할 때입니다.",
    keywords: ["재정적 안정", "가족 유산", "성공", "번영", "완성"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 컵 슈트 카드들 (완성)
  {
    id: 78,
    name: "Four of Cups",
    nameKo: "컵의 4",
    suit: "cups",
    type: "minor",
    uprightMeaning: "무관심, 권태, 명상",
    reversedMeaning: "새로운 기회, 각성, 동기부여",
    uprightInterpretation: "현재 상황에 만족하지 못하고 권태감을 느끼는 시기입니다. 새로운 관점이 필요합니다.",
    reversedInterpretation: "무기력에서 벗어나 새로운 기회를 발견할 수 있는 시기입니다. 적극적으로 행동해보세요.",
    keywords: ["무관심", "권태", "명상", "내성", "재평가"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 79,
    name: "Page of Cups",
    nameKo: "컵의 페이지",
    suit: "cups",
    type: "minor",
    uprightMeaning: "감성, 직관, 창의성",
    reversedMeaning: "감정 불안정, 미성숙, 현실 도피",
    uprightInterpretation: "감성적이고 직관적인 메시지가 찾아오는 시기입니다. 창의적인 영감을 받을 수 있습니다.",
    reversedInterpretation: "감정이 불안정하거나 미성숙한 반응을 보일 수 있습니다. 차분히 생각해보세요.",
    keywords: ["감성", "직관", "창의성", "영감", "메시지"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 80,
    name: "Knight of Cups",
    nameKo: "컵의 기사",
    suit: "cups",
    type: "minor",
    uprightMeaning: "로맨스, 매력, 예술적 감성",
    reversedMeaning: "감정 과잉, 변덕, 비현실적",
    uprightInterpretation: "로맨틱한 만남이나 예술적 영감이 찾아오는 시기입니다. 감성이 풍부해지고 매력이 증가합니다.",
    reversedInterpretation: "감정에 너무 휩쓸리거나 비현실적인 기대를 하고 있을 수 있습니다. 현실적인 관점을 유지하세요.",
    keywords: ["로맨스", "매력", "예술적 감성", "영감", "열정"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 81,
    name: "King of Cups",
    nameKo: "컵의 왕",
    suit: "cups",
    type: "minor",
    uprightMeaning: "감정 조절, 지혜, 연민",
    reversedMeaning: "감정 억압, 조작, 변덕",
    uprightInterpretation: "감정을 잘 조절하며 지혜롭게 판단할 수 있는 시기입니다. 다른 사람에게 연민과 이해를 보여주세요.",
    reversedInterpretation: "감정을 억압하거나 다른 사람을 조작하려는 경향이 있을 수 있습니다. 진실한 마음을 가지세요.",
    keywords: ["감정 조절", "지혜", "연민", "성숙", "균형"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 완드 슈트 카드들 (완성)
  {
    id: 82,
    name: "Four of Wands",
    nameKo: "완드의 4",
    suit: "wands",
    type: "minor",
    uprightMeaning: "축하, 안정, 성취",
    reversedMeaning: "불안정, 갈등, 지연",
    uprightInterpretation: "안정적인 기반 위에서 성취를 축하할 수 있는 시기입니다. 조화로운 환경에서 성공을 즐기세요.",
    reversedInterpretation: "불안정한 상황이나 예상치 못한 갈등이 있을 수 있습니다. 기반을 다시 점검해보세요.",
    keywords: ["축하", "안정", "성취", "조화", "기반"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 83,
    name: "Eight of Wands",
    nameKo: "완드의 8",
    suit: "wands",
    type: "minor",
    uprightMeaning: "빠른 진전, 소식, 여행",
    reversedMeaning: "지연, 좌절, 소통 장애",
    uprightInterpretation: "일이 빠르게 진전되고 좋은 소식이 들려오는 시기입니다. 변화와 움직임이 활발해집니다.",
    reversedInterpretation: "예상했던 것보다 진전이 느리거나 소통에 문제가 있을 수 있습니다. 인내심을 가지세요.",
    keywords: ["빠른 진전", "소식", "여행", "변화", "속도"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 84,
    name: "Nine of Wands",
    nameKo: "완드의 9",
    suit: "wands",
    type: "minor",
    uprightMeaning: "인내, 끈기, 방어",
    reversedMeaning: "포기, 피로, 의심",
    uprightInterpretation: "어려움이 있지만 끝까지 버텨내는 시기입니다. 인내심을 가지고 마지막까지 노력하세요.",
    reversedInterpretation: "지나친 피로나 의심으로 포기하고 싶은 마음이 들 수 있습니다. 잠시 휴식을 취해보세요.",
    keywords: ["인내", "끈기", "방어", "지구력", "완성 직전"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 85,
    name: "Page of Wands",
    nameKo: "완드의 페이지",
    suit: "wands",
    type: "minor",
    uprightMeaning: "열정, 모험, 새로운 시작",
    reversedMeaning: "성급함, 계획 부족, 산만함",
    uprightInterpretation: "새로운 모험이나 프로젝트에 대한 열정이 솟구치는 시기입니다. 용기를 내어 시작해보세요.",
    reversedInterpretation: "너무 성급하거나 계획 없이 행동할 수 있습니다. 신중하게 준비하고 시작하세요.",
    keywords: ["열정", "모험", "새로운 시작", "용기", "에너지"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 86,
    name: "King of Wands",
    nameKo: "완드의 왕",
    suit: "wands",
    type: "minor",
    uprightMeaning: "리더십, 비전, 성취",
    reversedMeaning: "독재, 성급함, 오만",
    uprightInterpretation: "강한 리더십과 명확한 비전으로 목표를 달성할 수 있는 시기입니다. 다른 사람들을 이끌어 나갈 수 있습니다.",
    reversedInterpretation: "너무 독단적이거나 성급한 결정을 내릴 수 있습니다. 다른 사람의 의견도 들어보는 것이 중요합니다.",
    keywords: ["리더십", "비전", "성취", "권위", "영향력"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 소드 슈트 카드들 (완성)
  {
    id: 87,
    name: "Four of Swords",
    nameKo: "소드의 4",
    suit: "swords",
    type: "minor",
    uprightMeaning: "휴식, 명상, 회복",
    reversedMeaning: "불안, 활동, 재시작",
    uprightInterpretation: "휴식과 명상을 통해 마음의 평화를 찾는 시기입니다. 잠시 멈춰서 재충전하세요.",
    reversedInterpretation: "휴식에서 벗어나 다시 활동을 시작할 때입니다. 새로운 에너지로 재시작하세요.",
    keywords: ["휴식", "명상", "회복", "평화", "재충전"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 88,
    name: "Six of Swords",
    nameKo: "소드의 6",
    suit: "swords",
    type: "minor",
    uprightMeaning: "이동, 전환, 치유",
    reversedMeaning: "정체, 과거에 얽매임, 회피",
    uprightInterpretation: "어려운 상황에서 벗어나 새로운 곳으로 이동하는 시기입니다. 치유와 회복의 여행이 시작됩니다.",
    reversedInterpretation: "과거에 얽매여 앞으로 나아가지 못하고 있습니다. 변화를 받아들이고 전진할 용기가 필요합니다.",
    keywords: ["이동", "전환", "치유", "여행", "회복"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 89,
    name: "Seven of Swords",
    nameKo: "소드의 7",
    suit: "swords",
    type: "minor",
    uprightMeaning: "전략, 기만, 도피",
    reversedMeaning: "정직, 협력, 책임",
    uprightInterpretation: "전략적으로 행동하거나 혼자만의 방법을 찾는 시기입니다. 때로는 영리한 접근이 필요합니다.",
    reversedInterpretation: "정직하고 협력적인 태도로 문제를 해결할 때입니다. 책임감을 가지고 행동하세요.",
    keywords: ["전략", "기만", "도피", "영리함", "독립"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 90,
    name: "Eight of Swords",
    nameKo: "소드의 8",
    suit: "swords",
    type: "minor",
    uprightMeaning: "제약, 혼란, 무력감",
    reversedMeaning: "자유, 해방, 새로운 관점",
    uprightInterpretation: "제약과 한계를 느끼며 무력감에 빠져있는 시기입니다. 하지만 해결책은 분명히 있습니다.",
    reversedInterpretation: "제약에서 벗어나 새로운 관점을 얻을 수 있는 시기입니다. 자유로움을 되찾으세요.",
    keywords: ["제약", "혼란", "무력감", "한계", "갇힘"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 91,
    name: "Nine of Swords",
    nameKo: "소드의 9",
    suit: "swords",
    type: "minor",
    uprightMeaning: "불안, 악몽, 걱정",
    reversedMeaning: "희망, 치유, 극복",
    uprightInterpretation: "깊은 불안과 걱정으로 잠 못 이루는 시기입니다. 하지만 대부분의 걱정은 현실이 되지 않습니다.",
    reversedInterpretation: "불안에서 벗어나 희망을 찾을 수 있는 시기입니다. 치유와 회복이 시작됩니다.",
    keywords: ["불안", "악몽", "걱정", "두려움", "고민"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 92,
    name: "Ten of Swords",
    nameKo: "소드의 10",
    suit: "swords",
    type: "minor",
    uprightMeaning: "종료, 배신, 고통",
    reversedMeaning: "회복, 재생, 새로운 시작",
    uprightInterpretation: "고통스러운 끝이지만 동시에 새로운 시작의 기회이기도 합니다. 바닥을 치고 올라갈 수 있습니다.",
    reversedInterpretation: "최악의 상황에서 벗어나 회복과 재생의 길로 들어서는 시기입니다. 희망을 가지세요.",
    keywords: ["종료", "배신", "고통", "바닥", "새로운 시작"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 102,
    name: "Page of Swords",
    nameKo: "소드의 페이지",
    suit: "swords",
    type: "minor",
    uprightMeaning: "호기심, 정보 수집, 새로운 아이디어",
    reversedMeaning: "가십, 속임수, 경솔함",
    uprightInterpretation: "새로운 정보나 아이디어에 대한 호기심이 강한 시기입니다. 적극적으로 탐구하고 배워보세요.",
    reversedInterpretation: "잘못된 정보나 가십에 휘둘릴 수 있습니다. 신중하게 판단하고 확인해보세요.",
    keywords: ["호기심", "정보 수집", "새로운 아이디어", "탐구", "학습"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 103,
    name: "Knight of Swords",
    nameKo: "소드의 기사",
    suit: "swords",
    type: "minor",
    uprightMeaning: "행동력, 용기, 성급함",
    reversedMeaning: "무모함, 충동, 공격성",
    uprightInterpretation: "빠른 행동력과 용기로 목표를 향해 달려나가는 시기입니다. 결단력을 발휘하세요.",
    reversedInterpretation: "너무 성급하거나 무모한 행동으로 문제가 생길 수 있습니다. 신중함이 필요합니다.",
    keywords: ["행동력", "용기", "성급함", "결단력", "추진력"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 104,
    name: "Queen of Swords",
    nameKo: "소드의 여왕",
    suit: "swords",
    type: "minor",
    uprightMeaning: "지성, 독립성, 명확한 소통",
    reversedMeaning: "냉정함, 독선, 비판적",
    uprightInterpretation: "지성과 독립성으로 명확하게 소통하고 판단하는 시기입니다. 객관적인 관점을 유지하세요.",
    reversedInterpretation: "너무 냉정하거나 비판적인 태도로 인해 관계가 어려워질 수 있습니다. 따뜻함을 더해보세요.",
    keywords: ["지성", "독립성", "명확한 소통", "객관성", "판단력"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 105,
    name: "King of Swords",
    nameKo: "소드의 왕",
    suit: "swords",
    type: "minor",
    uprightMeaning: "권위, 지적 능력, 공정함",
    reversedMeaning: "독재, 냉혹함, 편견",
    uprightInterpretation: "지적 능력과 공정함으로 권위를 인정받는 시기입니다. 리더십을 발휘하여 올바른 결정을 내리세요.",
    reversedInterpretation: "권위를 남용하거나 편견에 사로잡힐 수 있습니다. 겸손함과 공감능력이 필요합니다.",
    keywords: ["권위", "지적 능력", "공정함", "리더십", "판단"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 펜타클 슈트 카드들 (완성)
  {
    id: 93,
    name: "Five of Pentacles",
    nameKo: "펜타클의 5",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "빈곤, 어려움, 소외",
    reversedMeaning: "회복, 도움, 재정 개선",
    uprightInterpretation: "재정적 어려움이나 정신적 빈곤을 경험하는 시기입니다. 하지만 도움은 가까이 있습니다.",
    reversedInterpretation: "어려움에서 벗어나 회복과 개선의 기회를 맞이하는 시기입니다. 희망을 가지세요.",
    keywords: ["빈곤", "어려움", "소외", "고난", "시련"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 94,
    name: "Six of Pentacles",
    nameKo: "펜타클의 6",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "관대함, 나눔, 균형",
    reversedMeaning: "이기심, 불공정, 의존",
    uprightInterpretation: "관대한 마음으로 나누고 받는 균형을 찾는 시기입니다. 선한 순환이 시작됩니다.",
    reversedInterpretation: "이기적이거나 불공정한 관계에 있을 수 있습니다. 균형을 되찾기 위한 노력이 필요합니다.",
    keywords: ["관대함", "나눔", "균형", "자선", "순환"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 95,
    name: "Seven of Pentacles",
    nameKo: "펜타클의 7",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "인내, 평가, 장기 투자",
    reversedMeaning: "조급함, 낮은 수익, 방향 전환",
    uprightInterpretation: "노력의 결실을 기다리며 인내하는 시기입니다. 장기적인 관점에서 평가해보세요.",
    reversedInterpretation: "예상보다 낮은 수익이나 진전에 실망할 수 있습니다. 다른 방향을 고려해볼 때입니다.",
    keywords: ["인내", "평가", "장기 투자", "기다림", "수확"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 96,
    name: "Eight of Pentacles",
    nameKo: "펜타클의 8",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "숙련, 장인정신, 성실",
    reversedMeaning: "완벽주의, 지루함, 품질 저하",
    uprightInterpretation: "꾸준한 노력과 성실함으로 기술을 연마하는 시기입니다. 장인정신을 발휘하세요.",
    reversedInterpretation: "과도한 완벽주의나 지루함으로 품질이 떨어질 수 있습니다. 균형을 찾으세요.",
    keywords: ["숙련", "장인정신", "성실", "연마", "완성도"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 97,
    name: "Nine of Pentacles",
    nameKo: "펜타클의 9",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "독립, 풍요, 자족",
    reversedMeaning: "의존, 재정 불안, 사치",
    uprightInterpretation: "독립적이고 풍요로운 삶을 누리는 시기입니다. 자신의 성취를 자랑스러워해도 좋습니다.",
    reversedInterpretation: "재정적 의존이나 불안정함을 경험할 수 있습니다. 사치를 줄이고 절제가 필요합니다.",
    keywords: ["독립", "풍요", "자족", "성취", "여유"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 98,
    name: "Page of Pentacles",
    nameKo: "펜타클의 페이지",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "학습, 새로운 기회, 현실적",
    reversedMeaning: "게으름, 기회 놓침, 비현실적",
    uprightInterpretation: "새로운 학습 기회나 실용적인 프로젝트가 시작되는 시기입니다. 현실적으로 접근하세요.",
    reversedInterpretation: "게으름이나 집중력 부족으로 기회를 놓칠 수 있습니다. 더 적극적으로 행동하세요.",
    keywords: ["학습", "새로운 기회", "현실적", "실용성", "시작"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 99,
    name: "Knight of Pentacles",
    nameKo: "펜타클의 기사",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "근면, 신뢰성, 꾸준함",
    reversedMeaning: "게으름, 고집, 정체",
    uprightInterpretation: "근면하고 꾸준한 노력으로 안정적인 성과를 얻는 시기입니다. 신뢰할 수 있는 방법을 사용하세요.",
    reversedInterpretation: "너무 보수적이거나 고집스러운 태도로 변화를 거부할 수 있습니다. 유연성이 필요합니다.",
    keywords: ["근면", "신뢰성", "꾸준함", "안정", "보수성"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 100,
    name: "Queen of Pentacles",
    nameKo: "펜타클의 여왕",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "풍요, 양육, 실용성",
    reversedMeaning: "물질주의, 의존, 자기중심",
    uprightInterpretation: "풍요롭고 양육적인 에너지로 다른 사람을 돌보는 시기입니다. 실용적인 지혜를 발휘하세요.",
    reversedInterpretation: "과도한 물질주의나 자기중심적인 태도를 보일 수 있습니다. 균형을 찾으세요.",
    keywords: ["풍요", "양육", "실용성", "돌봄", "안정"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  {
    id: 101,
    name: "King of Pentacles",
    nameKo: "펜타클의 왕",
    suit: "pentacles",
    type: "minor",
    uprightMeaning: "성공, 풍요, 관대함",
    reversedMeaning: "탐욕, 완고함, 권위주의",
    uprightInterpretation: "물질적 성공과 풍요를 달성하며 다른 사람에게 관대함을 베푸는 시기입니다.",
    reversedInterpretation: "과도한 탐욕이나 완고한 태도로 문제가 생길 수 있습니다. 겸손함을 잃지 마세요.",
    keywords: ["성공", "풍요", "관대함", "권위", "안정"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },

  // 추가 메이저 아르카나 (완성도를 위해)
  {
    id: 106,
    name: "The High Priestess",
    nameKo: "여제사",
    suit: "major",
    type: "major",
    uprightMeaning: "직감, 신비, 내면의 지혜",
    reversedMeaning: "비밀, 직감 무시, 표면적 지식",
    uprightInterpretation: "직감과 내면의 지혜에 귀를 기울이는 시기입니다. 신비로운 통찰이 찾아올 수 있습니다.",
    reversedInterpretation: "직감을 무시하거나 표면적인 정보에만 의존하고 있을 수 있습니다. 내면의 목소리를 들어보세요.",
    keywords: ["직감", "신비", "내면의 지혜", "영성", "비밀"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  },
  
  // 추가 완드 슈트 (완성)
  {
    id: 107,
    name: "Queen of Wands",
    nameKo: "완드의 여왕",
    suit: "wands",
    type: "minor",
    uprightMeaning: "자신감, 따뜻함, 결단력",
    reversedMeaning: "질투, 이기심, 신경질",
    uprightInterpretation: "자신감과 따뜻함으로 다른 사람들을 이끌어가는 시기입니다. 결단력 있게 행동하세요.",
    reversedInterpretation: "질투나 이기심으로 인해 관계가 어려워질 수 있습니다. 마음의 여유를 가지세요.",
    keywords: ["자신감", "따뜻함", "결단력", "리더십", "매력"],
    imageUrl: "https://cdn.pixabay.com/photo/2021/02/03/13/54/tarot-5978077_1280.jpg"
  }
];

export function shuffleCards(cards: TarotCard[]): TarotCard[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateRandomPosition(): 'upright' | 'reversed' {
  return 'upright'; // 항상 정방향으로 고정
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
  return card.uprightInterpretation; // 항상 정방향 해석만 사용
}



export function generateOverallReading(cards: any[], isPremium: boolean = false): string {
  if (isPremium) {
    return getCjtTarotMasterStyleInterpretation(cards);
  } else {
    return getSimpleInterpretation(cards);
  }
}

function getSimpleInterpretation(cards: any[]): string {
  let interpretation = "";
  
  // 카드 조합 분석만 표시
  interpretation += "**카드 종합 분석**\n\n";
  const majorCount = cards.filter(c => c.type === 'major').length;
  const minorCount = cards.filter(c => c.type === 'minor').length;
  
  if (majorCount >= 3) {
    interpretation += "당신의 인생에 특별한 변화의 바람이 불고 있어요. 메이저 아르카나 카드들이 많이 나타나는 것은 운명이 당신에게 중요한 메시지를 전하고 있다는 뜻이에요. 지금은 표면적인 변화가 아닌, 당신의 영혼 깊숙한 곳에서부터 시작되는 근본적인 성장과 깨달음의 시기랍니다. 마치 나비가 고치를 벗고 날개를 펼치는 것처럼, 당신도 새로운 자신으로 거듭날 준비가 되어 있어요.\n\n";
  } else if (minorCount >= 3) {
    interpretation += "지금 당신에게는 현실적이고 구체적인 행동이 가장 필요한 시기예요. 마이너 아르카나 카드들이 주를 이루는 것은 꿈만 꾸는 것이 아니라, 한 걸음씩 차근차근 목표를 향해 나아가야 할 때라는 뜻이에요. 작은 것부터 시작해서 꾸준히 쌓아올리면, 어느새 놀라운 결과를 만들어낼 수 있을 거예요. 당신의 노력과 실행력이 빛을 발할 때랍니다.\n\n";
  } else {
    interpretation += "정말 아름다운 균형을 이루고 있네요. 메이저와 마이너 아르카나가 조화롭게 나타나는 것은 당신이 영적인 성장과 현실적인 행동 사이의 완벽한 밸런스를 찾을 수 있다는 뜻이에요. 내면의 목소리에 귀 기울이면서도 실제로 행동에 옮기는 지혜로운 면모가 돋보이는 시기입니다.\n\n";
  }
  
  // 종합 메시지만 표시
  interpretation += "**종합 메시지**\n\n";
  interpretation += `지금 당신은 ${cards[0].uprightMeaning}의 시기에 있어요. 비록 ${cards[1].uprightMeaning}과 같은 어려움이 있지만, 이것은 더 나은 내일을 위한 소중한 배움의 과정입니다. `;
  interpretation += `당신에게 필요한 답은 ${cards[2].uprightMeaning} 안에 숨어 있어요. ${cards[2].uprightInterpretation.split('.')[0]}시면 길이 보일 거예요. `;
  interpretation += `이러한 깨달음을 마음에 품고 행동한다면, ${cards[3].uprightMeaning}이 가져다주는 ${cards[3].uprightInterpretation.split('.')[0]}는 새로운 장이 펼쳐질 것입니다.\n\n`;
  interpretation += "타로는 당신 마음 깊은 곳에 이미 알고 있는 답을 일깨워주는 거울이에요. 카드가 전하는 메시지를 마음에 새기고, 당신만의 길을 용기 있게 걸어가세요.";
  
  return interpretation;
}

function getCjtTarotMasterStyleInterpretation(cards: any[]): string {
  let interpretation = "";
  
  // 카드 조합 분석만 표시
  interpretation += "**카드 종합 분석**\n\n";
  interpretation += analyzeCardCombination(cards) + "\n\n";
  
  // 종합 메시지만 표시
  interpretation += "**종합 메시지**\n\n";
  interpretation += `현재 ${cards[0].nameKo}가 보여주는 상황에서 ${cards[1].nameKo}로 상징되는 도전에 직면해 있습니다. `;
  interpretation += `${cards[2].nameKo}의 조언을 따라 행동한다면, ${cards[3].nameKo}가 나타내는 긍정적인 미래로 나아갈 수 있을 것입니다.\n`;
  interpretation += "타로 카드는 현재의 에너지와 가능성을 보여주는 도구입니다. 카드의 메시지를 참고하여 자신만의 길을 만들어가세요.";
  
  return interpretation;
}

function analyzeCardCombination(cards: any[]): string {
  const majorCount = cards.filter(c => c.type === 'major').length;
  const minorCount = cards.filter(c => c.type === 'minor').length;
  
  let analysis = "";
  
  if (majorCount > minorCount) {
    analysis = "메이저 아르카나 카드가 많이 나타난 것은 현재 당신의 삶에서 중요한 변화와 성장의 시기임을 의미합니다. 영적이고 깊이 있는 변화가 일어나고 있으며, 이는 단순한 일상적 변화를 넘어서는 근본적인 전환점입니다.";
  } else if (minorCount > majorCount) {
    analysis = "마이너 아르카나 카드가 주를 이루는 것은 일상적이고 실용적인 영역에서의 변화와 성장에 집중해야 함을 나타냅니다. 구체적인 행동과 실천을 통해 목표를 달성할 수 있는 시기입니다.";
  } else {
    analysis = "메이저와 마이너 아르카나가 균형을 이루고 있어, 영적 성장과 실용적 행동이 조화롭게 이루어져야 함을 보여줍니다. 내면의 깨달음을 현실에 적용하는 것이 중요합니다.";
  }
  
  return analysis;
}

function getActionAdvice(cards: any[], timeframe: string): string {
  const currentCard = cards[0];
  const adviceCard = cards[2];
  
  return `
**${timeframe} 실천 방안:**

1. **즉시 실행 (1주일 내)**: ${currentCard.nameKo}의 에너지를 활용하여 ${currentCard.keywords[0]}에 집중하세요.

2. **단기 목표 (1개월 내)**: ${adviceCard.nameKo}가 제시하는 ${adviceCard.keywords[1]} 방향으로 구체적인 계획을 세우세요.

3. **장기 비전 (3개월 내)**: 전체적인 카드 흐름을 보면, ${cards[3].nameKo}가 나타내는 ${cards[3].keywords[0]} 결과를 위해 꾸준히 노력하세요.

**주의사항**: ${cards[1].nameKo}가 나타내는 ${cards[1].keywords[0]} 요소를 미리 인지하고 대비하는 것이 중요합니다.
  `.trim();
}

// 사용자 질문과 카드 조합 기반 맞춤형 리딩 생성
export function generatePersonalizedReading(userQuestion: string, cardNames: string[]): string {
  if (cardNames.length !== 3) {
    throw new Error("3장의 카드가 필요합니다.");
  }

  // 카드 조합별 해석 패턴
  const cardCombinations = {
    // 사랑 관련 조합
    love: {
      patterns: ['연인', '컵', '사랑', '관계', '결혼', '이별'],
      advice: '감정적 균형과 소통이 중요한 시기입니다.',
      caution: '성급한 결정보다는 상대방의 마음을 이해하려 노력하세요.'
    },
    // 사업/재정 관련 조합
    business: {
      patterns: ['펜타클', '완드', '황제', '마법사', '사업', '돈', '직업'],
      advice: '실용적인 접근과 꾸준한 노력이 성공의 열쇠입니다.',
      caution: '과도한 욕심보다는 안정적인 성장을 추구하세요.'
    },
    // 영적 성장 관련 조합
    spiritual: {
      patterns: ['은둔자', '별', '달', '태양', '절제', '심판'],
      advice: '내면의 소리에 귀 기울이고 직관을 신뢰하세요.',
      caution: '현실을 외면하지 말고 균형을 유지하는 것이 중요합니다.'
    }
  };

  // 질문과 카드에서 주제 파악
  const questionLower = userQuestion.toLowerCase();
  const cardsText = cardNames.join(' ').toLowerCase();
  
  let theme = 'general';
  let themeData = { advice: '현재 상황을 객관적으로 파악하고 신중하게 행동하세요.', caution: '감정적 판단보다는 이성적 사고를 바탕으로 결정하시기 바랍니다.' };
  
  // 주제별 분류
  if (questionLower.includes('사랑') || questionLower.includes('연애') || questionLower.includes('결혼') || 
      cardsText.includes('연인') || cardsText.includes('컵')) {
    theme = 'love';
    themeData = cardCombinations.love;
  } else if (questionLower.includes('사업') || questionLower.includes('돈') || questionLower.includes('직업') ||
             cardsText.includes('펜타클') || cardsText.includes('완드')) {
    theme = 'business';
    themeData = cardCombinations.business;
  } else if (questionLower.includes('영적') || questionLower.includes('성장') || questionLower.includes('깨달음') ||
             cardsText.includes('은둔자') || cardsText.includes('별') || cardsText.includes('달')) {
    theme = 'spiritual';
    themeData = cardCombinations.spiritual;
  }

  // 카드 조합 해석
  const cardAnalysis = analyzeThreeCardCombination(cardNames);
  
  // 맞춤형 리딩 생성 (200-300자)
  const reading = `${userQuestion}에 대한 답변입니다. 

${cardNames[0]}은 현재 상황이 ${getCardMeaning(cardNames[0])}을 나타내고 있으며, ${cardNames[1]}은 ${getCardMeaning(cardNames[1])}라는 영향을 받고 있음을 보여줍니다. ${cardNames[2]}는 ${getCardMeaning(cardNames[2])}의 에너지를 통해 해결책을 제시합니다.

${cardAnalysis} ${themeData.advice}

**주의사항:** ${themeData.caution}

이 세 장의 카드가 함께 나타내는 메시지를 깊이 받아들이시면 원하시는 결과를 얻을 수 있을 것입니다.`;

  return reading;
}

// 카드 이름으로 간단한 의미 추출
function getCardMeaning(cardName: string): string {
  const meanings = {
    '바보': '새로운 시작과 모험',
    '마법사': '의지력과 창조력',
    '여제': '풍요로움과 창조성',
    '황제': '권위와 안정',
    '연인': '선택과 조화',
    '전차': '의지와 승리',
    '죽음': '변화와 재생',
    '악마': '유혹과 속박',
    '탑': '급작스런 변화',
    '별': '희망과 영감',
    '달': '직관과 무의식',
    '태양': '성공과 기쁨',
    '세계': '완성과 성취',
    '컵': '감정과 관계',
    '완드': '열정과 행동',
    '검': '사고와 갈등',
    '펜타클': '물질과 안정'
  };
  
  // 카드 이름에서 키워드 찾기
  for (const [key, value] of Object.entries(meanings)) {
    if (cardName.includes(key)) {
      return value;
    }
  }
  
  return '균형과 조화';
}

// 3장 카드 조합 분석
function analyzeThreeCardCombination(cardNames: string[]): string {
  const [card1, card2, card3] = cardNames;
  
  // 카드 조합별 특별한 의미
  const combinations = [
    {
      pattern: ['바보', '마법사', '세계'],
      meaning: '완전한 여정의 시작부터 완성까지를 나타내는 강력한 조합입니다.'
    },
    {
      pattern: ['연인', '컵', '태양'],
      meaning: '사랑에서 큰 성취와 행복을 얻을 수 있는 매우 긍정적인 조합입니다.'
    },
    {
      pattern: ['탑', '죽음', '별'],
      meaning: '큰 변화 후 새로운 희망을 찾게 되는 전환점의 조합입니다.'
    }
  ];
  
  // 패턴 매칭
  for (const combo of combinations) {
    if (combo.pattern.every(pattern => cardNames.some(name => name.includes(pattern)))) {
      return combo.meaning;
    }
  }
  
  return `${card1}, ${card2}, ${card3}의 조합은 과거-현재-미래의 흐름을 보여주며, 각 단계에서의 교훈을 통해 성장할 수 있음을 의미합니다.`;
}