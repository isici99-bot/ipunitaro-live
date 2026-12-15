import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { SelectedCard } from "@shared/schema";
import ImageModal from "./image-modal";
import ShareReading from "./share-reading";
import { useSubscription } from "@/hooks/useSubscription";
import { useLanguage } from "@/hooks/useLanguage";
import { getCardTranslation, POSITION_TRANSLATIONS } from "@shared/tarot-translations";
import ipuniSummaryImage from "@assets/ipuni_1776779451136.webp";
import "./reading-results.css";
import { READING_UI_COPY } from "@/lib/reading-ui-copy";

interface ReadingResultsProps {
  selectedCards: SelectedCard[];
  overallReading: string;
  onNewReading: () => void;
  isLoadingAI?: boolean;
  question?: string;
  situation?: string;
}

export default function ReadingResults({ 
  selectedCards, 
  overallReading, 
  onNewReading,
  isLoadingAI = false,
  question = '',
  situation = ''
}: ReadingResultsProps) {
  const [revealedCards, setRevealedCards] = React.useState<number[]>([]);
  const [isRevealing, setIsRevealing] = React.useState(true);
  const [modalImage, setModalImage] = React.useState<{
    isOpen: boolean;
    imageUrl: string;
    cardName: string;
    cardMeaning: string;
  }>({
    isOpen: false,
    imageUrl: '',
    cardName: '',
    cardMeaning: ''
  });

  const { getCurrentTier } = useSubscription();
  const { t, language } = useLanguage();
  const situationLabels = t('situations');
  const situationLabel = Object.prototype.hasOwnProperty.call(situationLabels, situation)
    ? situationLabels[situation]
    : situation;

  // 모든 사용자 동일한 4장 카드 포지션
  const getPositionNames = () => {
    const positions = POSITION_TRANSLATIONS[language as keyof typeof POSITION_TRANSLATIONS];
    return [positions.past, positions.present, positions.future, positions.conclusion];
  };

  const handleImageClick = (card: SelectedCard, cardIndex?: number) => {
    const positions = getPositionNames();
    const positionName = cardIndex !== undefined ? positions[cardIndex] : '';
    const cardTranslation = getCardTranslation(card.name, language);
    
    setModalImage({
      isOpen: true,
      imageUrl: card.imageUrl,
      cardName: cardTranslation.name,
      cardMeaning: `${positionName ? `${positionName} • ` : ''}${cardTranslation.keywords.join(' • ')}`
    });
  };

  const closeModal = () => {
    setModalImage(prev => ({ ...prev, isOpen: false }));
  };

  const renderInterpretationWithCards = (interpretation: string, cards: SelectedCard[]) => {
    const lines = interpretation.split('\n');
    const result: React.ReactNode[] = [];
    const positions = getPositionNames();
    
    // Find the start of "마음으로 전하는 메시지" section
    const messageStartIndex = lines.findIndex(line => line.trim() === '마음으로 전하는 메시지');
    
    // If the section exists, only process lines from that section onwards
    const linesToProcess = messageStartIndex >= 0 ? lines.slice(messageStartIndex) : lines;

    // Detect the 💡 전체적인 요약 (Overall Summary) heading and render the rest as a special card
    const summaryHeadingRegex = /^💡\s*(전체적인 요약|Overall Summary|全体のまとめ|整体总结)/i;
    const summaryStart = linesToProcess.findIndex(l => summaryHeadingRegex.test(l.trim()));
    const mainLines = summaryStart >= 0 ? linesToProcess.slice(0, summaryStart) : linesToProcess;
    const summaryLines = summaryStart >= 0 ? linesToProcess.slice(summaryStart) : [];
    
    for (let i = 0; i < mainLines.length; i++) {
      const line = mainLines[i];
      
      // Check if this line is the "마음으로 전하는 메시지" header
      if (line.trim() === '마음으로 전하는 메시지') {
        result.push(
          <div key={i} className="text-center my-10 pt-8">
            <div className="ghibli-card inline-block px-10 py-5 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300 shadow-xl">
              <h3 className="ghibli-title text-2xl font-bold text-purple-700 tracking-wide">
                ✨ {line} ✨
              </h3>
            </div>
          </div>
        );
      }
      // Check if this line contains important section headers
      else if (line.trim().includes('타로가 전하는') || line.trim().includes('깊은 메세지') || line.trim().includes('깊은 메시지') ||
               line.trim().includes('종합 해석') || line.trim().includes('전체적인 흐름') || line.trim().includes('마지막 조언') ||
               line.trim().includes('당신에게 전하는') || line.trim().includes('카드들이 말하는')) {
        result.push(
          <div key={i} className="text-center my-10 pt-8">
            <div className="ghibli-card inline-block px-10 py-5 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 border-2 border-emerald-300 shadow-xl">
              <h3 className="ghibli-title text-2xl font-bold text-emerald-700 tracking-wide">
                🌟 {line.trim()} 🌟
              </h3>
            </div>
          </div>
        );
      }
      // Check if this line matches any position title (과거, 현재, 미래, 결론)
      else if (positions.includes(line.trim())) {
        result.push(
          <div key={i} className="text-center my-8">
            <div className="ghibli-card inline-block px-8 py-4 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-amber-300 shadow-lg">
              <h4 className="ghibli-title text-xl font-bold text-amber-700 tracking-wide">{line.trim()}</h4>
            </div>
          </div>
        );
      }
      // Check if line starts with a position label followed by " - " (e.g. "과거 - 시작의 설렘: 펜타클의 2 (Two of Pentacles)")
      else if (positions.some(p => line.trim().startsWith(p + ' -') || line.trim().startsWith(p + '-') || line.trim().startsWith(p + ' :') || line.trim().startsWith(p + ':'))) {
        const trimmed = line.trim();
        const matchedPos = positions.find(p => trimmed.startsWith(p))!;
        const rest = trimmed.slice(matchedPos.length).replace(/^[\s\-:]+/, '');
        const posIndex = positions.indexOf(matchedPos);
        const cardForPos = cards[posIndex];
        result.push(
          <div key={i} className="text-center mt-12 mb-6">
            <div className="ghibli-card inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-amber-300 shadow-lg">
              {cardForPos && (
                <img
                  src={cardForPos.imageUrl}
                  alt={getCardTranslation(cardForPos.name, language).name}
                  className="w-12 h-16 object-cover rounded-md shadow-md border border-amber-200 cursor-pointer hover:scale-110 transition-transform duration-200 flex-shrink-0"
                  onClick={() => handleImageClick(cardForPos)}
                />
              )}
              <div className="text-left">
                <div className="ghibli-title text-2xl font-extrabold text-amber-800 tracking-wide leading-tight">
                  {matchedPos}
                </div>
                {rest && (
                  <div className="ghibli-text text-sm text-amber-700 mt-1">
                    {rest}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }
      // 의미: / 해석: prefixed lines — render with subtle label
      else if (/^(의미|해석|Meaning|Interpretation|意味|解釈|含义|解读)\s*[:：]/i.test(line.trim())) {
        const match = line.trim().match(/^(의미|해석|Meaning|Interpretation|意味|解釈|含义|解读)\s*[:：]\s*(.*)$/i)!;
        const label = match[1];
        const body = match[2];
        result.push(
          <div key={i} className="mb-3 px-6 max-w-3xl mx-auto leading-relaxed text-amber-800 text-lg ghibli-text">
            <span className="font-bold text-amber-900 mr-2">{label}:</span>
            {body}
          </div>
        );
      }
      // Check if this line is a card name (check both Korean and translated names)
      else if (cards.find(card => 
        card.nameKo === line.trim() || 
        getCardTranslation(card.name, language).name === line.trim() ||
        card.name === line.trim()
      )) {
        const cardMatch = cards.find(card => 
          card.nameKo === line.trim() || 
          getCardTranslation(card.name, language).name === line.trim() ||
          card.name === line.trim()
        )!;
        
        result.push(
          <div key={i} className="text-center my-6">
            <div className="inline-block bg-white rounded-xl p-3 shadow-lg border border-amber-200">
              <img 
                src={cardMatch.imageUrl} 
                alt={getCardTranslation(cardMatch.name, language).name}
                className="w-20 h-28 object-cover rounded-lg mx-auto mb-2 cursor-pointer hover:scale-105 transition-transform duration-200"
                onClick={() => handleImageClick(cardMatch)}
              />
              <div className="text-amber-600 text-base font-bold ghibli-title">{getCardTranslation(cardMatch.name, language).name}</div>
            </div>
          </div>
        );
      }
      // Regular text content
      else if (line.trim()) {
        // Check if this line contains important keywords for emphasis
        const isImportantLine = line.includes('당신의') || line.includes('미래') || line.includes('운명') || 
                               line.includes('사랑') || line.includes('성공') || line.includes('희망') ||
                               line.includes('축복') || line.includes('기회');
        
        result.push(
          <div key={i} className={`mb-4 leading-relaxed text-center px-4 ${
            isImportantLine 
              ? 'text-amber-900 text-xl font-semibold ghibli-title' 
              : 'text-amber-800 text-lg ghibli-text'
          }`}>
            {line}
          </div>
        );
      }
      // Empty lines for spacing
      else {
        result.push(<div key={i} className="mb-2"></div>);
      }
    }

    // Render the 💡 전체적인 요약 section as a beautiful card with Ipuni image
    if (summaryLines.length > 0) {
      const headingLine = summaryLines[0].trim().replace(/^💡\s*/, '');
      const bodyText = summaryLines.slice(1).map(l => l.trim()).filter(Boolean).join(' ');

      result.push(
        <div key="summary-section" className="text-center mt-16 mb-8 px-4">
          <div className="ghibli-card max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 border-2 border-amber-300 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-amber-200 to-orange-200 py-5 px-8 border-b-2 border-amber-300 flex items-center justify-center gap-4">
              <img
                src={ipuniSummaryImage}
                alt="Ipuni"
                className="w-14 h-14 md:w-16 md:h-16 object-cover rounded-full border-2 border-amber-400 shadow-md flex-shrink-0"
              />
              <h3 className="ghibli-title text-2xl md:text-3xl font-extrabold text-amber-800 tracking-wide">
                {headingLine}
              </h3>
            </div>
            <div className="p-8 md:p-10">
              <p className="ghibli-text text-amber-900 text-lg md:text-xl leading-loose text-left">
                {bodyText}
              </p>
            </div>
          </div>
        </div>
      );
    }
    
    return <>{result}</>;
  };

  React.useEffect(() => {
    if (selectedCards.length >= 3) {
      setRevealedCards([]);
      setIsRevealing(true);
      
      // Reveal cards one by one
      selectedCards.forEach((_, index) => {
        setTimeout(() => {
          setRevealedCards(prev => [...prev, index]);
          if (index === selectedCards.length - 1) {
            setIsRevealing(false);
          }
        }, (index + 1) * 800);
      });
    }
  }, [selectedCards]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
      {/* Question/Situation Display */}
      {(question || situation) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <div className="ghibli-card bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200 shadow-lg max-w-4xl mx-auto">
            <div className="text-2xl mb-3">💫</div>
            <h3 className="ghibli-title text-lg font-bold text-blue-800 mb-3">
              {question ? t('yourQuestion') : t('selectedSituation')}
            </h3>
            <p className="ghibli-text text-blue-700 text-xl font-medium leading-relaxed">
              {question || situationLabel}
            </p>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: (question || situation) ? 0.3 : 0 }}
        className="text-center mb-12"
      >
        <h2 className="ghibli-title text-3xl md:text-4xl font-bold text-amber-700 mb-6 leading-relaxed glow-pulse">
          {t('yourSpecialStory')}
        </h2>
        <div className="ghibli-card inline-block px-8 py-4 rounded-full border-2 border-amber-200 bg-white/90 backdrop-blur-sm">
          <p className="ghibli-text text-amber-600 text-lg">
            {`${selectedCards.length}${language === 'en' ? ' ' : ''}${t('discovermessages')}`}
          </p>
        </div>
      </motion.div>

      {/* Variable Card Spread Layout */}
      <motion.div 
        className="grid gap-6 mb-16 max-w-7xl mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {selectedCards.map((card, index) => {
          const isRevealed = revealedCards.includes(index);
          const positions = getPositionNames();
          
          return (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, rotateY: 180, y: 30 }}
              animate={{ 
                opacity: 1, 
                rotateY: isRevealed ? 0 : 180,
                y: 0
              }}
              transition={{ 
                duration: 1.0, 
                delay: index * 0.3,
                ease: "easeOut"
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {!isRevealed ? (
                // Card back with Ghibli style
                <div className="ghibli-card tarot-back rounded-xl aspect-[2/3] flex items-center justify-center border-3 border-amber-300 shadow-xl cursor-pointer relative overflow-hidden">
                  <div className="absolute inset-3 border border-white/40 rounded-lg"></div>
                  <div className="absolute inset-6 border border-white/20 rounded-md"></div>
                  
                  <div className="text-white text-center relative z-10">
                    <div className="text-5xl mb-3 gentle-bounce">✨</div>
                    <div className="ghibli-text text-sm font-bold tracking-wider">TAROT</div>
                  </div>
                  
                  <div className="absolute inset-0 shimmer opacity-20"></div>
                </div>
              ) : (
                // Card front with Ghibli style
                <motion.div
                  className="ghibli-card bg-white/95 backdrop-blur-sm rounded-xl border-2 border-amber-200 shadow-xl overflow-hidden"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                  <div 
                    className="aspect-[2/3] relative overflow-hidden cursor-pointer group"
                    onClick={() => handleImageClick(card, index)}
                  >
                    <img
                      src={card.imageUrl}
                      alt={card.nameKo}
                      className="w-full h-full object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/10 transition-all duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                        <div className="text-white text-xl">🔍</div>
                      </div>
                    </div>
                  </div>
                  <div className="reading-results-copy p-8 text-center bg-gradient-to-b from-amber-50 to-white">
                    <h3 className="ghibli-text font-bold text-amber-800 mb-3 text-2xl">{getCardTranslation(card.name, language).name}</h3>
                    <p className="ghibli-text text-amber-600 text-lg mb-4 italic">{card.name}</p>
                    <div className="ghibli-card inline-block px-5 py-3 rounded-full bg-amber-100 border border-amber-300 mb-4">
                      <div className="ghibli-text text-amber-700 text-lg font-bold">
                        {positions[index]}
                      </div>
                    </div>
                    <div className="ghibli-text text-amber-600/80 text-lg leading-relaxed">
                      {getCardTranslation(card.name, language).keywords.join(' • ')}
                    </div>
                    <div className="ghibli-text text-amber-700 text-lg mt-3 px-2 leading-relaxed">
                      {getCardTranslation(card.name, language).meaning}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {!isRevealing && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 2.2, ease: "easeOut" }}
          className="mt-16"
        >
          <div className="ghibli-card bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-amber-200 shadow-2xl p-10 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 left-4 text-amber-300 text-2xl gentle-bounce">🌸</div>
            <div className="absolute top-4 right-4 text-amber-300 text-2xl gentle-bounce" style={{ animationDelay: '0.5s' }}>🍃</div>
            <div className="absolute bottom-4 left-4 text-amber-300 text-2xl gentle-bounce" style={{ animationDelay: '1s' }}>✨</div>
            <div className="absolute bottom-4 right-4 text-amber-300 text-2xl gentle-bounce" style={{ animationDelay: '1.5s' }}>🌟</div>
            
            <h3 className="ghibli-title text-3xl font-bold text-amber-700 mb-8 text-center glow-pulse">
              {t('completionStory')}
            </h3>
            
            {isLoadingAI ? (
              <div className="text-center py-8">
                <div className="inline-flex items-center gap-3 text-amber-600">
                  <div className="animate-spin w-6 h-6 border-4 border-amber-300 border-t-amber-600 rounded-full"></div>
                  <span className="ghibli-text text-lg">{t('aiInterpreting')}</span>
                </div>
              </div>
            ) : (
              <div className="reading-results-copy prose prose-amber max-w-none">
                <div className="ghibli-text text-amber-800 leading-relaxed text-xl">
                  {renderInterpretationWithCards(overallReading, selectedCards)}
                </div>
                <p className="text-sm text-gray-600 mt-4" data-testid="reading-ai-disclosure">
                  {READING_UI_COPY[language].aiDisclosure}
                </p>
              </div>
            )}
            
            <div className="absolute inset-0 shimmer opacity-10"></div>
          </div>

          {/* 새로운 모험 떠나기 배너 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 mb-8"
          >
            <div className="ghibli-card bg-gradient-to-r from-amber-100 via-rose-100 to-purple-100 rounded-2xl border-2 border-amber-200 shadow-xl p-8 relative overflow-hidden">
              {/* 배경 장식 */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200/30 via-rose-200/30 to-purple-200/30"></div>
              <div className="absolute top-4 left-4 text-amber-400 text-3xl gentle-bounce">🌟</div>
              <div className="absolute top-4 right-4 text-purple-400 text-3xl gentle-bounce" style={{ animationDelay: '0.5s' }}>✨</div>
              <div className="absolute bottom-4 left-4 text-rose-400 text-3xl gentle-bounce" style={{ animationDelay: '1s' }}>🌸</div>
              <div className="absolute bottom-4 right-4 text-amber-400 text-3xl gentle-bounce" style={{ animationDelay: '1.5s' }}>🍃</div>
              
              <div className="relative z-10 text-center">
                <h3 className="ghibli-title text-3xl font-bold text-amber-700 mb-4 glow-pulse">
                  {t('newAdventure')}
                </h3>
                <p className="ghibli-text text-amber-600 text-lg mb-6 leading-relaxed">
                  {t('anotherJourney').split('\n').map((line: string, i: number) => (
                    <span key={i}>
                      {line}
                      {i === 0 && <br />}
                    </span>
                  ))}
                </p>
                
                <motion.div
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={onNewReading}
                    className="ghibli-button ghibli-text text-white font-bold py-5 px-12 rounded-full shadow-xl border-0 text-xl relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {t('startNewAdventure')}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </Button>
                </motion.div>
              </div>
              
              <div className="absolute inset-0 shimmer opacity-5"></div>
            </div>
          </motion.div>

          <div className="flex flex-col items-center space-y-4">

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full rounded-2xl bg-white/70 border border-amber-200 p-6"
              data-testid="share-block"
            >
              <ShareReading cardName={selectedCards[0] ? getCardTranslation(selectedCards[0].name, language).name : undefined} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={() => window.location.href = '/gallery'}
                variant="outline"
                className="ghibli-button bg-white/80 text-amber-700 border-amber-300 hover:bg-amber-50 font-medium py-3 px-8 rounded-full text-base shadow-md ghibli-text"
              >
                {t('premiumGallery')}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Image Modal */}
      <ImageModal
        isOpen={modalImage.isOpen}
        onClose={closeModal}
        imageUrl={modalImage.imageUrl}
        cardName={modalImage.cardName}
        cardMeaning={modalImage.cardMeaning}
      />
    </div>
  );
}