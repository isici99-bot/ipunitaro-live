import { useState } from 'react';

interface QuestionInputProps {
  onSubmit: (question: string, situation: string) => void;
}

export default function QuestionInput({ onSubmit }: QuestionInputProps) {
  const [question, setQuestion] = useState('');
  const [selectedSituation, setSelectedSituation] = useState('');

  const situations = [
    { id: 'love', name: '연애', icon: '💕' },
    { id: 'career', name: '직장/진로', icon: '💼' },
    { id: 'health', name: '건강', icon: '🏥' },
    { id: 'money', name: '금전/재물', icon: '💰' },
    { id: 'family', name: '가족/인간관계', icon: '👨‍👩‍👧‍👦' },
    { id: 'study', name: '학업/성장', icon: '📚' },
    { id: 'general', name: '일반운세', icon: '🔮' },
    { id: 'dreams', name: '꿈/영감', icon: '🌟' }
  ];

  const handleSubmit = () => {
    if (question.trim() || selectedSituation) {
      onSubmit(question.trim(), selectedSituation || 'general');
    }
  };

  const handleSituationSelect = (situationId: string) => {
    setSelectedSituation(situationId);
    // 상황 선택 시 바로 진행
    onSubmit(question.trim(), situationId);
  };

  return (
    <div style={{ 
      background: 'white', 
      padding: '40px', 
      borderRadius: '8px', 
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h2 style={{ 
        fontSize: '1.8rem', 
        fontWeight: 'bold', 
        marginBottom: '20px',
        color: '#b45309',
        textAlign: 'center'
      }}>
        질문이나 상황을 선택해주세요
      </h2>
      
      {/* 질문 입력 */}
      <div style={{ marginBottom: '30px' }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '10px',
          fontWeight: '600',
          color: '#374151'
        }}>
          궁금한 것이 있다면 질문해주세요 (선택사항)
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="예: 새로운 직장으로 이직해도 될까요?"
          style={{
            width: '100%',
            minHeight: '100px',
            padding: '12px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '1rem',
            resize: 'vertical',
            fontFamily: 'inherit'
          }}
        />
        {question.trim() && (
          <button
            onClick={handleSubmit}
            style={{
              background: '#d97706',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            질문으로 타로 보기
          </button>
        )}
      </div>

      {/* 구분선 */}
      <div style={{ 
        textAlign: 'center', 
        margin: '30px 0',
        position: 'relative'
      }}>
        <div style={{ 
          height: '1px', 
          background: '#e5e7eb', 
          position: 'relative'
        }}>
          <span style={{ 
            background: 'white', 
            padding: '0 20px',
            color: '#6b7280',
            position: 'absolute',
            left: '50%',
            top: '-10px',
            transform: 'translateX(-50%)'
          }}>
            또는
          </span>
        </div>
      </div>

      {/* 상황 선택 */}
      <div>
        <label style={{ 
          display: 'block', 
          marginBottom: '15px',
          fontWeight: '600',
          color: '#374151'
        }}>
          상황별 타로 리딩
        </label>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px'
        }}>
          {situations.map((situation) => (
            <button
              key={situation.id}
              onClick={() => handleSituationSelect(situation.id)}
              style={{
                background: selectedSituation === situation.id ? '#fef3c7' : '#f9fafb',
                border: selectedSituation === situation.id ? '2px solid #d97706' : '2px solid #e5e7eb',
                borderRadius: '8px',
                padding: '15px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontSize: '0.95rem'
              }}
              onMouseEnter={(e) => {
                if (selectedSituation !== situation.id) {
                  e.currentTarget.style.background = '#f3f4f6';
                  e.currentTarget.style.borderColor = '#d1d5db';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedSituation !== situation.id) {
                  e.currentTarget.style.background = '#f9fafb';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                }
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>
                {situation.icon}
              </div>
              <div style={{ fontWeight: '600', color: '#374151' }}>
                {situation.name}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}