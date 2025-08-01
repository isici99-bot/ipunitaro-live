import { TarotCard } from "@shared/schema";

// 동적 import로 이미지를 lazy load하는 함수
const importImage = (imageName: string) => {
  return () => import(`@assets/${imageName}`).then(module => module.default);
};

// 이미지 이름만 저장하고 실제 이미지는 필요할 때 로드
interface LazyTarotCard extends TarotCard {
  imageName?: string;
}

export const lazyTarotCards: LazyTarotCard[] = [
  // Major Arcana
  {
    id: "fool",
    nameKo: "바보",
    nameEn: "The Fool",
    nameJa: "愚者",
    nameZh: "愚人",
    type: "major",
    number: 0,
    imageUrl: "", // 초기에는 빈 문자열
    imageName: "the fool_1752571831262.webp"
  },
  {
    id: "magician", 
    nameKo: "마법사",
    nameEn: "The Magician",
    nameJa: "魔術師",
    nameZh: "魔术师",
    type: "major",
    number: 1,
    imageUrl: "",
    imageName: "magician_1752571327920.webp"
  }
];

// 이미지 URL을 동적으로 로드하는 함수
export const loadCardImage = async (card: LazyTarotCard): Promise<string> => {
  if (card.imageUrl) return card.imageUrl;
  
  try {
    const imageLoader = importImage(card.imageName!);
    const imageUrl = await imageLoader();
    return imageUrl;
  } catch (error) {
    console.warn(`Failed to load image for card ${card.id}:`, error);
    return '/placeholder-card.webp'; // fallback image
  }
};

// 필요한 카드들만 이미지 로드
export const loadCardsImages = async (cards: LazyTarotCard[]): Promise<TarotCard[]> => {
  const promises = cards.map(async (card) => {
    const imageUrl = await loadCardImage(card);
    return { ...card, imageUrl };
  });
  
  return Promise.all(promises);
};