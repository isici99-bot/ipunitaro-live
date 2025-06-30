// Random welcome card images for the first page - WebP only
import world2 from "@assets/world2_1750916786041.webp";
import tower from "@assets/tower_1750916844755.webp";
import lovers from "@assets/lovers_1750754236245.webp";
import magician from "@assets/magician_1750754236247.webp";
import hangedMan from "@assets/hanged man_1750753546934.webp";
import devil from "@assets/devil_1750753399568.webp";
import empress from "@assets/empress_1750753399568.webp";
import sun from "@assets/sun_1750756185942.webp";
import wheelOfFortune from "@assets/wheel of fortune_1750756404178.webp";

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