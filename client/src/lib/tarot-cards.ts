import { TarotCard } from "@shared/schema";

// Original cat-themed cards
import theFoolImage from "@assets/the fool_1750392854135.png";
import theMagicianImage from "@assets/the magician_1750392854136.png";
import theHighPriestessImage from "@assets/the high priestess_1750392854136.png";
import theEmpressImage from "@assets/the empress_1750392854134.png";
import theEmperorImage from "@assets/the emperor_1750392854132.png";
import theHierophantImage from "@assets/the hierophat_1750392854135.png";
import theLoversImage from "@assets/The Lovers_1750395623252.png";
import theChariotImage from "@assets/The Chariot_1750395623251.png";
import theHermitImage from "@assets/the hermit_1750395623251.png";
import wheelOfFortuneImage from "@assets/wheel of fortune_1750395623256.png";
import justiceImage from "@assets/justice_1750395623250.png";
import theHangedManImage from "@assets/the manged man_1750395623252.png";
import deathImage from "@assets/death_1750395623250.png";
import temperanceImage from "@assets/temperance_1750395623250.png";
import theDevilImage from "@assets/the devil_1750395623251.png";
import theTowerImage from "@assets/the tower_1750395623255.png";
import theStarImage from "@assets/the star_1750395623253.png";
import theMoonImage from "@assets/the moon_1750395623252.png";
import theSunImage from "@assets/the sun_1750395623254.png";
import judgementImage from "@assets/the judgement_1750395623252.png";
import theWorldImage from "@assets/the world_1750395623255.png";
import strengthImage from "@assets/strength_1750396327737.png";

// New cat-themed cards
import chariotNew from "@assets/chariot_1750736827421.png";
import deathNew from "@assets/death_1750736827422.png";
import devilNew from "@assets/devil_1750736827423.png";
import emperorNew from "@assets/emperor_1750736827423.png";
import empressNew from "@assets/empress_1750736827424.png";
import foolNew from "@assets/fool_1750736827425.png";
import fool2New from "@assets/fool2_1750736827425.png";
import hangedManNew from "@assets/hanged man_1750736827425.png";
import hermitNew from "@assets/hermit_1750736827426.png";
import hierophantNew from "@assets/hierophant_1750736827426.png";
import highPriestessNew from "@assets/high priestess_1750736827427.png";
import judgementNew from "@assets/judgement_1750736827427.png";

// Latest batch of cat-themed cards
import loversNew from "@assets/lovers_1750737251587.png";
import lovers2New from "@assets/lovers2_1750737251588.png";
import magicianNew from "@assets/magician_1750737251588.png";
import moonNew from "@assets/moon_1750737251589.png";
import starNew from "@assets/star_1750737251589.png";
import star2New from "@assets/star2_1750737251589.png";
import sunNew from "@assets/sun_1750737251590.png";
import sun2New from "@assets/sun2_1750737251590.png";
import temperanceNew from "@assets/temperance_1750737251591.png";
import temperance2New from "@assets/temperance2_1750737251591.png";
import towerNew from "@assets/tower_1750737251592.png";
import wheelOfFortuneNew from "@assets/wheel of fortune_1750737251592.png";

// Third batch of cat-themed cards
import wheelOfFortune3 from "@assets/wheel of fortune_1750737413827.png";
import wheelOfFortune4 from "@assets/wheel of fortune2_1750737413828.png";
import world3 from "@assets/world_1750737413828.png";
import world4 from "@assets/world2_1750737413828.png";

// Minor Arcana - Cups Suit
import aceOfCups from "@assets/ace of cups_1750737581681.png";
import aceOfCups2 from "@assets/ace of cups1_1750737581681.png";
import twoOfCups from "@assets/two of cups_1750737581683.png";
import threeOfCups from "@assets/three of cups_1750737581683.png";
import fourOfCups from "@assets/four of cups_1750737581682.png";
import fiveOfCups from "@assets/five of cups_1750737581681.png";
import sixOfCups from "@assets/six of cups_1750737581683.png";
import sevenOfCups from "@assets/seven of cups_1750737581682.png";
import nineOfCups from "@assets/nine of cups_1750737581682.png";

// Card variations - each major arcana can have multiple visual representations
const CARD_VARIATIONS = {
  fool: [theFoolImage, foolNew, fool2New],
  magician: [theMagicianImage, magicianNew],
  highPriestess: [theHighPriestessImage, highPriestessNew],
  empress: [theEmpressImage, empressNew],
  emperor: [theEmperorImage, emperorNew],
  hierophant: [theHierophantImage, hierophantNew],
  lovers: [theLoversImage, loversNew, lovers2New],
  chariot: [theChariotImage, chariotNew],
  strength: [strengthImage],
  hermit: [theHermitImage, hermitNew],
  wheelOfFortune: [wheelOfFortuneImage, wheelOfFortuneNew, wheelOfFortune3, wheelOfFortune4],
  justice: [justiceImage],
  hangedMan: [theHangedManImage, hangedManNew],
  death: [deathImage, deathNew],
  temperance: [temperanceImage, temperanceNew, temperance2New],
  devil: [theDevilImage, devilNew],
  tower: [theTowerImage, towerNew],
  star: [theStarImage, starNew, star2New],
  moon: [theMoonImage, moonNew],
  sun: [theSunImage, sunNew, sun2New],
  judgement: [judgementImage, judgementNew],
  world: [theWorldImage, world3, world4],
  // Minor Arcana - Cups
  aceOfCups: [aceOfCups, aceOfCups2],
  twoOfCups: [twoOfCups],
  threeOfCups: [threeOfCups],
  fourOfCups: [fourOfCups],
  fiveOfCups: [fiveOfCups],
  sixOfCups: [sixOfCups],
  sevenOfCups: [sevenOfCups],
  nineOfCups: [nineOfCups]
};

// Function to randomly select a card variation
function getRandomCardImage(cardKey: keyof typeof CARD_VARIATIONS): string {
  const variations = CARD_VARIATIONS[cardKey];
  return variations[Math.floor(Math.random() * variations.length)];
}

export const TAROT_CARDS: TarotCard[] = [
  // Major Arcana - Cat themed with multiple variations
  {
    id: 0,
    name: "The Fool",
    nameKo: "바보",
    type: "major",
    uprightMeaning: "새로운 시작, 순수함, 모험",
    reversedMeaning: "경솔함, 무모함, 미숙함",
    uprightInterpretation: "새로운 시작과 모험의 기운이 강하게 나타나고 있습니다. 현재 당신은 새로운 도전을 앞두고 있으며, 순수한 마음으로 미지의 길을 걸어갈 준비가 되어 있는 상태입니다.",
    reversedInterpretation: "신중함이 부족하여 실수를 범할 가능성이 있습니다. 너무 성급하게 행동하지 말고 충분한 준비와 계획을 세운 후 행동하는 것이 좋겠습니다.",
    keywords: ["새로운 시작", "순수함", "모험", "자유", "무한한 가능성"],
    imageUrl: getRandomCardImage('fool')
  },
  {
    id: 1,
    name: "The Magician",
    nameKo: "마법사",
    type: "major",
    uprightMeaning: "의지력, 집중력, 창조력",
    reversedMeaning: "의지 부족, 조작, 속임수",
    uprightInterpretation: "강력한 의지력과 집중력으로 목표를 달성할 수 있는 시기입니다. 당신에게는 원하는 것을 현실로 만들어낼 수 있는 능력과 자원이 충분히 갖추어져 있습니다.",
    reversedInterpretation: "의지력이 분산되거나 목적을 위해 부정직한 방법을 사용할 위험이 있습니다. 진정한 목표에 집중하고 정직한 방법으로 접근하세요.",
    keywords: ["의지력", "집중력", "창조", "현실화", "능력"],
    imageUrl: getRandomCardImage('magician')
  },
  {
    id: 2,
    name: "The High Priestess",
    nameKo: "여교황",
    type: "major",
    uprightMeaning: "직감, 내면의 지혜, 신비",
    reversedMeaning: "직감 무시, 비밀, 내면의 혼란",
    uprightInterpretation: "내면의 목소리에 귀를 기울이고 직감을 믿어야 할 때입니다. 겉으로 드러나지 않은 진실과 숨겨진 지혜를 발견할 수 있는 시기입니다.",
    reversedInterpretation: "직감을 무시하거나 내면의 혼란으로 인해 올바른 판단을 내리기 어려운 상황입니다. 마음을 차분히 가라앉히고 내면의 소리에 집중하세요.",
    keywords: ["직감", "내면의 지혜", "신비", "잠재의식", "영성"],
    imageUrl: getRandomCardImage('highPriestess')
  },
  {
    id: 3,
    name: "The Empress",
    nameKo: "황후",
    type: "major",
    uprightMeaning: "풍요로움, 창조성, 모성",
    reversedMeaning: "창조성 부족, 과잉보호, 의존",
    uprightInterpretation: "풍요롭고 창조적인 에너지가 흐르는 시기입니다. 새로운 아이디어나 프로젝트가 성공적으로 결실을 맺을 가능성이 높습니다.",
    reversedInterpretation: "창조적 에너지가 막히거나 과도한 보호본능으로 인해 성장이 저해될 수 있습니다. 균형을 찾고 독립성을 키우는 것이 중요합니다.",
    keywords: ["풍요", "창조성", "모성", "번영", "자연"],
    imageUrl: getRandomCardImage('empress')
  },
  {
    id: 4,
    name: "The Emperor",
    nameKo: "황제",
    type: "major",
    uprightMeaning: "권위, 리더십, 안정성",
    reversedMeaning: "독재, 경직성, 권위 남용",
    uprightInterpretation: "강력한 리더십과 안정된 기반을 바탕으로 목표를 달성할 수 있는 시기입니다. 체계적이고 논리적인 접근이 성공의 열쇠가 될 것입니다.",
    reversedInterpretation: "과도한 통제욕이나 경직된 사고방식이 문제를 일으킬 수 있습니다. 유연성을 갖고 다른 사람의 의견도 수용하는 자세가 필요합니다.",
    keywords: ["권위", "리더십", "안정성", "통제", "구조"],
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
    keywords: ["전통", "교육", "영적 지도", "제도", "규범"],
    imageUrl: getRandomCardImage('hierophant')
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "연인",
    type: "major",
    uprightMeaning: "사랑, 선택, 조화",
    reversedMeaning: "불화, 잘못된 선택, 관계 문제",
    uprightInterpretation: "중요한 선택의 순간이 다가오고 있습니다. 사랑과 관계에서 긍정적인 발전이 예상되며, 마음의 조화를 이룰 수 있을 것입니다.",
    reversedInterpretation: "관계에서 갈등이나 어려움을 겪을 수 있습니다. 잘못된 선택을 하지 않도록 신중하게 생각하고 감정보다는 이성적 판단이 필요합니다.",
    keywords: ["사랑", "선택", "조화", "관계", "결합"],
    imageUrl: getRandomCardImage('lovers')
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    type: "major",
    uprightMeaning: "승리, 의지력, 자제력",
    reversedMeaning: "패배, 방향성 상실, 무질서",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 나아갈 수 있는 시기입니다. 장애물이 있더라도 끝까지 포기하지 않으면 승리를 거둘 수 있을 것입니다.",
    reversedInterpretation: "방향성을 잃거나 자제력이 부족하여 목표 달성이 어려울 수 있습니다. 다시 한 번 목표를 점검하고 계획을 재정비하는 것이 필요합니다.",
    keywords: ["승리", "의지력", "자제력", "전진", "성공"],
    imageUrl: getRandomCardImage('chariot')
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    type: "major",
    uprightMeaning: "내면의 힘, 용기, 인내",
    reversedMeaning: "약함, 자제력 부족, 두려움",
    uprightInterpretation: "내면의 힘과 용기로 어려운 상황을 극복할 수 있습니다. 인내심을 갖고 꾸준히 노력한다면 원하는 결과를 얻을 수 있을 것입니다.",
    reversedInterpretation: "자신감이 부족하거나 두려움에 사로잡혀 제대로 된 행동을 취하지 못할 수 있습니다. 내면의 힘을 믿고 용기를 내어 보세요.",
    keywords: ["내면의 힘", "용기", "인내", "자제력", "극복"],
    imageUrl: getRandomCardImage('strength')
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    type: "major",
    uprightMeaning: "내적 탐구, 지혜, 고독",
    reversedMeaning: "고립, 거부, 내적 혼란",
    uprightInterpretation: "자신을 돌아보고 내면의 지혜를 찾는 시간이 필요합니다. 혼자만의 시간을 통해 진정한 자아를 발견하고 올바른 길을 찾을 수 있을 것입니다.",
    reversedInterpretation: "지나친 고립이나 내적 혼란으로 인해 올바른 방향을 찾지 못하고 있습니다. 다른 사람의 도움을 받거나 새로운 시각이 필요합니다.",
    keywords: ["내적 탐구", "지혜", "고독", "성찰", "깨달음"],
    imageUrl: getRandomCardImage('hermit')
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 바퀴",
    type: "major",
    uprightMeaning: "운명, 변화, 행운",
    reversedMeaning: "불운, 저항, 악순환",
    uprightInterpretation: "긍정적인 변화와 행운이 찾아올 것입니다. 운명의 흐름에 순응하며 새로운 기회를 잡을 준비를 하세요.",
    reversedInterpretation: "예상치 못한 변화나 불운이 닥칠 수 있습니다. 하지만 이는 일시적인 것이니 인내하며 기다리는 자세가 필요합니다.",
    keywords: ["운명", "변화", "행운", "순환", "기회"],
    imageUrl: getRandomCardImage('wheelOfFortune')
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    type: "major",
    uprightMeaning: "정의, 균형, 공정성",
    reversedMeaning: "불공정, 편견, 불균형",
    uprightInterpretation: "공정하고 균형 잡힌 판단이 중요한 시기입니다. 진실이 밝혀지고 정의로운 결과를 얻을 수 있을 것입니다.",
    reversedInterpretation: "불공정한 대우를 받거나 편견에 사로잡혀 올바른 판단을 내리지 못할 수 있습니다. 객관적인 시각을 유지하려 노력하세요.",
    keywords: ["정의", "균형", "공정성", "진실", "판단"],
    imageUrl: getRandomCardImage('justice')
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 사람",
    type: "major",
    uprightMeaning: "희생, 새로운 관점, 정지",
    reversedMeaning: "무의미한 희생, 지연, 저항",
    uprightInterpretation: "잠시 멈춰서 상황을 다른 관점에서 바라볼 필요가 있습니다. 작은 희생이 큰 깨달음과 성장을 가져다줄 것입니다.",
    reversedInterpretation: "불필요한 지연이나 무의미한 희생을 하고 있을 수 있습니다. 현재 상황에서 벗어나 적극적인 행동을 취할 때입니다.",
    keywords: ["희생", "새로운 관점", "정지", "깨달음", "수용"],
    imageUrl: getRandomCardImage('hangedMan')
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    type: "major",
    uprightMeaning: "변화, 끝과 시작, 재생",
    reversedMeaning: "변화 저항, 정체, 두려움",
    uprightInterpretation: "중요한 변화의 시기가 다가오고 있습니다. 기존의 것이 끝나고 새로운 시작이 기다리고 있으니 변화를 두려워하지 마세요.",
    reversedInterpretation: "변화를 거부하거나 두려워하여 성장의 기회를 놓치고 있습니다. 변화는 자연스러운 것임을 받아들이고 새로운 가능성에 열린 마음을 가지세요.",
    keywords: ["변화", "끝과 시작", "재생", "변혁", "새로운 삶"],
    imageUrl: getRandomCardImage('death')
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    type: "major",
    uprightMeaning: "절제, 조화, 균형",
    reversedMeaning: "불균형, 과잉, 부조화",
    uprightInterpretation: "절제와 균형이 중요한 시기입니다. 극단적인 선택보다는 중도의 길을 택하고 조화로운 해결책을 찾으세요.",
    reversedInterpretation: "균형을 잃고 극단적인 행동을 할 위험이 있습니다. 감정을 조절하고 안정을 찾기 위해 노력하세요.",
    keywords: ["절제", "조화", "균형", "중도", "통합"],
    imageUrl: getRandomCardImage('temperance')
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    type: "major",
    uprightMeaning: "유혹, 속박, 물질주의",
    reversedMeaning: "해방, 깨달음, 자유",
    uprightInterpretation: "물질적 욕망이나 유혹에 빠져 있을 수 있습니다. 진정으로 중요한 것이 무엇인지 되돌아보고 균형을 찾으세요.",
    reversedInterpretation: "기존의 속박에서 벗어나 자유를 찾을 수 있는 시기입니다. 자신을 제한하던 것들을 극복하고 새로운 가능성을 발견하세요.",
    keywords: ["유혹", "속박", "물질주의", "중독", "제약"],
    imageUrl: getRandomCardImage('devil')
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    type: "major",
    uprightMeaning: "파괴, 급변, 깨달음",
    reversedMeaning: "내적 변화, 회피, 지연된 변화",
    uprightInterpretation: "예상치 못한 급격한 변화가 일어날 수 있습니다. 이는 새로운 시작을 위한 필수적인 과정이니 받아들이고 적응하세요.",
    reversedInterpretation: "급격한 변화에 대한 두려움이 당신의 발목을 잡고 있습니다. 기존의 안전한 틀을 벗어나는 것에 대한 저항감이 새로운 기회를 놓치게 만들 수 있습니다.",
    keywords: ["파괴", "급변", "깨달음", "충격", "해방"],
    imageUrl: getRandomCardImage('tower')
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    type: "major",
    uprightMeaning: "희망, 영감, 평온",
    reversedMeaning: "절망, 실망, 방향성 상실",
    uprightInterpretation: "희망을 잃지 마십시오. 어둠 속에서도 별빛이 길을 밝혀줄 것입니다. 내면의 직감을 믿고 꾸준히 노력한다면 원하는 목표에 도달할 수 있을 것입니다.",
    reversedInterpretation: "희망을 잃고 절망감에 빠져 있을 수 있습니다. 하지만 이는 일시적인 것이니 다시 희망을 찾고 긍정적인 마음가짐을 가지세요.",
    keywords: ["희망", "영감", "평온", "치유", "신뢰"],
    imageUrl: getRandomCardImage('star')
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    type: "major",
    uprightMeaning: "환상, 직감, 무의식",
    reversedMeaning: "진실 발견, 명확성, 현실 인식",
    uprightInterpretation: "불분명하고 애매한 상황에 처해 있을 수 있습니다. 직감을 믿되 감정에 휩쓸리지 않도록 주의하세요.",
    reversedInterpretation: "숨겨진 진실이 드러나거나 혼란스러웠던 상황이 명확해질 것입니다. 현실을 직시하고 객관적인 판단을 내리세요.",
    keywords: ["환상", "직감", "무의식", "혼란", "신비"],
    imageUrl: getRandomCardImage('moon')
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    type: "major",
    uprightMeaning: "성공, 기쁨, 생명력",
    reversedMeaning: "지연된 성공, 과도한 자신감, 실망",
    uprightInterpretation: "밝고 긍정적인 결과가 기다리고 있습니다. 현재의 노력과 인내심이 결실을 맺어 큰 성공과 행복을 가져다줄 것입니다.",
    reversedInterpretation: "성공이 지연되거나 과도한 자신감으로 인해 실수를 범할 수 있습니다. 겸손함을 잃지 않고 꾸준히 노력하세요.",
    keywords: ["성공", "기쁨", "생명력", "활력", "낙관"],
    imageUrl: getRandomCardImage('sun')
  },
  {
    id: 20,
    name: "Judgement",
    nameKo: "심판",
    type: "major",
    uprightMeaning: "심판, 부활, 깨달음",
    reversedMeaning: "자기 비판, 회피, 두려움",
    uprightInterpretation: "과거를 돌아보고 새로운 시작을 준비할 시간입니다. 자신의 행동에 대한 책임을 지고 더 나은 미래를 위해 변화하세요.",
    reversedInterpretation: "과도한 자기 비판이나 과거에 대한 죄책감이 앞으로 나아가는 것을 방해하고 있습니다. 자신을 용서하고 새로운 기회를 받아들이세요.",
    keywords: ["심판", "부활", "깨달음", "재생", "각성"],
    imageUrl: getRandomCardImage('judgement')
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    type: "major",
    uprightMeaning: "완성, 성취, 총합",
    reversedMeaning: "미완성, 지연, 목표 상실",
    uprightInterpretation: "모든 것이 완성되고 성취되는 시기입니다. 장기간의 노력이 결실을 맺어 원하던 목표를 달성할 수 있을 것입니다.",
    reversedInterpretation: "목표 달성이 지연되거나 미완성 상태에 머물 수 있습니다. 마지막까지 포기하지 말고 끝까지 완주하려는 의지가 필요합니다.",
    keywords: ["완성", "성취", "총합", "성공", "달성"],
    imageUrl: getRandomCardImage('world')
  },

  // Minor Arcana - Cups Suit (물의 원소, 감정, 관계, 직감)
  {
    id: 22,
    name: "Ace of Cups",
    nameKo: "컵의 에이스",
    suit: "cups",
    type: "minor",
    uprightMeaning: "새로운 사랑, 감정적 시작, 영적 깨달음",
    reversedMeaning: "감정적 막힘, 실망, 내적 공허",
    uprightInterpretation: "새로운 감정적 시작이나 사랑의 기회가 찾아올 것입니다. 마음을 열고 받아들일 준비를 하세요.",
    reversedInterpretation: "감정적으로 막히거나 실망스러운 상황에 처해 있을 수 있습니다. 내면을 돌아보고 치유가 필요합니다.",
    keywords: ["새로운 사랑", "감정", "직감", "영성", "시작"],
    imageUrl: getRandomCardImage('aceOfCups')
  },
  {
    id: 23,
    name: "Two of Cups",
    nameKo: "컵의 2",
    suit: "cups",
    type: "minor",
    uprightMeaning: "파트너십, 상호 사랑, 조화",
    reversedMeaning: "불화, 관계 문제, 불균형",
    uprightInterpretation: "서로를 이해하고 존중하는 아름다운 관계가 형성될 것입니다. 상호 조화와 균형이 중요합니다.",
    reversedInterpretation: "관계에서 불화나 오해가 생길 수 있습니다. 소통을 통해 문제를 해결하려 노력하세요.",
    keywords: ["파트너십", "사랑", "조화", "협력", "균형"],
    imageUrl: getRandomCardImage('twoOfCups')
  },
  {
    id: 24,
    name: "Three of Cups",
    nameKo: "컵의 3",
    suit: "cups",
    type: "minor",
    uprightMeaning: "축하, 우정, 공동체, 즐거움",
    reversedMeaning: "사회적 갈등, 고립, 과도한 즐거움",
    uprightInterpretation: "친구들과의 즐거운 시간이나 축하할 일이 생길 것입니다. 사회적 관계에서 기쁨을 찾을 수 있습니다.",
    reversedInterpretation: "사회적 관계에서 문제가 생기거나 과도한 즐거움으로 인한 후유증이 있을 수 있습니다.",
    keywords: ["축하", "우정", "사교", "기쁨", "공동체"],
    imageUrl: getRandomCardImage('threeOfCups')
  },
  {
    id: 25,
    name: "Four of Cups",
    nameKo: "컵의 4",
    suit: "cups",
    type: "minor",
    uprightMeaning: "무관심, 지루함, 명상, 재평가",
    reversedMeaning: "새로운 기회, 동기 회복, 관심",
    uprightInterpretation: "현재 상황에 만족하지 못하거나 무언가 부족함을 느끼고 있습니다. 내면을 성찰할 시간이 필요합니다.",
    reversedInterpretation: "새로운 기회에 관심을 갖게 되거나 잃었던 동기를 되찾을 수 있습니다.",
    keywords: ["무관심", "성찰", "재평가", "명상", "불만족"],
    imageUrl: getRandomCardImage('fourOfCups')
  },
  {
    id: 26,
    name: "Five of Cups",
    nameKo: "컵의 5",
    suit: "cups",
    type: "minor",
    uprightMeaning: "상실, 슬픔, 후회, 실망",
    reversedMeaning: "회복, 용서, 새로운 희망",
    uprightInterpretation: "상실이나 실망으로 인한 슬픔을 겪고 있지만, 아직 남아있는 것들에 집중할 필요가 있습니다.",
    reversedInterpretation: "슬픔에서 벗어나 새로운 희망을 찾을 수 있는 시기입니다. 회복과 치유가 시작됩니다.",
    keywords: ["상실", "슬픔", "후회", "실망", "치유"],
    imageUrl: getRandomCardImage('fiveOfCups')
  },
  {
    id: 27,
    name: "Six of Cups",
    nameKo: "컵의 6",
    suit: "cups",
    type: "minor",
    uprightMeaning: "향수, 어린 시절, 순수함, 과거",
    reversedMeaning: "과거에 얽매임, 미래 지향, 성숙",
    uprightInterpretation: "과거의 좋은 기억이나 어린 시절의 순수함이 현재에 도움이 될 것입니다. 친구와의 재회도 가능합니다.",
    reversedInterpretation: "과거에 너무 얽매이지 말고 미래를 향해 나아갈 때입니다. 성숙한 관점이 필요합니다.",
    keywords: ["향수", "어린시절", "순수", "과거", "기억"],
    imageUrl: getRandomCardImage('sixOfCups')
  },
  {
    id: 28,
    name: "Seven of Cups",
    nameKo: "컵의 7",
    suit: "cups",
    type: "minor",
    uprightMeaning: "환상, 선택, 혼란, 꿈",
    reversedMeaning: "명확성, 결정, 현실성, 집중",
    uprightInterpretation: "너무 많은 선택지로 인해 혼란스러울 수 있습니다. 현실적으로 가능한 것들을 구분해야 합니다.",
    reversedInterpretation: "혼란스러웠던 상황이 명확해지고 올바른 선택을 할 수 있게 됩니다.",
    keywords: ["환상", "선택", "혼란", "꿈", "가능성"],
    imageUrl: getRandomCardImage('sevenOfCups')
  },
  {
    id: 29,
    name: "Nine of Cups",
    nameKo: "컵의 9",
    suit: "cups",
    type: "minor",
    uprightMeaning: "만족, 소원 성취, 행복, 성공",
    reversedMeaning: "자만, 과욕, 불만족, 물질주의",
    uprightInterpretation: "소원이 이루어지고 감정적으로 만족스러운 시기입니다. 현재의 행복을 충분히 누리세요.",
    reversedInterpretation: "겉으로는 만족스러워 보이지만 내면의 공허함이나 과욕으로 인한 문제가 있을 수 있습니다.",
    keywords: ["만족", "소원성취", "행복", "성공", "감사"],
    imageUrl: getRandomCardImage('nineOfCups')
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
  return 'upright'; // 항상 정방향으로 설정
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
  return position === 'upright' ? card.uprightInterpretation : card.reversedInterpretation;
}

// sw 타로마스터 스타일의 타로 해석
export function generateOverallReading(cards: any[]): string {
  const cardNames = cards.map(c => c.nameKo);
  const cardMeanings = cards.map(c => c.uprightMeaning);
  
  // 카드별 위치 의미 (sw타로마스터 스타일)
  const positions = ["현재 상황", "장애물/시련", "조언/지혜", "미래 결과"];
  
  // sw타로마스터식 해석 시작
  let analysis = `💫 **sw타로마스터 스타일 해석** 💫\n\n`;
  
  // 1. 현재 상황 - 심층 분석
  analysis += `**1️⃣ ${positions[0]} - ${cardNames[0]}**\n`;
  analysis += `지금 이 순간, 당신은 "${cardMeanings[0]}"의 강력한 에너지 속에 있습니다. `;
  analysis += getSwTarotMasterStyleInterpretation(cards[0], 0);
  analysis += `\n\n`;
  
  // 2. 장애물/시련 - 근본 원인 파악
  analysis += `**2️⃣ ${positions[1]} - ${cardNames[1]}**\n`;
  analysis += `앞길을 가로막는 진짜 이유는 "${cardMeanings[1]}"입니다. `;
  analysis += `하지만 잘 들어보세요. 이것은 단순한 장애물이 아니라 당신을 더 높은 차원으로 이끌기 위한 우주의 시험입니다. `;
  analysis += getSwTarotMasterStyleInterpretation(cards[1], 1);
  analysis += `\n\n`;
  
  // 3. 조언/지혜 - 구체적 실천 방안
  analysis += `**3️⃣ ${positions[2]} - ${cardNames[2]}**\n`;
  analysis += `타로카드가 당신에게 전하는 핵심 메시지는 "${cardMeanings[2]}"를 실천하라는 것입니다. `;
  analysis += `이것은 단순한 조언이 아니라 당신의 인생을 바꿀 수 있는 황금열쇠입니다. `;
  analysis += getSwTarotMasterStyleInterpretation(cards[2], 2);
  analysis += `\n\n`;
  
  // 4. 미래 결과 - 확신에 찬 예언
  analysis += `**4️⃣ ${positions[3]} - ${cardNames[3]}**\n`;
  analysis += `조언을 따른다면 당신의 미래는 "${cardMeanings[3]}"로 가득할 것입니다. `;
  analysis += `이것은 희망사항이 아니라 타로카드가 보여주는 확실한 미래입니다. `;
  analysis += getSwTarotMasterStyleInterpretation(cards[3], 3);
  analysis += `\n\n`;
  
  // sw타로마스터식 종합 메시지
  analysis += `**🎯 sw타로마스터의 종합 메시지**\n\n`;
  
  // 카드 조합 분석
  const cardCombination = analyzeCardCombination(cards);
  analysis += cardCombination;
  
  // 실천 가이드
  analysis += `\n**📋 구체적 실천 가이드**\n`;
  analysis += `1. 오늘부터 3일간: ${getActionAdvice(cards[2], "immediate")}\n`;
  analysis += `2. 이번 주 중점사항: ${getActionAdvice(cards[1], "weekly")}\n`;
  analysis += `3. 한 달 후 목표: ${getActionAdvice(cards[3], "monthly")}\n\n`;
  
  // 마무리 메시지 (sw타로마스터 스타일)
  analysis += `**💎 sw타로마스터의 마지막 조언**\n`;
  analysis += `타로카드는 거짓말을 하지 않습니다. 지금 이 해석을 받은 것도 우연이 아닙니다. `;
  analysis += `당신의 영혼이 진정으로 원하는 답을 이미 알고 있었기에 이 자리에 온 것입니다. `;
  analysis += `믿음을 가지고 한 걸음씩 실천해 나가세요. 우주는 당신의 편입니다.`;
  
  return analysis;
}

// sw타로마스터 스타일 개별 카드 해석
function getSwTarotMasterStyleInterpretation(card: any, position: number): string {
  const interpretations = {
    0: [ // 현재 상황
      `이 카드가 나온 것은 당신이 지금 정말 중요한 시기에 있다는 뜻입니다.`,
      `현재 상황을 정확히 파악하는 것이 모든 변화의 시작점입니다.`,
      `지금 이 순간의 에너지를 올바르게 활용한다면 큰 전환점이 될 것입니다.`
    ],
    1: [ // 장애물
      `이 문제의 핵심을 이해해야 진정한 해결책을 찾을 수 있습니다.`,
      `겉으로 보이는 것과 실제 원인은 다를 수 있습니다. 더 깊이 들여다보세요.`,
      `이 시련을 통해 당신은 더 강해지고 지혜로워질 것입니다.`
    ],
    2: [ // 조언
      `이것을 실천하는 순간 모든 것이 달라지기 시작할 것입니다.`,
      `타로카드의 조언은 항상 실현 가능하고 구체적입니다.`,
      `작은 실천이 큰 변화를 만들어냅니다. 오늘부터 시작하세요.`
    ],
    3: [ // 미래
      `이 결과를 확신을 가지고 받아들이세요.`,
      `타로카드가 보여주는 미래는 당신의 선택에 따라 현실이 됩니다.`,
      `긍정적인 마음가짐으로 그 미래를 향해 나아가세요.`
    ]
  };
  
  const positionAdvice = interpretations[position];
  const randomAdvice = positionAdvice[Math.floor(Math.random() * positionAdvice.length)];
  
  return `${card.uprightInterpretation} ${randomAdvice}`;
}

// 카드 조합 분석 (sw타로마스터 스타일)
function analyzeCardCombination(cards: any[]): string {
  const majorArcanaCount = cards.filter(c => c.type === 'major').length;
  const keywords = cards.flatMap(c => c.keywords);
  
  let combination = `이번 리딩에서 메이저 아르카나가 ${majorArcanaCount}장 나왔습니다. `;
  
  if (majorArcanaCount >= 3) {
    combination += `이는 매우 강력한 운명적 에너지를 의미합니다. 당신의 인생에 큰 변화와 성장이 예정되어 있습니다. `;
  } else if (majorArcanaCount >= 1) {
    combination += `운명의 흐름이 당신을 특별한 방향으로 이끌고 있습니다. `;
  }
  
  // 키워드 기반 조합 분석
  if (keywords.includes("새로운 시작") && keywords.includes("성공")) {
    combination += `새로운 시작과 성공의 조합이 나타났습니다. 과감한 도전이 큰 성과로 이어질 것입니다. `;
  }
  
  if (keywords.includes("사랑") && keywords.includes("조화")) {
    combination += `사랑과 조화의 에너지가 강하게 흐르고 있어 인간관계에서 큰 발전이 있을 것입니다. `;
  }
  
  return combination;
}

// 구체적 실천 조언 생성
function getActionAdvice(card: any, timeframe: string): string {
  const immediate = [
    `${card.nameKo}의 에너지를 느끼며 명상하는 시간을 가지세요`,
    `자신의 마음을 정리하고 목표를 명확히 하세요`,
    `긍정적인 생각으로 하루를 시작하세요`
  ];
  
  const weekly = [
    `${card.nameKo}가 상징하는 가치를 일상에서 실천하세요`,
    `주변 사람들과의 관계를 돌아보고 개선하세요`,
    `새로운 도전을 위한 구체적인 계획을 세우세요`
  ];
  
  const monthly = [
    `${card.nameKo}의 의미를 완전히 체화하여 삶의 변화를 이루세요`,
    `설정한 목표를 향해 꾸준히 노력하여 성과를 확인하세요`,
    `더 큰 꿈을 향한 다음 단계를 준비하세요`
  ];
  
  const adviceMap = { immediate, weekly, monthly };
  const adviceList = adviceMap[timeframe];
  return adviceList[Math.floor(Math.random() * adviceList.length)];
}
