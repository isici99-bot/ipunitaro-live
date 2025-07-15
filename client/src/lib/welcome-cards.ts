// Random welcome card images for the first page - SVG placeholders
const generateCardImage = (cardName: string, suit?: string) => {
  const colors = {
    major: '#6B46C1', // Purple for Major Arcana
    cups: '#3B82F6',   // Blue for Cups
    pentacles: '#10B981', // Green for Pentacles
    swords: '#6B7280',  // Gray for Swords
    wands: '#F59E0B'    // Orange for Wands
  };
  
  const color = colors[suit as keyof typeof colors] || colors.major;
  const svgContent = `
    <svg width="120" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="200" fill="${color}" rx="10"/>
      <rect x="5" y="5" width="110" height="190" fill="white" rx="5"/>
      <text x="60" y="30" text-anchor="middle" font-family="serif" font-size="12" fill="${color}">${suit?.toUpperCase() || 'MAJOR'}</text>
      <text x="60" y="100" text-anchor="middle" font-family="serif" font-size="10" fill="${color}" text-wrap="wrap">${cardName}</text>
      <circle cx="60" cy="130" r="20" fill="${color}" opacity="0.3"/>
      <circle cx="60" cy="170" r="8" fill="${color}"/>
    </svg>
  `;
  
  return `data:image/svg+xml,${encodeURIComponent(svgContent)}`;
};

const magician = generateCardImage("The Magician");
const hierophant = generateCardImage("The Hierophant");
const chariot = generateCardImage("The Chariot");
const strength = generateCardImage("Strength");
const justice = generateCardImage("Justice");
const hangedMan = generateCardImage("Hanged Man");
const death = generateCardImage("Death");
const temperance = generateCardImage("Temperance");
const devil = generateCardImage("The Devil");
const sun = generateCardImage("The Sun");
const judgement = generateCardImage("Judgement");
const theTower = generateCardImage("The Tower");
const wheelOfFortune = generateCardImage("Wheel of Fortune");
const world = generateCardImage("The World");
const aceOfCups = generateCardImage("Ace of Cups", "cups");
const nineOfCups = generateCardImage("Nine of Cups", "cups");
const kingOfCups = generateCardImage("King of Cups", "cups");
const aceOfPentacles = generateCardImage("Ace of Pentacles", "pentacles");
const nineOfPentacles = generateCardImage("Nine of Pentacles", "pentacles");
const kingOfPentacles = generateCardImage("King of Pentacles", "pentacles");
const aceOfSwords = generateCardImage("Ace of Swords", "swords");
const nineOfSwords = generateCardImage("Nine of Swords", "swords");
const kingOfSwords = generateCardImage("King of Swords", "swords");
const aceOfWands = generateCardImage("Ace of Wands", "wands");
const nineOfWands = generateCardImage("Nine of Wands", "wands");
const kingOfWands = generateCardImage("King of Wands", "wands");
const ipuni = generateCardImage("Ipuni");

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