// Random welcome card images for the first page - New WebP collection
import magician from "@assets/magician_1752564398946.webp";
import hierophant from "@assets/hierophant_1752564398943.webp";
import chariot from "@assets/chariot_1752564398941.webp";
import strength from "@assets/strength_1752564398946.webp";
import justice from "@assets/justice_1752564398945.webp";
import hangedMan from "@assets/hanged man_1752564398942.webp";
import death from "@assets/death_1752564398942.webp";
import temperance from "@assets/temperance_1752564398947.webp";
import devil from "@assets/the devil_1752564398948.webp";
import sun from "@assets/sun_1752564398947.webp";
import judgement from "@assets/judgement_1752564398945.webp";
import theTower from "@assets/the tower_1752564826841.webp";
import wheelOfFortune from "@assets/wheel of fortune_1752564826842.webp";
import world from "@assets/world_1752564826843.webp";
import aceOfCups from "@assets/ace of cups_1752564849347.webp";
import nineOfCups from "@assets/nine of cups_1752564849353.webp";
import kingOfCups from "@assets/king of cups_1752564849351.webp";
import aceOfPentacles from "@assets/ace of pentacles_1752565151574.webp";
import nineOfPentacles from "@assets/nine of pentacles_1752565151578.webp";
import kingOfPentacles from "@assets/king of pentacles_1752565151578.webp";
import aceOfSwords from "@assets/ace of swords_1752565468162.webp";
import nineOfSwords from "@assets/nine of swords_1752565468165.webp";
import kingOfSwords from "@assets/king of swords_1752565468164.webp";
import aceOfWands from "@assets/ace of wands_1752565873505.webp";
import nineOfWands from "@assets/nine of wands_1752565873509.webp";
import kingOfWands from "@assets/king of wands_1752565873508.webp";
import ipuni from "@assets/ipuni_1752564398944.webp";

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