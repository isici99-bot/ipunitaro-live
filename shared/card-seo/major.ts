import type { CardSeoContent } from "../tarot-card-seo";

// 메이저 아르카나 22장
export const MAJOR_ARCANA_SEO: CardSeoContent[] = [
  {
    slug: "the-fool",
    deckName: "The Fool",
    arcana: "major",
    upright: {
      ko: "바보 카드는 계산보다 가능성을 먼저 보는 카드입니다. 아직 정해지지 않은 상태에서 한 걸음 내딛는 순수함과 가벼운 모험이 이 카드의 중심입니다. 준비가 완벽하지 않아도 시작할 수 있다는 뜻이지, 아무 생각 없이 뛰어들라는 뜻은 아닙니다.",
      en: "The Fool looks at possibility before calculation. Its core is the innocence and light adventure of taking a first step while things are still undecided. It means you can begin without perfect preparation — not that you should leap without thinking.",
    },
    reversed: {
      ko: "역방향에서는 같은 충동이 준비 없는 무모함이나 책임 회피로 흐를 수 있음을 알려줍니다. 시작을 미루며 핑계만 늘리거나, 반대로 살펴보지 않고 성급하게 뛰어드는 양쪽이 모두 경계 대상입니다.",
      en: "Reversed, the same impulse can slide into recklessness or avoidance of responsibility. Both are cautioned: endlessly postponing the start, and rushing in without looking once.",
    },
    love: {
      ko: "연애에서는 설렘의 시작이나 처음 만나는 인연을 뜻합니다. 상대를 아직 잘 모른다면 기대와 확인을 함께 가져가세요.",
      en: "In love it suggests a fresh spark or a new acquaintance. When you barely know someone, carry curiosity and verification together.",
    },
    work: {
      ko: "일에서는 새 프로젝트나 첫 도전에 어울립니다. 규모가 큰 결정일수록 작은 시험을 먼저 두는 편이 안전합니다.",
      en: "At work it suits a new project or a first attempt. For larger decisions, put a small test before the commitment.",
    },
    advice: {
      ko: "오늘은 완벽한 계획표 대신 첫 한 걸음만 정해 보세요. 그 한 걸음의 비용과 되돌릴 방법을 함께 적어 두면 모험이 무모함으로 바뀌지 않습니다.",
      en: "Decide one first step instead of a perfect plan. Write down its cost and how you would step back, and the adventure stays out of recklessness.",
    },
  },
  {
    slug: "the-magician",
    deckName: "The Magician",
    arcana: "major",
    upright: {
      ko: "마법사 카드는 이미 손에 있는 재료로 무엇인가를 만들어내는 힘을 말합니다. 도구, 말, 집중력이 갖춰졌으니 의도를 분명히 하라는 신호입니다. 능력이 갑자기 생긴다는 뜻이 아니라, 가진 것을 쓰기 시작한다는 뜻입니다.",
      en: "The Magician speaks of making something from the materials already in hand. Tools, words and focus are in place, and the card asks you to state your intention clearly. It says not that ability appears from nowhere but that you start using what you have.",
    },
    reversed: {
      ko: "역방향에서는 집중이 흩어지거나 말과 행동이 어긋나는 상태를 가리킵니다. 겉으로 보이는 자신감이 실제 준비를 가리는 경우도 있어, 확인 가능한 근거를 먼저 챙기는 편이 좋습니다.",
      en: "Reversed it points to scattered focus or words that do not match actions. A confident surface can hide thin preparation, so gather verifiable grounds first.",
    },
    love: {
      ko: "연애에서는 말솜씨보다 진심의 일관성이 관건입니다. 마음을 표현하되 상대가 확인할 수 있는 행동을 함께 보여주세요.",
      en: "In love, consistency of sincerity matters more than charm. Express yourself, and let your actions be something the other person can check.",
    },
    work: {
      ko: "일에서는 기획·발표·협상처럼 능력을 드러내는 자리에 유리합니다. 이미 가진 기술을 정리해 보여줄 자료를 준비해 보세요.",
      en: "At work it favors pitching, presenting and negotiating. Organize the skills you already have into something you can show.",
    },
    advice: {
      ko: "하고 싶은 일을 한 문장으로 적고, 지금 가진 자원 세 가지를 옆에 나열해 보세요. 그 셋으로 오늘 시작할 수 있는 일이 대개 하나는 있습니다.",
      en: "Write what you want in one sentence, then list three resources you already hold. There is usually one thing you can begin today with those three.",
    },
  },
  {
    slug: "the-high-priestess",
    deckName: "The High Priestess",
    arcana: "major",
    upright: {
      ko: "여교황 카드는 아직 말로 정리되지 않은 앎, 즉 직관과 내면의 지혜를 뜻합니다. 서두르기보다 지켜보며 정보가 모이기를 기다리는 태도가 힘이 됩니다. 비밀이나 아직 드러나지 않은 사정을 암시하기도 합니다.",
      en: "The High Priestess is knowledge not yet put into words — intuition and inner wisdom. Watching and letting information gather is the strength here rather than rushing. It can also hint at something secret or not yet revealed.",
    },
    reversed: {
      ko: "역방향에서는 직감을 무시하고 남의 기준만 따르거나, 반대로 확인 없이 느낌만 믿는 상태를 가리킵니다. 감정과 사실을 구분해 적어 보면 답이 좁혀집니다.",
      en: "Reversed it shows ignoring your intuition to follow others' standards, or trusting feeling alone without checking. Writing feelings apart from facts narrows the answer.",
    },
    love: {
      ko: "연애에서는 상대가 아직 말하지 않은 마음이 있을 수 있음을 뜻합니다. 추궁하기보다 대화가 열릴 때를 기다려 보세요.",
      en: "In love, there may be feelings the other person has not voiced. Wait for the conversation to open rather than pressing.",
    },
    work: {
      ko: "일에서는 조사·분석·검토 단계에 어울립니다. 결론을 서두르기보다 자료를 한 번 더 읽는 편이 이득입니다.",
      en: "At work it fits research, analysis and review. Reading the material once more pays better than rushing to a conclusion.",
    },
    advice: {
      ko: "결정 전에 하루만 관찰하는 시간을 두세요. 그 사이 새로 알게 된 사실 한 가지만 적어도 판단의 질이 달라집니다.",
      en: "Give yourself a day of observation before deciding. Even one newly learned fact recorded changes the quality of the judgment.",
    },
  },
  {
    slug: "the-empress",
    deckName: "The Empress",
    arcana: "major",
    upright: {
      ko: "여황제 카드는 키우고 돌보는 힘, 풍요와 창조를 뜻합니다. 관계든 일이든 돌본 만큼 자란다는 감각이 이 카드의 핵심입니다. 몸과 마음의 컨디션을 챙기는 일도 여기에 포함됩니다.",
      en: "The Empress is the power to nurture, along with abundance and creation. Its core is the sense that what you tend grows, in relationships and in work alike. Caring for your body and mood belongs here too.",
    },
    reversed: {
      ko: "역방향에서는 돌봄이 지나쳐 상대를 과보호하거나, 반대로 자기 자신을 돌보지 못하는 상태를 가리킵니다. 주는 일과 채우는 일의 균형을 점검해 보세요.",
      en: "Reversed, care can tip into overprotection, or you may be neglecting yourself. Check the balance between giving and refilling.",
    },
    love: {
      ko: "연애에서는 안정되고 따뜻한 관계의 흐름을 뜻합니다. 표현을 아끼지 않되 상대의 자율성도 함께 존중하세요.",
      en: "In love it suggests a warm, steady connection. Do not hold back affection, but respect the other person's autonomy too.",
    },
    work: {
      ko: "일에서는 성과가 서서히 쌓이는 단계입니다. 결과를 재촉하기보다 과정을 다듬는 편이 오래갑니다.",
      en: "At work, results accumulate gradually. Refining the process lasts longer than hurrying the outcome.",
    },
    advice: {
      ko: "오늘 누군가를 돌보는 일과 나를 돌보는 일을 하나씩 정해 보세요. 둘 중 하나만 하면 오래가지 않습니다.",
      en: "Choose one act of caring for someone and one for yourself today. Doing only one of the two does not last.",
    },
  },
  {
    slug: "the-emperor",
    deckName: "The Emperor",
    arcana: "major",
    upright: {
      ko: "황제 카드는 구조와 책임, 경계를 세우는 힘을 말합니다. 규칙과 일정이 분명할 때 일이 안정된다는 뜻입니다. 감정보다 원칙을 앞세우는 태도가 필요한 시기입니다.",
      en: "The Emperor is the power to set structure, responsibility and boundaries. Work stabilizes when rules and schedules are clear. This is a time to put principles ahead of mood.",
    },
    reversed: {
      ko: "역방향에서는 통제가 지나쳐 융통성을 잃거나, 반대로 책임을 회피하는 모습으로 나타납니다. 규칙이 사람을 위한 것인지 다시 물어보세요.",
      en: "Reversed, control can become rigid, or responsibility gets avoided. Ask again whether the rule is serving the people it governs.",
    },
    love: {
      ko: "연애에서는 약속과 경계를 분명히 하는 대화가 도움이 됩니다. 다만 상대를 관리하려는 태도는 역효과를 냅니다.",
      en: "In love, a clear conversation about commitments and boundaries helps. Trying to manage the other person backfires.",
    },
    work: {
      ko: "일에서는 조직·예산·일정처럼 뼈대를 세우는 일에 유리합니다. 권한과 책임을 문서로 남겨 두세요.",
      en: "At work it favors building the skeleton: org, budget, schedule. Put authority and responsibility in writing.",
    },
    advice: {
      ko: "지금 흔들리는 부분 하나를 골라 기준을 정해 보세요. 기준이 없으면 같은 문제가 반복됩니다.",
      en: "Pick one unstable area and set a standard for it. Without a standard, the same problem returns.",
    },
  },
  {
    slug: "the-hierophant",
    deckName: "The Hierophant",
    arcana: "major",
    upright: {
      ko: "교황 카드는 검증된 방법과 배움의 전통을 뜻합니다. 새로 만들기보다 이미 통하는 방식을 따르는 편이 효율적인 시기입니다. 스승이나 조언자를 통해 배울 것이 있다는 신호이기도 합니다.",
      en: "The Hierophant means proven methods and the tradition of learning. Following what already works is more efficient than inventing. It also signals something to learn from a teacher or adviser.",
    },
    reversed: {
      ko: "역방향에서는 형식만 남은 관행이나 남의 기준에 맞추는 삶을 경계합니다. 관습을 따르는 이유를 스스로 설명할 수 있는지 확인해 보세요.",
      en: "Reversed it cautions against hollow convention and living by others' standards. Check whether you can explain why you follow the custom.",
    },
    love: {
      ko: "연애에서는 공식적인 관계나 주변의 인정이 화두가 됩니다. 두 사람의 합의가 사회적 기대와 다를 때 대화가 필요합니다.",
      en: "In love, formal commitment or others' recognition comes up. When your agreement differs from social expectations, talk it through.",
    },
    work: {
      ko: "일에서는 자격·교육·매뉴얼을 챙기는 것이 유리합니다. 선배의 경험을 물어보면 시간을 아낄 수 있습니다.",
      en: "At work, certifications, training and manuals pay off. Asking a senior's experience saves time.",
    },
    advice: {
      ko: "이미 해 본 사람에게 한 번 물어보세요. 새로 짜는 것보다 남의 시행착오를 빌리는 편이 빠릅니다.",
      en: "Ask someone who has done it before. Borrowing their trial and error is faster than drafting your own.",
    },
  },
  {
    slug: "the-lovers",
    deckName: "The Lovers",
    arcana: "major",
    upright: {
      ko: "연인 카드는 사랑만이 아니라 가치에 따른 선택을 뜻합니다. 두 가지가 모두 매력적일 때 무엇을 기준으로 고를지가 이 카드의 질문입니다. 관계에서는 솔직한 합의가 핵심이 됩니다.",
      en: "The Lovers is about choice guided by values, not romance alone. When both options attract you, the card asks what your criteria are. In relationships, honest agreement is the core.",
    },
    reversed: {
      ko: "역방향에서는 기준 없이 미루거나, 마음과 다른 선택을 하는 상태를 가리킵니다. 무엇을 포기하기 어려운지 적어 보면 결정이 가까워집니다.",
      en: "Reversed it shows delay without criteria, or a choice that contradicts your heart. Naming what you hate to give up brings the decision closer.",
    },
    love: {
      ko: "연애에서는 서로의 가치관이 맞는지 확인하는 시기입니다. 감정의 크기보다 생활의 방향이 오래갑니다.",
      en: "In love it is a time to check whether your values align. Direction in daily life outlasts the size of the feeling.",
    },
    work: {
      ko: "일에서는 협업과 파트너십, 또는 두 제안 사이의 선택을 뜻합니다. 조건을 나란히 적어 비교해 보세요.",
      en: "At work it means collaboration, partnership, or a choice between two offers. Write the terms side by side.",
    },
    advice: {
      ko: "선택의 기준을 세 개만 적어 보세요. 기준이 있으면 매력에 흔들려도 결정을 되돌릴 수 있습니다.",
      en: "Write just three criteria for the choice. With criteria, attraction cannot tip you over for long.",
    },
  },
  {
    slug: "the-chariot",
    deckName: "The Chariot",
    arcana: "major",
    upright: {
      ko: "전차 카드는 서로 다른 힘을 한 방향으로 묶어 전진하는 추진력입니다. 감정과 이성이 따로 놀 때도 목표를 정하면 속도가 붙습니다. 다만 속도는 통제가 있을 때만 유지됩니다.",
      en: "The Chariot is drive that harnesses opposing forces toward one direction. Even when feeling and reason pull apart, a clear goal creates speed. That speed lasts only with control.",
    },
    reversed: {
      ko: "역방향에서는 힘은 있는데 방향이 없어 제자리를 도는 상태를 뜻합니다. 억지로 밀어붙이기보다 목표를 다시 확인해 보세요.",
      en: "Reversed, there is force without direction, going in circles. Recheck the goal rather than pushing harder.",
    },
    love: {
      ko: "연애에서는 한쪽이 관계를 이끄는 구도가 생기기 쉽습니다. 속도를 맞추는 대화가 필요합니다.",
      en: "In love one person easily ends up steering. A conversation about pace is needed.",
    },
    work: {
      ko: "일에서는 목표가 분명한 단기 과제에 강합니다. 마감과 역할을 나눠 두면 성과가 빨라집니다.",
      en: "At work it is strong on short-term tasks with clear goals. Splitting deadlines and roles speeds results.",
    },
    advice: {
      ko: "이번 주에 끝낼 것 하나만 정하고 나머지는 뒤로 미루세요. 동시에 여러 방향으로 달리면 전차는 멈춥니다.",
      en: "Pick one thing to finish this week and set the rest aside. A chariot pulled in several directions stops.",
    },
  },
  {
    slug: "strength",
    deckName: "Strength",
    arcana: "major",
    upright: {
      ko: "힘 카드는 소리 지르지 않고도 이기는 방법, 즉 부드러운 용기와 자기 조절을 뜻합니다. 감정을 없애는 것이 아니라 다룰 수 있는 상태를 말합니다. 인내가 곧 힘인 시기입니다.",
      en: "Strength is winning without raising your voice: gentle courage and self-control. It is not the absence of feeling but the ability to hold it. Patience is the strength of this time.",
    },
    reversed: {
      ko: "역방향에서는 자신감이 흔들리거나 감정에 휘둘리는 상태를 가리킵니다. 참는 것과 억누르는 것의 차이를 구분해 보세요.",
      en: "Reversed, confidence wavers or emotion takes the wheel. Distinguish patience from suppression.",
    },
    love: {
      ko: "연애에서는 감정의 속도를 조절하는 힘이 관계를 지킵니다. 화가 날수록 한 번 쉬어 가는 편이 낫습니다.",
      en: "In love, regulating the pace of feeling protects the relationship. The angrier you are, the more a pause helps.",
    },
    work: {
      ko: "일에서는 어려운 상대와의 협상이나 오래 걸리는 과제에 어울립니다. 꾸준함이 재능을 이깁니다.",
      en: "At work it suits negotiating with difficult people and long tasks. Consistency outruns talent.",
    },
    advice: {
      ko: "오늘 화가 나는 순간에 세 번深呼吸하고 답을 미루세요. 그 짧은 간격이 대개 관계를 살립니다.",
      en: "When anger rises today, breathe three times and delay the reply. That short gap usually saves the relationship.",
    },
  },
  {
    slug: "the-hermit",
    deckName: "The Hermit",
    arcana: "major",
    upright: {
      ko: "은둔자 카드는 잠시 물러나 스스로에게 묻는 시간을 뜻합니다. 사람들의 의견이 많을수록 혼자 정리하는 시간이 답을 만듭니다. 고독이 아니라 집중에 가깝습니다.",
      en: "The Hermit is time withdrawn to ask yourself. The more opinions around you, the more a quiet stretch produces the answer. This is focus rather than loneliness.",
    },
    reversed: {
      ko: "역방향에서는 혼자만의 시간이 지나쳐 고립되거나, 반대로 성찰 없이 계속 움직이는 상태를 가리킵니다. 물러남에도 기한을 두세요.",
      en: "Reversed, solitude can become isolation, or you may keep moving without reflection. Give the retreat an end date.",
    },
    love: {
      ko: "연애에서는 서로의 혼자만의 시간을 인정하는 것이 관건입니다. 거리를 두는 것이 마음이 식은 것과 같지는 않습니다.",
      en: "In love, allowing each other's private time is the key. Distance is not the same as cooling.",
    },
    work: {
      ko: "일에서는 집중해서 혼자 처리해야 하는 과제에 유리합니다. 회의를 줄이고 몰입할 시간을 확보하세요.",
      en: "At work it favors tasks requiring solitary focus. Cut meetings and protect deep-work time.",
    },
    advice: {
      ko: "하루 30분, 휴대폰 없이 생각만 하는 시간을 잡아 보세요. 결정이 미궁일 때 답은 대개 그 안에서 나옵니다.",
      en: "Set aside 30 minutes a day to think without your phone. When a decision is stuck, the answer usually surfaces there.",
    },
  },
  {
    slug: "wheel-of-fortune",
    deckName: "Wheel of Fortune",
    arcana: "major",
    upright: {
      ko: "운명의 바퀴 카드는 내 통제 밖의 흐름이 돌아가고 있음을 뜻합니다. 좋은 국면도 나쁜 국면도 영원하지 않다는 것이 이 카드의 교훈입니다. 지금은 흐름을 타되 준비는 남겨 두세요.",
      en: "Wheel of Fortune means a cycle turning beyond your control. Its lesson is that neither a good phase nor a bad one lasts. Ride the turn, but keep something in reserve.",
    },
    reversed: {
      ko: "역방향에서는 흐름이 늦어지거나 같은 자리를 반복하는 느낌을 뜻합니다. 운의 문제로만 돌리지 말고 반복되는 내 습관을 살펴보세요.",
      en: "Reversed, the cycle feels stalled or repeating. Do not blame fate alone; look at the habit that keeps returning.",
    },
    love: {
      ko: "연애에서는 타이밍이 크게 작용하는 시기입니다. 만남과 이별 모두 내 의도만으로 정해지지 않습니다.",
      en: "In love, timing plays a large part now. Meetings and partings are not decided by intention alone.",
    },
    work: {
      ko: "일에서는 시장이나 조직의 변화가 개인의 계획을 흔들 수 있습니다. 변수에 대비한 대안을 하나 준비하세요.",
      en: "At work, market or organizational shifts can shake personal plans. Keep one alternative ready.",
    },
    advice: {
      ko: "내가 바꿀 수 있는 것과 바꿀 수 없는 것을 두 칸으로 나눠 적어 보세요. 두 번째 칸은 준비만 남기고 내려놓으세요.",
      en: "Split a page into what you can change and what you cannot. For the second column, prepare and then set it down.",
    },
  },
  {
    slug: "justice",
    deckName: "Justice",
    arcana: "major",
    upright: {
      ko: "정의 카드는 결과가 원인을 따라간다는 원리를 뜻합니다. 감정보다 사실과 균형을 기준으로 판단할 때 손해가 줄어듭니다. 계약·서류·책임처럼 명확함이 필요한 일에 어울립니다.",
      en: "Justice is the principle that outcomes follow causes. Deciding by facts and balance rather than emotion reduces loss. It suits contracts, documents and anything needing clear responsibility.",
    },
    reversed: {
      ko: "역방향에서는 한쪽으로 치우친 판단이나 책임 회피를 경계합니다. 내가 불리한 사실을 빠뜨리고 있지는 않은지 확인해 보세요.",
      en: "Reversed it cautions against one-sided judgment and dodging responsibility. Check whether you are omitting a fact that does not favor you.",
    },
    love: {
      ko: "연애에서는 서로 준 것과 받은 것의 균형을 점검하는 시기입니다. 참는 쪽만 참고 있지는 않은지 살펴보세요.",
      en: "In love, check the balance of what each gives. See whether one person is always the one enduring.",
    },
    work: {
      ko: "일에서는 계약 조건과 책임 소재를 문서로 확인하는 것이 유리합니다. 구두 약속은 남겨 두세요.",
      en: "At work, confirm contract terms and ownership in writing. Put verbal promises on record.",
    },
    advice: {
      ko: "결정 전에 사실만 다섯 줄로 적어 보세요. 감정이 섞인 문장과 사실 문장을 구분하면 판단이 선명해집니다.",
      en: "Before deciding, write the facts in five lines. Separating factual lines from emotional ones sharpens the judgment.",
    },
  },
  {
    slug: "the-hanged-man",
    deckName: "The Hanged Man",
    arcana: "major",
    upright: {
      ko: "매달린 사람 카드는 지금은 움직이지 않는 것이 최선인 국면을 뜻합니다. 관점을 바꿔야 보이는 것이 있고, 그 대가로 시간을 내놓아야 합니다. 멈춤이 패배는 아닙니다.",
      en: "The Hanged Man is the phase where not moving is the best move. Some things become visible only from a changed angle, and the price is time. Pausing is not defeat.",
    },
    reversed: {
      ko: "역방향에서는 미련 때문에 같은 자리에 오래 머무는 상태를 가리킵니다. 기다림에도 목적과 기한이 필요합니다.",
      en: "Reversed, lingering attachment keeps you in place too long. Waiting needs a purpose and a deadline.",
    },
    love: {
      ko: "연애에서는 상대의 속도가 나와 다를 때 조급해하지 않는 것이 중요합니다. 다만 무기한 기다림은 약속이 아닙니다",
      en: "In love, do not panic when the other person's pace differs. An open-ended wait, though, is not a promise.",
    },
    work: {
      ko: "일에서는 결정이 보류되거나 승인이 늦어지는 시기입니다. 기다리는 동안 다른 준비를 해 두세요.",
      en: "At work, decisions are held or approvals delayed. Use the wait to prepare something else.",
    },
    advice: {
      ko: "지금 결정을 미뤄야 하는 이유를 한 줄로 적어 보세요. 이유가 분명하면 기다림이 회피와 달라집니다.",
      en: "Write one line on why the decision should wait. A clear reason separates waiting from avoidance.",
    },
  },
  {
    slug: "death",
    deckName: "Death",
    arcana: "major",
    upright: {
      ko: "죽음 카드는 끝과 그에 따른 변화를 뜻합니다. 실제 죽음을 예고하는 카드가 아니라, 더 이상 유지되지 않는 것을 정리해야 새것이 들어온다는 상징입니다. 오래 붙잡은 것을 놓는 시기입니다.",
      en: "Death means an ending and the change that follows. It does not foretell a literal death; it symbolizes that what can no longer be kept must be cleared for the new to enter. This is a time to release what you have held long.",
    },
    reversed: {
      ko: "역방향에서는 끝난 관계나 일을 붙잡으며 변화를 미루는 상태를 가리킵니다. 끝을 인정하는 데서 다음이 시작됩니다.",
      en: "Reversed, holding on to what has ended delays change. The next thing begins where the ending is acknowledged.",
    },
    love: {
      ko: "연애에서는 관계의 국면이 바뀌는 시기입니다. 이별일 수도 있고, 이전과 다른 방식으로 다시 시작하는 일일 수도 있습니다.",
      en: "In love, the phase of the relationship changes. That may be a parting, or a restart in a different form.",
    },
    work: {
      ko: "일에서는 역할이나 방식이 바뀌는 전환점입니다. 익숙한 일을 내려놓는 결정이 필요할 수 있습니다.",
      en: "At work it marks a turn in role or method. You may need to put down a familiar task.",
    },
    advice: {
      ko: "더 이상 쓰지 않는 일·관계·물건을 하나 정리해 보세요. 정리의 크기는 작아도 다음 국면이 열립니다.",
      en: "Clear one task, relationship or object you no longer use. Even a small clearing opens the next phase.",
    },
  },
  {
    slug: "temperance",
    deckName: "Temperance",
    arcana: "major",
    upright: {
      ko: "절제 카드는 서로 다른 것을 섞어 알맞은 비율을 찾는 일을 뜻합니다. 급진적인 선택보다 조금씩 조율하는 방식이 이 카드의 방식입니다. 몸의 리듬과 생활의 균형도 여기에 포함됩니다.",
      en: "Temperance is mixing different things into the right proportion. Its method is gradual adjustment rather than a radical move. Body rhythms and balance in daily life belong here.",
    },
    reversed: {
      ko: "역방향에서는 극단으로 치우치거나 생활의 리듬이 무너진 상태를 뜻합니다. 수면과 식사처럼 기본부터 되돌려 보세요.",
      en: "Reversed, extremes take over or daily rhythm collapses. Restore the basics first, such as sleep and meals.",
    },
    love: {
      ko: "연애에서는 서로 다른 성향을 조율하는 과정이 필요합니다. 한쪽이 맞추기만 하면 오래가지 않습니다.",
      en: "In love, differing temperaments need adjusting. If only one person adapts, it does not last.",
    },
    work: {
      ko: "일에서는 두 업무의 비중을 조정하거나 협업의 방식을 다듬는 데 유리합니다. 작은 시범이 큰 개혁보다 안전합니다.",
      en: "At work, rebalancing two workloads or refining collaboration works well. A small pilot is safer than a grand reform.",
    },
    advice: {
      ko: "오늘 하나를 줄이고 하나를 늘려 보세요. 줄이는 쪽을 먼저 정하면 균형이 쉽게 잡힙니다.",
      en: "Reduce one thing and increase another today. Fixing what to cut first makes balance easier.",
    },
  },
  {
    slug: "the-devil",
    deckName: "The Devil",
    arcana: "major",
    upright: {
      ko: "악마 카드는 스스로를 묶고 있는 습관이나 집착을 드러냅니다. 즐거움과 의존이 구분되지 않는 상태, 끊기 어려운 반복을 가리킵니다. 다만 사슬은 대개 내가 풀 수 있는 자리에 있습니다.",
      en: "The Devil reveals the habit or attachment that binds you. It points to pleasure tangled with dependence, to repetition hard to break. Yet the chain is usually loose enough to remove.",
    },
    reversed: {
      ko: "역방향에서는 그 사슬에서 벗어나기 시작하는 국면을 뜻합니다. 완전히 끊기보다 끊는 과정에 있는 상태입니다.",
      en: "Reversed shows the beginning of release. You are in the process of breaking free rather than already free.",
    },
    love: {
      ko: "연애에서는 집착이나 의존이 사랑과 섞여 있지 않은지 살펴볼 시기입니다. 떠나지 못하는 이유를 솔직히 적어 보세요.",
      en: "In love, check whether clinging or dependence has mixed into affection. Write honestly why leaving feels hard.",
    },
    work: {
      ko: "일에서는 조건 때문에 묶여 있다고 느끼는 상태를 가리킵니다. 대안을 하나라도 알아보면 선택지가 생깁니다.",
      en: "At work it reflects feeling bound by circumstances. Learning even one alternative creates a choice.",
    },
    advice: {
      ko: "끊고 싶은 습관 하나와 그 습관이 주는 이득을 함께 적어 보세요. 이득을 알아야 대체 계획이 세워집니다.",
      en: "Write one habit you want to stop and the benefit it gives you. Knowing the benefit lets you plan a replacement.",
    },
  },
  {
    slug: "the-tower",
    deckName: "The Tower",
    arcana: "major",
    upright: {
      ko: "탑 카드는 흔들리는 구조와 갑작스러운 변화를 뜻합니다. 오래 쌓아온 방식이 더는 통하지 않을 때 나타나는 상징이며, 실제 재앙을 예고하는 카드는 아닙니다. 무너진 자리에서 실제로 무엇이 남는지가 중요합니다.",
      en: "The Tower means a shaken structure and sudden change. It symbolizes a long-built way of doing things no longer working; it does not foretell disaster. What remains once something has fallen is what matters.",
    },
    reversed: {
      ko: "역방향에서는 이미 균열이 있는데도 수리를 미루는 상태를 가리킵니다. 작은 보수가 큰 붕괴를 막습니다.",
      en: "Reversed, cracks exist but repair is postponed. Small fixes prevent larger collapses.",
    },
    love: {
      ko: "연애에서는 쌓아둔 오해가 한 번에 드러날 수 있는 시기입니다. 감정이 터지기 전에 대화를 시작하세요.",
      en: "In love, accumulated misunderstanding may surface at once. Start the conversation before feeling erupts.",
    },
    work: {
      ko: "일에서는 조직 개편이나 계획 변경이 생길 수 있습니다. 핵심 역량은 무엇인지 미리 정리해 두세요.",
      en: "At work, restructuring or a change of plan may come. Define your core skill in advance.",
    },
    advice: {
      ko: "지금 가장 약한 고리 하나를 점검해 보세요. 그것을 고치면 갑작스러운 변화의 충격이 줄어듭니다.",
      en: "Inspect your weakest link now. Repairing it softens the blow of a sudden change.",
    },
  },
  {
    slug: "the-star",
    deckName: "The Star",
    arcana: "major",
    upright: {
      ko: "별 카드는 회복과 희망, 조용한 회복력을 뜻합니다. 큰 성취보다 마음이 다시 맑아지는 과정에 가깝습니다. 아직 멀어 보여도 방향은 맞다는 신호입니다.",
      en: "The Star is recovery, hope and quiet resilience. It is closer to clarity returning than to a large achievement. The direction is right, even if the goal still looks distant.",
    },
    reversed: {
      ko: "역방향에서는 희망이 흐려져 스스로를 의심하는 상태를 가리킵니다. 기대치를 낮추고 회복할 시간을 주세요.",
      en: "Reversed, hope dims and self-doubt sets in. Lower the expectation and allow time to recover.",
    },
    love: {
      ko: "연애에서는 서로에게 편안한 신뢰가 회복되는 흐름입니다. 화려한 이벤트보다 꾸준함이 효과적입니다.",
      en: "In love, easy trust is returning. Consistency works better than grand gestures.",
    },
    work: {
      ko: "일에서는 오래 준비한 일이 서서히 인정받는 시기입니다. 방향을 바꾸기보다 꾸준함을 유지하세요.",
      en: "At work, long preparation slowly gains recognition. Keep the direction rather than switching.",
    },
    advice: {
      ko: "이번 주에 미뤄둔 자기 회복 루틴 하나를 다시 시작하세요. 회복이 먼저, 성과가 그다음입니다.",
      en: "Restart one delayed recovery routine this week. Recovery first, results after.",
    },
  },
  {
    slug: "the-moon",
    deckName: "The Moon",
    arcana: "major",
    upright: {
      ko: "달 카드는 정보가 부족해 전체 그림이 보이지 않는 상태를 뜻합니다. 불안과 의심이 실제보다 크게 느껴질 수 있는 시기입니다. 지금 보이는 것이 전부가 아니라는 신호입니다.",
      en: "The Moon means the whole picture is hidden for lack of information. Anxiety and doubt can feel larger than they are. It signals that what you see is not everything.",
    },
    reversed: {
      ko: "역방향에서는 안개가 걷히며 사실이 드러나는 국면을 뜻합니다. 다만 확인되지 않은 추측을 사실로 착각하지 않도록 주의하세요.",
      en: "Reversed, the fog lifts and facts emerge. Still, do not mistake unconfirmed guesses for facts.",
    },
    love: {
      ko: "연애에서는 상대의 마음을 확신하기 어려운 시기입니다. 추측을 쌓기보다 직접 묻는 편이 낫습니다.",
      en: "In love it is hard to be sure of the other person's feelings. Asking directly beats stacking guesses.",
    },
    work: {
      ko: "일에서는 정보가 불완전한 상태에서 판단해야 할 수 있습니다. 확인 가능한 부분부터 확실히 하세요.",
      en: "At work you may need to judge with incomplete information. Settle what can be verified first.",
    },
    advice: {
      ko: "불안의 내용을 적고, 그중 확인된 사실과 추측을 구분해 보세요. 추측의 양이 줄면 두려움도 줄어듭니다.",
      en: "Write your worries down, then separate confirmed facts from guesses. Fewer guesses, less fear.",
    },
  },
  {
    slug: "the-sun",
    deckName: "The Sun",
    arcana: "major",
    upright: {
      ko: "태양 카드는 드러남과 성공, 분명해지는 기운을 뜻합니다. 숨기던 것이 밝혀지고 성과가 눈에 보이기 시작하는 시기입니다. 좋은 흐름을 확인하되 기대치를 과장하지는 마세요.",
      en: "The Sun is exposure, success and clarity. What was hidden comes to light and results become visible. Welcome the good turn without inflating expectations.",
    },
    reversed: {
      ko: "역방향에서는 빛이 약해졌다고 느끼는 국면을 뜻합니다. 성과가 늦을 뿐 방향이 틀렸음을 뜻하지는 않습니다.",
      en: "Reversed, the light feels dimmer. Results are slow; that is not the same as a wrong direction.",
    },
    love: {
      ko: "연애에서는 감정이 밝게 드러나고 관계가 진전되는 흐름입니다. 좋은 시기일수록 상대의 속도도 확인하세요.",
      en: "In love, feelings show openly and the relationship moves forward. In good times, check the other person's pace too.",
    },
    work: {
      ko: "일에서는 성과를 보여줄 기회입니다. 결과를 정리해 사람들이 확인할 수 있는 형태로 남기세요.",
      en: "At work it is a chance to show results. Package them into a form others can check.",
    },
    advice: {
      ko: "잘된 일 하나를 골라 누구와 나눌지 정해 보세요. 기쁨은 나눌 때 다음 기회로 이어집니다.",
      en: "Pick one thing that went well and decide whom to share it with. Shared joy turns into the next chance.",
    },
  },
  {
    slug: "judgement",
    deckName: "Judgement",
    arcana: "major",
    upright: {
      ko: "심판 카드는 지난 일을 다시 불러 평가하고 다음 단계로 넘어가는 과정을 뜻합니다. 반성과 결단이 함께 있는 시기입니다. 남의 판단보다 내가 내리는 정리가 중요합니다.",
      en: "Judgement is the process of calling the past back, assessing it, and moving to the next stage. Reflection and resolve come together. Your own reckoning matters more than others' verdicts.",
    },
    reversed: {
      ko: "역방향에서는 지나간 실수를 계속 되새기며 앞으로 나가지 못하는 상태를 가리킵니다. 평가는 짧게, 결론은 실행 가능하게 만드세요.",
      en: "Reversed, replaying old mistakes blocks progress. Make the review short and the conclusion actionable.",
    },
    love: {
      ko: "연애에서는 과거의 관계를 정리하거나, 헤어진 사람과 다시 마주할 수 있는 시기입니다. 다만 반복은 달라지지 않습니다.",
      en: "In love, past relationships may be reviewed or a former partner met again. Repetition alone changes nothing.",
    },
    work: {
      ko: "일에서는 그동안의 성과를 평가받는 자리가 될 수 있습니다. 사실과 숫자로 준비하세요.",
      en: "At work, your record may be assessed. Prepare with facts and numbers.",
    },
    advice: {
      ko: "지난 한 달을 세 줄로 정리해 보세요. 그 문장이 다음 달의 기준이 됩니다.",
      en: "Sum up the past month in three lines. Those lines become next month's standard.",
    },
  },
  {
    slug: "the-world",
    deckName: "The World",
    arcana: "major",
    upright: {
      ko: "세계 카드는 한 순환이 완성되는 지점을 뜻합니다. 시작한 일이 형태를 갖추고 마무리되는 시기입니다. 끝은 비어 있는 공간이 아니라 다음 시작의 조건입니다.",
      en: "The World is the point where a cycle completes. What you began takes its full shape and closes. An ending is not emptiness but the condition for the next beginning.",
    },
    reversed: {
      ko: "역방향에서는 마지막 한 걸음이 남아 완성이 미뤄진 상태를 뜻합니다. 보완할 부분 하나를 정하면 닫힙니다.",
      en: "Reversed, a final step remains and completion stalls. Fixing one missing piece closes it.",
    },
    love: {
      ko: "연애에서는 관계가 한 단계 완성되는 흐름입니다. 다만 완성은 멈춤이 아니라 새 국면의 시작입니다.",
      en: "In love, the relationship reaches a complete stage. Completion is not a stop but a new phase.",
    },
    work: {
      ko: "일에서는 프로젝트를 마무리하고 정리하는 시기입니다. 배운 점을 남겨 두면 다음에 그대로 쓰입니다.",
      en: "At work, projects are finished and tidied. Recording what you learned makes it reusable.",
    },
    advice: {
      ko: "끝내지 못한 일 하나를 골라 이번 주에 마감하세요. 닫힌 일만큼 다음 일이 가벼워집니다.",
      en: "Pick one unfinished thing and close it this week. Each closure lightens the next.",
    },
  },
];
