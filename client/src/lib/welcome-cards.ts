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
    image: ipuni,
    name: "Ipuni",
    nameKo: "이푸니"
  }
];

export function getRandomWelcomeCard() {
  const randomIndex = Math.floor(Math.random() * WELCOME_CARDS.length);
  return WELCOME_CARDS[randomIndex];
}