import { COMPLETE_TAROT_DECK } from './tarot-cards';

// Get all Major Arcana cards (including Ipuni) only
export const WELCOME_CARDS = COMPLETE_TAROT_DECK.filter(card => card.type === 'major');

export function getRandomWelcomeCard() {
  const randomIndex = Math.floor(Math.random() * WELCOME_CARDS.length);
  return WELCOME_CARDS[randomIndex];
}