// Random welcome card images for the first page
import world2 from "@assets/world2_1750916786041.webp";
import tower from "@assets/tower_1750916844755.webp";
import lovers2 from "@assets/lovers2_1750916929160.png";
import magician from "@assets/magician_1750916944560.png";
import hangedMan from "@assets/hanged man_1750917005419.png";
import devil from "@assets/devil_1750917092159.png";
import empress from "@assets/empress_1750917109381.png";
import sun2 from "@assets/sun2_1750917126206.png";
import wheelOfFortune from "@assets/wheel of fortune_1750917146651.png";

export const WELCOME_CARDS = [
  {
    image: world2,
    name: "The World",
    nameKo: "세계"
  },
  {
    image: tower,
    name: "The Tower", 
    nameKo: "타워"
  },
  {
    image: lovers2,
    name: "The Lovers",
    nameKo: "연인"
  },
  {
    image: magician,
    name: "The Magician",
    nameKo: "마법사"
  },
  {
    image: hangedMan,
    name: "The Hanged Man",
    nameKo: "매달린 남자"
  },
  {
    image: devil,
    name: "The Devil",
    nameKo: "악마"
  },
  {
    image: empress,
    name: "The Empress",
    nameKo: "여황제"
  },
  {
    image: sun2,
    name: "The Sun",
    nameKo: "태양"
  },
  {
    image: wheelOfFortune,
    name: "Wheel of Fortune",
    nameKo: "운명의 수레바퀴"
  }
];

export function getRandomWelcomeCard() {
  const randomIndex = Math.floor(Math.random() * WELCOME_CARDS.length);
  return WELCOME_CARDS[randomIndex];
}