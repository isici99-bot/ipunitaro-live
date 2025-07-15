import { COMPLETE_TAROT_DECK } from './tarot-cards';

// Get all Major Arcana cards (including Ipuni) plus representative Pentacles cards
const majorArcana = COMPLETE_TAROT_DECK.filter(card => card.type === 'major');
const representativePentacles = COMPLETE_TAROT_DECK.filter(card => 
  card.suit === 'pentacles' && ['Ace of Pentacles', 'Nine of Pentacles', 'King of Pentacles'].includes(card.name)
);

export const WELCOME_CARDS = [...majorArcana, ...representativePentacles];

export function getRandomWelcomeCard() {
  const randomIndex = Math.floor(Math.random() * WELCOME_CARDS.length);
  return WELCOME_CARDS[randomIndex];
}