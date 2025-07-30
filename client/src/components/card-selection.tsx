import { useState, useEffect } from 'react';
import { TarotCard, SelectedCard } from '@shared/schema';

interface CardSelectionProps {
  cards: TarotCard[];
  selectedCards: SelectedCard[];
  onCardSelect: (card: TarotCard, index: number) => void;
  onRevealCards: () => void;
  isRevealing: boolean;
  question?: string;
  situation?: string;
}

export default function CardSelection({
  cards,
  selectedCards,
  onCardSelect,
  onRevealCards,
  isRevealing,
  question,
  situation
}: CardSelectionProps) {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const handleCardClick = (card: TarotCard, index: number) => {
    if (selectedCards.length < 4 && !selectedCards.find(sc => sc.card.id === card.id)) {
      onCardSelect(card, index);
      setFlippedCards(prev => [...prev, index]);
    }
  };

  const isCardSelected = (cardId: number) => {
    return selectedCards.some(sc => sc.card.id === cardId);
  };

  const positions = ['과거', '현재', '미래', '결론'];

  return (
    <div style={{ 
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* 헤더 정보 */}
      <div style={{ 
        background: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <h2 style={{ 
          fontSize: '1.8rem', 
          fontWeight: 'bold', 
          marginBottom: '10px',
          color: '#b45309'
        }}>
          카드를 선택해주세요
        </h2>
        {question && (
          <p style={{ 
            color: '#6b7280', 
            marginBottom: '10px',
            fontSize: '1rem'
          }}>
            질문: "{question}"
          </p>
        )}
        {situation && (
          <p style={{ 
            color: '#6b7280', 
            fontSize: '0.9rem'
          }}>
            상황: {situation}
          </p>
        )}
        <p style={{ 
          color: '#374151', 
          marginTop: '15px',
          fontSize: '1rem'
        }}>
          직감으로 4장의 카드를 선택해주세요 ({selectedCards.length}/4)
        </p>
      </div>

      {/* 선택된 카드 미리보기 */}
      {selectedCards.length > 0 && (
        <div style={{ 
          background: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }}>
          <h3 style={{ 
            fontSize: '1.2rem', 
            fontWeight: '600', 
            marginBottom: '15px',
            color: '#374151',
            textAlign: 'center'
          }}>
            선택한 카드
          </h3>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            {selectedCards.map((selectedCard, index) => (
              <div key={selectedCard.card.id} style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '80px',
                  height: '120px',
                  background: '#f3f4f6',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '8px',
                  border: '2px solid #d97706'
                }}>
                  <img 
                    src={selectedCard.card.imageUrl} 
                    alt={selectedCard.card.nameKo}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      borderRadius: '6px'
                    }}
                  />
                </div>
                <p style={{ 
                  fontSize: '0.8rem', 
                  color: '#6b7280',
                  margin: 0
                }}>
                  {positions[index]}
                </p>
              </div>
            ))}
            {/* 빈 슬롯 표시 */}
            {Array.from({ length: 4 - selectedCards.length }).map((_, index) => (
              <div key={`empty-${index}`} style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '80px',
                  height: '120px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  border: '2px dashed #d1d5db',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '8px'
                }}>
                  <span style={{ color: '#9ca3af', fontSize: '2rem' }}>?</span>
                </div>
                <p style={{ 
                  fontSize: '0.8rem', 
                  color: '#9ca3af',
                  margin: 0
                }}>
                  {positions[selectedCards.length + index]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 카드 그리드 */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {cards.slice(0, 9).map((card, index) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(card, index)}
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              cursor: selectedCards.length < 4 && !isCardSelected(card.id) ? 'pointer' : 'default',
              border: isCardSelected(card.id) ? '3px solid #d97706' : '3px solid transparent',
              opacity: isCardSelected(card.id) ? 0.7 : 1,
              transform: flippedCards.includes(index) ? 'rotateY(180deg)' : 'rotateY(0deg)',
              transition: 'all 0.3s ease',
              position: 'relative',
              textAlign: 'center'
            }}
          >
            {flippedCards.includes(index) ? (
              // 앞면 (선택된 카드)
              <>
                <img 
                  src={card.imageUrl} 
                  alt={card.nameKo}
                  style={{ 
                    width: '100%', 
                    height: '150px', 
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '10px'
                  }}
                />
                <h3 style={{ 
                  fontSize: '1rem', 
                  fontWeight: '600', 
                  color: '#374151',
                  margin: 0
                }}>
                  {card.nameKo}
                </h3>
              </>
            ) : (
              // 뒷면 (선택 전)
              <div style={{
                height: '200px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '2rem'
              }}>
                ✨🔮✨
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 카드 제출 버튼 */}
      {selectedCards.length === 4 && (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onRevealCards}
            disabled={isRevealing}
            style={{
              background: isRevealing ? '#9ca3af' : '#16a34a',
              color: 'white',
              padding: '15px 40px',
              borderRadius: '12px',
              border: 'none',
              fontSize: '1.2rem',
              fontWeight: '600',
              cursor: isRevealing ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            {isRevealing ? '해석 생성 중...' : '카드 해석 보기'}
          </button>
        </div>
      )}
    </div>
  );
}