import { SelectedCard } from '@shared/schema';

interface ReadingResultsProps {
  selectedCards: SelectedCard[];
  overallReading: string;
  aiInterpretation?: string;
  onReset: () => void;
  question?: string;
  situation?: string;
}

export default function ReadingResults({
  selectedCards,
  overallReading,
  aiInterpretation,
  onReset,
  question,
  situation
}: ReadingResultsProps) {
  const positions = [
    { name: '과거', description: '지나온 상황과 배경' },
    { name: '현재', description: '현재의 상태와 상황' },
    { name: '미래', description: '다가올 변화와 기회' },
    { name: '결론', description: '최종 결과와 조언' }
  ];

  const formatReading = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <h3 key={index} style={{ 
            fontWeight: 'bold', 
            margin: '20px 0 10px 0',
            color: '#b45309',
            fontSize: '1.2rem'
          }}>
            {line.slice(2, -2)}
          </h3>
        );
      }
      return line ? (
        <p key={index} style={{ 
          margin: '8px 0', 
          lineHeight: '1.6',
          color: '#374151'
        }}>
          {line}
        </p>
      ) : (
        <br key={index} />
      );
    });
  };

  return (
    <div style={{ 
      maxWidth: '900px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* 헤더 */}
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          marginBottom: '15px',
          color: '#b45309'
        }}>
          🔮 타로 리딩 결과 🔮
        </h1>
        {question && (
          <div style={{ 
            background: '#fef3c7', 
            padding: '15px', 
            borderRadius: '8px',
            marginBottom: '15px'
          }}>
            <p style={{ 
              color: '#92400e', 
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: '600'
            }}>
              질문: "{question}"
            </p>
          </div>
        )}
        {situation && (
          <p style={{ 
            color: '#6b7280', 
            fontSize: '1rem',
            margin: 0
          }}>
            상황: {situation}
          </p>
        )}
      </div>

      {/* 선택된 카드들 */}
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          marginBottom: '25px',
          color: '#374151',
          textAlign: 'center'
        }}>
          선택된 카드
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '25px'
        }}>
          {selectedCards.map((selectedCard, index) => (
            <div 
              key={selectedCard.card.id}
              id={index === 0 ? 'current-situation-card' : undefined}
              style={{ 
                textAlign: 'center',
                background: '#f9fafb',
                padding: '20px',
                borderRadius: '12px',
                border: '2px solid #e5e7eb'
              }}
            >
              <div style={{ 
                width: '120px',
                height: '180px',
                margin: '0 auto 15px',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
              }}>
                <img 
                  src={selectedCard.card.imageUrl} 
                  alt={selectedCard.card.nameKo}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover'
                  }}
                />
              </div>
              <h3 style={{ 
                fontSize: '1.1rem', 
                fontWeight: 'bold', 
                color: '#b45309',
                margin: '0 0 8px 0'
              }}>
                {positions[index].name}
              </h3>
              <h4 style={{ 
                fontSize: '1rem', 
                fontWeight: '600', 
                color: '#374151',
                margin: '0 0 8px 0'
              }}>
                {selectedCard.card.nameKo}
              </h4>
              <p style={{ 
                fontSize: '0.85rem', 
                color: '#6b7280',
                margin: '0 0 10px 0'
              }}>
                {positions[index].description}
              </p>
              <p style={{ 
                fontSize: '0.9rem', 
                color: '#374151',
                lineHeight: '1.4',
                margin: 0
              }}>
                {selectedCard.card.uprightMeaning}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 종합 해석 */}
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          marginBottom: '20px',
          color: '#374151',
          textAlign: 'center'
        }}>
          종합 해석
        </h2>
        <div style={{ 
          fontSize: '1rem',
          lineHeight: '1.7'
        }}>
          {formatReading(aiInterpretation || overallReading)}
        </div>
      </div>

      {/* 액션 버튼들 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center',
        gap: '15px',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={onReset}
          style={{
            background: '#6366f1',
            color: 'white',
            padding: '12px 30px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          새로운 리딩
        </button>
        <button
          onClick={() => window.location.href = '/gallery'}
          style={{
            background: '#10b981',
            color: 'white',
            padding: '12px 30px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          카드 갤러리
        </button>
      </div>
    </div>
  );
}