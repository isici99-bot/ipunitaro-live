import { TarotCard } from "@shared/schema";

export const TAROT_CARDS: TarotCard[] = [
  // Major Arcana
  {
    id: 0,
    name: "The Fool",
    nameKo: "더 풀",
    type: "major",
    uprightMeaning: "새로운 시작, 순수함, 모험",
    reversedMeaning: "경솔함, 무모함, 미숙함",
    uprightInterpretation: "새로운 시작과 모험의 기운이 강하게 나타나고 있습니다. 현재 당신은 새로운 도전을 앞두고 있으며, 순수한 마음으로 미지의 길을 걸어갈 준비가 되어 있는 상태입니다.",
    reversedInterpretation: "신중함이 부족하여 실수를 범할 가능성이 있습니다. 너무 성급하게 행동하지 말고 충분한 준비와 계획을 세운 후 행동하는 것이 좋겠습니다.",
    keywords: ["새로운 시작", "순수함", "모험", "자유", "무한한 가능성"],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 1,
    name: "The Magician",
    nameKo: "더 매지션",
    type: "major",
    uprightMeaning: "의지력, 집중력, 창조력",
    reversedMeaning: "의지 부족, 조작, 속임수",
    uprightInterpretation: "강력한 의지력과 집중력으로 목표를 달성할 수 있는 시기입니다. 당신에게는 원하는 것을 현실로 만들어낼 수 있는 능력과 자원이 충분히 갖추어져 있습니다.",
    reversedInterpretation: "의지력이 분산되거나 목적을 위해 부정직한 방법을 사용할 위험이 있습니다. 진정한 목표에 집중하고 정직한 방법으로 접근하세요.",
    keywords: ["의지력", "집중력", "창조", "현실화", "능력"],
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 2,
    name: "The High Priestess",
    nameKo: "더 하이 프리스티스",
    type: "major",
    uprightMeaning: "직감, 내면의 지혜, 신비",
    reversedMeaning: "직감 무시, 비밀, 내면의 혼란",
    uprightInterpretation: "내면의 목소리에 귀를 기울이고 직감을 믿어야 할 때입니다. 겉으로 드러나지 않은 진실과 숨겨진 지혜를 발견할 수 있는 시기입니다.",
    reversedInterpretation: "직감을 무시하거나 내면의 혼란으로 인해 올바른 판단을 내리기 어려운 상황입니다. 마음을 차분히 가라앉히고 내면의 소리에 집중하세요.",
    keywords: ["직감", "내면의 지혜", "신비", "잠재의식", "영성"],
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 3,
    name: "The Empress",
    nameKo: "더 엠프레스",
    type: "major",
    uprightMeaning: "풍요로움, 창조성, 모성",
    reversedMeaning: "창조성 부족, 과잉보호, 의존",
    uprightInterpretation: "풍요롭고 창조적인 에너지가 흐르는 시기입니다. 새로운 아이디어나 프로젝트가 성공적으로 결실을 맺을 가능성이 높습니다.",
    reversedInterpretation: "창조적 에너지가 막히거나 과도한 보호본능으로 인해 성장이 저해될 수 있습니다. 균형을 찾고 독립성을 키우는 것이 중요합니다.",
    keywords: ["풍요", "창조성", "모성", "번영", "자연"],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 4,
    name: "The Emperor",
    nameKo: "더 엠퍼러",
    type: "major",
    uprightMeaning: "권위, 리더십, 안정성",
    reversedMeaning: "독재, 경직성, 권위 남용",
    uprightInterpretation: "강력한 리더십과 안정된 기반을 바탕으로 목표를 달성할 수 있는 시기입니다. 체계적이고 논리적인 접근이 성공의 열쇠가 될 것입니다.",
    reversedInterpretation: "과도한 통제욕이나 경직된 사고방식이 문제를 일으킬 수 있습니다. 유연성을 갖고 다른 사람의 의견도 수용하는 자세가 필요합니다.",
    keywords: ["권위", "리더십", "안정성", "통제", "구조"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "더 하이어로펀트",
    type: "major",
    uprightMeaning: "전통, 교육, 영적 지도",
    reversedMeaning: "반항, 비순응, 독단",
    uprightInterpretation: "전통적인 방법과 기존의 시스템을 따르는 것이 도움이 될 것입니다. 멘토나 선배의 조언을 구하거나 정해진 규칙을 따르는 것이 현명합니다.",
    reversedInterpretation: "기존의 방식에 의문을 제기하거나 새로운 길을 찾고자 하는 욕구가 강합니다. 변화를 두려워하지 말고 자신만의 길을 개척하세요.",
    keywords: ["전통", "교육", "영적 지도", "제도", "규범"],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "더 러버스",
    type: "major",
    uprightMeaning: "사랑, 선택, 조화",
    reversedMeaning: "불화, 잘못된 선택, 관계 문제",
    uprightInterpretation: "중요한 선택의 순간이 다가오고 있습니다. 사랑과 관계에서 긍정적인 발전이 예상되며, 마음의 조화를 이룰 수 있을 것입니다.",
    reversedInterpretation: "관계에서 갈등이나 어려움을 겪을 수 있습니다. 잘못된 선택을 하지 않도록 신중하게 생각하고 감정보다는 이성적 판단이 필요합니다.",
    keywords: ["사랑", "선택", "조화", "관계", "결합"],
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "더 채리엇",
    type: "major",
    uprightMeaning: "승리, 의지력, 자제력",
    reversedMeaning: "패배, 방향성 상실, 무질서",
    uprightInterpretation: "강한 의지력과 결단력으로 목표를 향해 나아갈 수 있는 시기입니다. 장애물이 있더라도 끝까지 포기하지 않으면 승리를 거둘 수 있을 것입니다.",
    reversedInterpretation: "방향성을 잃거나 자제력이 부족하여 목표 달성이 어려울 수 있습니다. 다시 한 번 목표를 점검하고 계획을 재정비하는 것이 필요합니다.",
    keywords: ["승리", "의지력", "자제력", "전진", "성공"],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "스트렝스",
    type: "major",
    uprightMeaning: "내면의 힘, 용기, 인내",
    reversedMeaning: "약함, 자제력 부족, 두려움",
    uprightInterpretation: "내면의 힘과 용기로 어려운 상황을 극복할 수 있습니다. 인내심을 갖고 꾸준히 노력한다면 원하는 결과를 얻을 수 있을 것입니다.",
    reversedInterpretation: "자신감이 부족하거나 두려움에 사로잡혀 제대로 된 행동을 취하지 못할 수 있습니다. 내면의 힘을 믿고 용기를 내어 보세요.",
    keywords: ["내면의 힘", "용기", "인내", "자제력", "극복"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "더 허밋",
    type: "major",
    uprightMeaning: "내적 탐구, 지혜, 고독",
    reversedMeaning: "고립, 거부, 내적 혼란",
    uprightInterpretation: "자신을 돌아보고 내면의 지혜를 찾는 시간이 필요합니다. 혼자만의 시간을 통해 진정한 자아를 발견하고 올바른 길을 찾을 수 있을 것입니다.",
    reversedInterpretation: "지나친 고립이나 내적 혼란으로 인해 올바른 방향을 찾지 못하고 있습니다. 다른 사람의 도움을 받거나 새로운 시각이 필요합니다.",
    keywords: ["내적 탐구", "지혜", "고독", "성찰", "깨달음"],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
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
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "저스티스",
    type: "major",
    uprightMeaning: "정의, 균형, 공정성",
    reversedMeaning: "불공정, 편견, 불균형",
    uprightInterpretation: "공정하고 균형 잡힌 판단이 중요한 시기입니다. 진실이 밝혀지고 정의로운 결과를 얻을 수 있을 것입니다.",
    reversedInterpretation: "불공정한 대우를 받거나 편견에 사로잡혀 올바른 판단을 내리지 못할 수 있습니다. 객관적인 시각을 유지하려 노력하세요.",
    keywords: ["정의", "균형", "공정성", "진실", "판단"],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "더 행드 맨",
    type: "major",
    uprightMeaning: "희생, 새로운 관점, 정지",
    reversedMeaning: "무의미한 희생, 지연, 저항",
    uprightInterpretation: "잠시 멈춰서 상황을 다른 관점에서 바라볼 필요가 있습니다. 작은 희생이 큰 깨달음과 성장을 가져다줄 것입니다.",
    reversedInterpretation: "불필요한 지연이나 무의미한 희생을 하고 있을 수 있습니다. 현재 상황에서 벗어나 적극적인 행동을 취할 때입니다.",
    keywords: ["희생", "새로운 관점", "정지", "깨달음", "수용"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 13,
    name: "Death",
    nameKo: "데스",
    type: "major",
    uprightMeaning: "변화, 끝과 시작, 재생",
    reversedMeaning: "변화 저항, 정체, 두려움",
    uprightInterpretation: "중요한 변화의 시기가 다가오고 있습니다. 기존의 것이 끝나고 새로운 시작이 기다리고 있으니 변화를 두려워하지 마세요.",
    reversedInterpretation: "변화를 거부하거나 두려워하여 성장의 기회를 놓치고 있습니다. 변화는 자연스러운 것임을 받아들이고 새로운 가능성에 열린 마음을 가지세요.",
    keywords: ["변화", "끝과 시작", "재생", "변혁", "새로운 삶"],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "템퍼런스",
    type: "major",
    uprightMeaning: "절제, 조화, 균형",
    reversedMeaning: "불균형, 과잉, 부조화",
    uprightInterpretation: "절제와 균형이 중요한 시기입니다. 극단적인 선택보다는 중도의 길을 택하고 조화로운 해결책을 찾으세요.",
    reversedInterpretation: "균형을 잃고 극단적인 행동을 할 위험이 있습니다. 감정을 조절하고 안정을 찾기 위해 노력하세요.",
    keywords: ["절제", "조화", "균형", "중도", "통합"],
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "더 데빌",
    type: "major",
    uprightMeaning: "유혹, 속박, 물질주의",
    reversedMeaning: "해방, 깨달음, 자유",
    uprightInterpretation: "물질적 욕망이나 유혹에 빠져 있을 수 있습니다. 진정으로 중요한 것이 무엇인지 되돌아보고 균형을 찾으세요.",
    reversedInterpretation: "기존의 속박에서 벗어나 자유를 찾을 수 있는 시기입니다. 자신을 제한하던 것들을 극복하고 새로운 가능성을 발견하세요.",
    keywords: ["유혹", "속박", "물질주의", "중독", "제약"],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "더 타워",
    type: "major",
    uprightMeaning: "파괴, 급변, 깨달음",
    reversedMeaning: "내적 변화, 회피, 지연된 변화",
    uprightInterpretation: "예상치 못한 급격한 변화가 일어날 수 있습니다. 이는 새로운 시작을 위한 필수적인 과정이니 받아들이고 적응하세요.",
    reversedInterpretation: "급격한 변화에 대한 두려움이 당신의 발목을 잡고 있습니다. 기존의 안전한 틀을 벗어나는 것에 대한 저항감이 새로운 기회를 놓치게 만들 수 있습니다.",
    keywords: ["파괴", "급변", "깨달음", "충격", "해방"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "더 스타",
    type: "major",
    uprightMeaning: "희망, 영감, 평온",
    reversedMeaning: "절망, 실망, 방향성 상실",
    uprightInterpretation: "희망을 잃지 마십시오. 어둠 속에서도 별빛이 길을 밝혀줄 것입니다. 내면의 직감을 믿고 꾸준히 노력한다면 원하는 목표에 도달할 수 있을 것입니다.",
    reversedInterpretation: "희망을 잃고 절망감에 빠져 있을 수 있습니다. 하지만 이는 일시적인 것이니 다시 희망을 찾고 긍정적인 마음가짐을 가지세요.",
    keywords: ["희망", "영감", "평온", "치유", "신뢰"],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "더 문",
    type: "major",
    uprightMeaning: "환상, 직감, 무의식",
    reversedMeaning: "진실 발견, 명확성, 현실 인식",
    uprightInterpretation: "불분명하고 애매한 상황에 처해 있을 수 있습니다. 직감을 믿되 감정에 휩쓸리지 않도록 주의하세요.",
    reversedInterpretation: "숨겨진 진실이 드러나거나 혼란스러웠던 상황이 명확해질 것입니다. 현실을 직시하고 객관적인 판단을 내리세요.",
    keywords: ["환상", "직감", "무의식", "혼란", "신비"],
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "더 선",
    type: "major",
    uprightMeaning: "성공, 기쁨, 생명력",
    reversedMeaning: "지연된 성공, 과도한 자신감, 실망",
    uprightInterpretation: "밝고 긍정적인 결과가 기다리고 있습니다. 현재의 노력과 인내심이 결실을 맺어 큰 성공과 행복을 가져다줄 것입니다.",
    reversedInterpretation: "성공이 지연되거나 과도한 자신감으로 인해 실수를 범할 수 있습니다. 겸손함을 잃지 않고 꾸준히 노력하세요.",
    keywords: ["성공", "기쁨", "생명력", "활력", "낙관"],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 20,
    name: "Judgement",
    nameKo: "저지먼트",
    type: "major",
    uprightMeaning: "심판, 부활, 깨달음",
    reversedMeaning: "자기 비판, 회피, 두려움",
    uprightInterpretation: "과거를 돌아보고 새로운 시작을 준비할 시간입니다. 자신의 행동에 대한 책임을 지고 더 나은 미래를 위해 변화하세요.",
    reversedInterpretation: "과도한 자기 비판이나 과거에 대한 죄책감이 앞으로 나아가는 것을 방해하고 있습니다. 자신을 용서하고 새로운 기회를 받아들이세요.",
    keywords: ["심판", "부활", "깨달음", "재생", "각성"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 21,
    name: "The World",
    nameKo: "더 월드",
    type: "major",
    uprightMeaning: "완성, 성취, 총합",
    reversedMeaning: "미완성, 지연, 목표 상실",
    uprightInterpretation: "모든 것이 완성되고 성취되는 시기입니다. 장기간의 노력이 결실을 맺어 원하던 목표를 달성할 수 있을 것입니다.",
    reversedInterpretation: "목표 달성이 지연되거나 미완성 상태에 머물 수 있습니다. 마지막까지 포기하지 말고 끝까지 완주하려는 의지가 필요합니다.",
    keywords: ["완성", "성취", "총합", "성공", "달성"],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },

  // Minor Arcana - Wands (일부만 포함, 실제로는 56장 더 필요)
  {
    id: 22,
    name: "Ace of Wands",
    nameKo: "완드 에이스",
    suit: "Wands",
    type: "minor",
    uprightMeaning: "새로운 시작, 창조적 에너지, 영감",
    reversedMeaning: "지연, 좌절, 창조적 막힘",
    uprightInterpretation: "새로운 프로젝트나 아이디어에 대한 강한 영감이 찾아올 것입니다. 창조적 에너지가 넘치는 시기이니 적극적으로 행동하세요.",
    reversedInterpretation: "계획했던 일이 지연되거나 창조적 에너지가 막힐 수 있습니다. 다른 접근 방법을 시도해보거나 잠시 휴식을 취하세요.",
    keywords: ["새로운 시작", "창조적 에너지", "영감", "열정", "잠재력"],
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  },
  {
    id: 23,
    name: "Two of Wands",
    nameKo: "완드 투",
    suit: "Wands",
    type: "minor",
    uprightMeaning: "계획, 미래 전망, 개인적 권력",
    reversedMeaning: "계획 부족, 두려움, 제한된 시야",
    uprightInterpretation: "장기적인 계획을 세우고 미래를 준비할 좋은 시기입니다. 개인적인 권력과 영향력이 확대될 가능성이 있습니다.",
    reversedInterpretation: "계획이 부족하거나 미래에 대한 두려움으로 인해 행동을 취하지 못하고 있습니다. 더 넓은 시야를 갖고 구체적인 계획을 세우세요.",
    keywords: ["계획", "미래 전망", "개인적 권력", "선택", "결정"],
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
  }
  // ... 나머지 75장의 카드들도 유사한 형태로 구현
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
  return Math.random() < 0.5 ? 'upright' : 'reversed';
}

export function getCardInterpretation(card: TarotCard, position: 'upright' | 'reversed'): string {
  return position === 'upright' ? card.uprightInterpretation : card.reversedInterpretation;
}

export function generateOverallReading(cards: any[]): string {
  const themes = [];
  
  // Analyze the selected cards for common themes
  const uprightCount = cards.filter(c => c.position === 'upright').length;
  const majorCount = cards.filter(c => c.type === 'major').length;
  
  if (uprightCount >= 3) {
    themes.push("긍정적인 에너지가 강하게 나타나고 있습니다.");
  } else {
    themes.push("도전적인 상황이지만 성장의 기회가 숨어 있습니다.");
  }
  
  if (majorCount >= 2) {
    themes.push("인생의 중요한 전환점에 서 있으며, 운명적인 변화가 예상됩니다.");
  }
  
  return `이번 리딩은 ${themes.join(" ")} 현재 당신은 변화의 기로에 서 있으며, 비록 두려움과 불안감이 있을 수 있지만 이는 성장을 위한 자연스러운 과정입니다. 

장애물로 나타난 카드는 내면의 저항과 변화에 대한 두려움을 의미합니다. 하지만 조언 카드가 말하듯이, 희망을 잃지 않고 꾸준히 노력한다면 밝은 미래가 당신을 기다리고 있습니다.

전체적으로 매우 긍정적인 에너지가 흐르고 있으며, 현재의 도전들은 더 큰 성공을 위한 디딤돌이 될 것입니다.`;
}
