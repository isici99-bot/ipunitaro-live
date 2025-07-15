// Simple placeholder for welcome cards until actual images are uploaded
const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='200' viewBox='0 0 120 200'%3E%3Crect width='120' height='200' fill='%23e5e7eb' rx='10'/%3E%3Ctext x='60' y='100' text-anchor='middle' font-family='serif' font-size='14' fill='%23374151'%3ECard Image%3C/text%3E%3C/svg%3E";

const magician = PLACEHOLDER_IMAGE;
const hierophant = PLACEHOLDER_IMAGE;
const chariot = PLACEHOLDER_IMAGE;
const strength = PLACEHOLDER_IMAGE;
const justice = PLACEHOLDER_IMAGE;
const hangedMan = PLACEHOLDER_IMAGE;
const death = PLACEHOLDER_IMAGE;
const temperance = PLACEHOLDER_IMAGE;
const devil = PLACEHOLDER_IMAGE;
const sun = PLACEHOLDER_IMAGE;
const judgement = PLACEHOLDER_IMAGE;
const theTower = PLACEHOLDER_IMAGE;
const wheelOfFortune = PLACEHOLDER_IMAGE;
const world = PLACEHOLDER_IMAGE;
const aceOfCups = PLACEHOLDER_IMAGE;
const nineOfCups = PLACEHOLDER_IMAGE;
const kingOfCups = PLACEHOLDER_IMAGE;
const aceOfPentacles = PLACEHOLDER_IMAGE;
const nineOfPentacles = PLACEHOLDER_IMAGE;
const kingOfPentacles = PLACEHOLDER_IMAGE;
const aceOfSwords = PLACEHOLDER_IMAGE;
const nineOfSwords = PLACEHOLDER_IMAGE;
const kingOfSwords = PLACEHOLDER_IMAGE;
const aceOfWands = PLACEHOLDER_IMAGE;
const nineOfWands = PLACEHOLDER_IMAGE;
const kingOfWands = PLACEHOLDER_IMAGE;
const ipuni = PLACEHOLDER_IMAGE;

export const WELCOME_CARDS = [
  {
    image: magician,
    name: "The Magician",
    nameKo: "마법사"
  },
  {
    image: hierophant,
    name: "The Hierophant",
    nameKo: "교황"
  },
  {
    image: chariot,
    name: "The Chariot",
    nameKo: "전차"
  },
  {
    image: strength,
    name: "Strength",
    nameKo: "힘"
  },
  {
    image: justice,
    name: "Justice",
    nameKo: "정의"
  },
  {
    image: hangedMan,
    name: "The Hanged Man",
    nameKo: "매달린 사람"
  },
  {
    image: death,
    name: "Death",
    nameKo: "죽음"
  },
  {
    image: temperance,
    name: "Temperance",
    nameKo: "절제"
  },
  {
    image: devil,
    name: "The Devil",
    nameKo: "악마"
  },
  {
    image: sun,
    name: "The Sun",
    nameKo: "태양"
  },
  {
    image: judgement,
    name: "The Judgement",
    nameKo: "심판"
  },
  {
    image: theTower,
    name: "The Tower",
    nameKo: "탑"
  },
  {
    image: wheelOfFortune,
    name: "Wheel of Fortune",
    nameKo: "운명의 수레바퀴"
  },
  {
    image: world,
    name: "The World",
    nameKo: "세계"
  },
  {
    image: aceOfCups,
    name: "Ace of Cups",
    nameKo: "컵 에이스"
  },
  {
    image: nineOfCups,
    name: "Nine of Cups",
    nameKo: "컵 9"
  },
  {
    image: kingOfCups,
    name: "King of Cups",
    nameKo: "컵 왕"
  },
  {
    image: aceOfPentacles,
    name: "Ace of Pentacles",
    nameKo: "펜타클 에이스"
  },
  {
    image: nineOfPentacles,
    name: "Nine of Pentacles",
    nameKo: "펜타클 9"
  },
  {
    image: kingOfPentacles,
    name: "King of Pentacles",
    nameKo: "펜타클 왕"
  },
  {
    image: aceOfSwords,
    name: "Ace of Swords",
    nameKo: "소드 에이스"
  },
  {
    image: nineOfSwords,
    name: "Nine of Swords",
    nameKo: "소드 9"
  },
  {
    image: kingOfSwords,
    name: "King of Swords",
    nameKo: "소드 왕"
  },
  {
    image: aceOfWands,
    name: "Ace of Wands",
    nameKo: "완드 에이스"
  },
  {
    image: nineOfWands,
    name: "Nine of Wands",
    nameKo: "완드 9"
  },
  {
    image: kingOfWands,
    name: "King of Wands",
    nameKo: "완드 왕"
  },
  {
    image: ipuni,
    name: "Ipuni",
    nameKo: "이푸니"
  }
];

export function getRandomWelcomeCard() {
  const randomIndex = Math.floor(Math.random() * WELCOME_CARDS.length);
  return WELCOME_CARDS[randomIndex];
}