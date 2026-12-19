import { motion } from "framer-motion";
import * as React from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { TAROT_CARDS, generateRandomPosition } from "@/lib/tarot-cards";
import { TarotCard } from "@shared/schema";
import ImageModal from "@/components/image-modal";
import ShareReading from "@/components/share-reading";
import { LanguageSelector } from "@/components/language-selector";
import HomepageReadingExample from "@/components/homepage-reading-example";
import { useLanguage } from "@/hooks/useLanguage";
import { accountCanRead } from "@/hooks/useSubscription";
import { getDailyCardContent } from "@/lib/daily-fortune-message";
import { DAILY_COPY, dailyLanguage } from "@/lib/daily-fortune-copy";
import { FUNNEL_COPY } from "@/lib/funnel-copy";
import { CARD_BACK_SVG } from "@/lib/card-back";
import { DAILY_TOPICS, dailyTopicKey, getIpuniOneLiner, type DailyTopic } from "@/lib/daily-fortune-ipuni";
import { cardIdFromUrl, readSavedDailyCard, saveDailyCard } from "@/lib/daily-fortune-storage";
import { buildCheckoutPackage, checkoutPathFor } from "@/lib/checkout-package";
import { localeHome, withLocale } from "@/lib/locale";
import { DEEP_READING, type ProductCode } from "@shared/products";
import "./daily-fortune.css";
import { trackAnalyticsAction } from "@/lib/analytics";

export function DailyFortune() {
  const [selectedCard, setSelectedCard] = React.useState<TarotCard | null>(null);
  const [cardPosition, setCardPosition] = React.useState<'upright' | null>(null);
  const [isRevealed, setIsRevealed] = React.useState(false);
  const [topic, setTopic] = React.useState<DailyTopic>('today');
  const [showImageModal, setShowImageModal] = React.useState(false);
  const [busyUpsell, setBusyUpsell] = React.useState<ProductCode | null>(null);
  const [, setLocation] = useLocation();
  const { t, language } = useLanguage();
  const lang = dailyLanguage(language);
  const copy = DAILY_COPY[lang];
  const funnel = FUNNEL_COPY[lang];
  const reading = selectedCard ? getDailyCardContent(selectedCard, lang) : null;
  const oneLiner = selectedCard && reading
    ? getIpuniOneLiner({ name: reading.name, keywords: reading.keywords, advice: reading.advice }, lang, topic)
    : "";

  const resultRef = React.useRef<HTMLDivElement>(null);
  const shouldScroll = React.useRef(false);
  const hasDrawn = React.useRef(false);

  // ?card=<id>로 받은 공유 결과, 또는 같은 날 저장해 둔 오늘의 카드를 복원합니다.
  React.useEffect(() => {
    const sharedId = cardIdFromUrl();
    if (sharedId !== null) {
      const sharedCard = TAROT_CARDS.find(card => card.id === sharedId);
      if (sharedCard) {
        setSelectedCard(sharedCard);
        setCardPosition('upright');
        setIsRevealed(true);
        return;
      }
    }
    const saved = readSavedDailyCard();
    if (saved) {
      const savedCard = TAROT_CARDS.find(card => card.id === saved.cardId);
      if (savedCard) {
        setSelectedCard(savedCard);
        setCardPosition('upright');
        setTopic(saved.topic);
        setIsRevealed(true);
      }
    }
  }, []);

  const drawCard = React.useCallback((current: TarotCard | null, chosenTopic: DailyTopic) => {
    const randomIndex = Math.floor(Math.random() * TAROT_CARDS.length);
    let card = TAROT_CARDS[randomIndex];
    // 다시 뽑았을 때 바로 같은 카드가 나오지 않게 한 칸 옆 카드로 이동합니다.
    if (current && card.id === current.id) card = TAROT_CARDS[(randomIndex + 1) % TAROT_CARDS.length];

    hasDrawn.current = true;
    shouldScroll.current = true;
    setSelectedCard(card);
    setCardPosition(generateRandomPosition());
    setIsRevealed(true);
    saveDailyCard(card.id, chosenTopic);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("card", String(card.id));
      window.history.replaceState({}, "", url.pathname + url.search);
    } catch { /* URL update is optional */ }
  }, []);

  const handleDraw = () => {
    trackAnalyticsAction("free_reading_start", lang);
    drawCard(selectedCard, topic);
  };

  const handleRedraw = () => {
    trackAnalyticsAction("free_reading_start", lang);
    drawCard(selectedCard, topic);
  };

  const handleTopic = (next: DailyTopic) => {
    setTopic(next);
    if (selectedCard) saveDailyCard(selectedCard.id, next);
  };

  React.useEffect(() => {
    if (hasDrawn.current && isRevealed && selectedCard && reading) {
      trackAnalyticsAction("free_reading_complete", lang);
    }
  }, [isRevealed, selectedCard]);

  // 카드가 공개되면 결과 영역으로 부드럽게 자동 스크롤합니다.
  React.useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    const timer = window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [selectedCard, isRevealed]);

  const handleCardClick = () => {
    if (selectedCard) {
      setShowImageModal(true);
    }
  };

  // 무료 결과의 4장/7장 버튼: 홈으로 돌아가 다시 고르게 하지 않고,
  // 이용권이 있으면 바로 질문 단계로, 없으면 그 상품의 결제 화면으로 갑니다.
  const handleUpsell = async (code: ProductCode) => {
    if (busyUpsell) return;
    setBusyUpsell(code);
    trackAnalyticsAction("upsell_click", lang);
    try {
      try {
        const res = await fetch("/api/reading/account");
        if (res.ok) {
          const account = await res.json();
          const canRead = code === DEEP_READING.code
            ? (account?.deepCredits ?? 0) > 0
            : accountCanRead(account);
          if (canRead) {
            setLocation(code === DEEP_READING.code ? "/?startReading=1&product=DEEP_1" : "/?startReading=1");
            return;
          }
        }
      } catch { /* 계정 확인 실패 시 결제 화면으로 이어갑니다 */ }

      const pkg = buildCheckoutPackage(code, lang);
      try { localStorage.setItem("checkout_package", JSON.stringify(pkg)); } catch { /* ignore */ }
      trackAnalyticsAction("purchase_click", lang);
      window.location.href = checkoutPathFor(lang);
    } finally {
      setBusyUpsell(null);
    }
  };

  const sharePath = selectedCard
    ? `${withLocale("/daily-fortune", lang)}?card=${selectedCard.id}`
    : withLocale("/daily-fortune", lang);

  const topicChips = (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label={copy.topicLabel}>
      {DAILY_TOPICS.map(item => {
        const active = topic === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => handleTopic(item)}
            aria-pressed={active}
            className={`rounded-full border px-3 py-1.5 text-sm sm:text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${
              active
                ? 'border-amber-500 bg-amber-500 font-semibold text-white shadow-sm'
                : 'border-amber-200 bg-white/80 text-amber-800 hover:bg-amber-50'
            }`}
            data-testid={`topic-${item}`}
          >
            {copy[dailyTopicKey(item)]}
          </button>
        );
      })}
    </div>
  );

  return (
    <div lang={lang === "zh" ? "zh-Hans" : lang} className="daily-fortune-page min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-4 sm:py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 상단: 작은 홈 링크 + 언어 선택 */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            href={localeHome(lang)}
            className="inline-flex items-center gap-1 text-sm font-medium text-amber-800 underline underline-offset-4 hover:text-amber-950"
            data-testid="link-daily-home"
          >
            ← {copy.backHome}
          </Link>
          <LanguageSelector />
        </div>

        {/* 헤더: 카드가 공개되면 제목을 작게 접어 결과가 첫 화면에 바로 보이게 합니다 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center ${isRevealed ? "mb-4" : "mb-6 sm:mb-10"}`}
        >
          <h1 className={`ghibli-title ${isRevealed ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl md:text-5xl"} mb-2 text-amber-900`}>
            🌟 {t('singleCardReading')} 🌟
          </h1>
          {!isRevealed && (
            <p className="ghibli-text text-base sm:text-xl text-amber-700">
              {copy.intro}
            </p>
          )}
        </motion.div>

        {!isRevealed ? (
          /* 카드 뽑기 섹션 */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="mb-5">
              <p className="ghibli-text mb-2 text-sm text-amber-800 sm:text-base">{copy.topicLabel}</p>
              {topicChips}
            </div>

            <motion.div
              className="mb-5"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <button
                type="button"
                className="group relative mx-auto block w-52 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700 sm:w-60"
                onClick={handleDraw}
                aria-label={copy.draw}
                data-testid="card-select"
              >
                <img
                  src={CARD_BACK_SVG}
                  alt=""
                  className="w-full aspect-[2/3] rounded-2xl object-cover shadow-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02]"
                />
              </button>
              <p className="ghibli-text mt-4 text-center text-base text-amber-700 sm:text-lg">
                {t('mysticalCardWaiting')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                onClick={handleDraw}
                className="ghibli-button rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 text-lg text-white shadow-lg transition-all duration-300 hover:from-amber-600 hover:to-orange-600 hover:shadow-xl sm:px-8 sm:text-xl"
                data-testid="button-start-reading"
              >
                ✨ {copy.draw} ✨
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          /* 결과 표시 섹션 */
          <motion.div
            ref={resultRef}
            style={{ scrollMarginTop: "84px" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5 sm:space-y-6"
          >
            {/* 선택된 카드 */}
            <div className="text-center">
              <motion.div
                key={selectedCard?.id ?? "card"}
                initial={{ scale: 0.85, opacity: 0, rotateY: -12 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-block"
              >
                <button
                  type="button"
                  className="mx-auto block w-36 cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700 sm:w-44"
                  onClick={handleCardClick}
                  aria-label={copy.tapHint}
                  data-testid="daily-card-image"
                >
                  <img
                    src={selectedCard?.imageUrl}
                    alt={reading?.name}
                    className="w-full aspect-[2/3] rounded-xl object-cover shadow-lg transition-shadow duration-300 hover:shadow-xl"
                  />
                </button>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="ghibli-title mt-3 text-xl text-amber-800 sm:text-2xl"
                >
                  {reading?.name}
                </motion.p>
              </motion.div>
            </div>

            {/* 고민 선택 칩 (결과에서도 바꿀 수 있어요) */}
            <div className="text-center" data-testid="daily-topic-chips">
              {topicChips}
            </div>

            {/* 이푸니의 한마디 — 결과 상단의 짧은 사전 요약 */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl border-2 border-amber-200 bg-white/90 px-4 py-4 shadow-sm sm:px-6 sm:py-5"
              data-testid="ipuni-one-liner"
            >
              <div className="flex items-start gap-3 text-left">
                <img
                  src="/ipuni-new-192.png"
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover shadow-sm ring-2 ring-amber-200 sm:h-12 sm:w-12"
                />
                <div className="min-w-0">
                  <p className="ghibli-title text-sm font-bold text-amber-700 sm:text-base">{copy.ipuniLabel}</p>
                  <p className="ghibli-text mt-1 text-amber-900 sm:text-lg" data-testid="text-ipuni-one-liner">
                    {oneLiner}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 해석 */}
            {selectedCard && cardPosition && reading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="daily-reading ghibli-card bg-white/90 p-5 backdrop-blur-sm sm:p-8"
                data-testid="daily-reading-result"
              >
                <h3 className="ghibli-title mb-3 text-center text-xl text-amber-800 sm:text-2xl">
                  🌸 {t('todaysMessage')} 🌸
                </h3>
                <div className="daily-reading-body ghibli-text space-y-4 text-amber-700 sm:text-lg">
                  <h4 className="text-center font-semibold">{copy.core}</h4>
                  <p className="ghibli-title mb-3 text-center text-lg font-semibold sm:text-xl">
                    {reading.keywords}
                  </p>
                  <div className="space-y-5">
                    {(["meaning", "advice", "caution"] as const).map((section) => (
                      <section key={section}>
                        <h4 className="mb-1.5 font-semibold">{copy[section]}</h4>
                        <p className="ghibli-text">{reading[section]}</p>
                      </section>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 유료 리딩 업셀: 4장 메인 버튼 하나 + 7장은 작은 텍스트 링크 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="ghibli-card rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 p-5 text-center sm:p-7"
              data-testid="upsell-four-card"
            >
              <p className="ghibli-text mb-1.5 text-xs font-bold tracking-wide text-purple-700">
                ✨ {funnel.upsell.eyebrow}
              </p>
              <h3 className="ghibli-title mb-2 text-lg font-bold text-amber-800 sm:text-2xl">
                {funnel.upsell.title}
              </h3>
              <p className="ghibli-text mb-4 text-sm text-amber-700 sm:text-base">
                {funnel.upsell.body}
              </p>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={() => handleUpsell("SINGLE_1")}
                  disabled={busyUpsell !== null}
                  className="ghibli-button h-auto max-w-full whitespace-normal rounded-full border-0 py-3.5 px-5 text-base font-bold text-white shadow-lg sm:px-7 sm:text-lg"
                  data-testid="button-upsell-four-card"
                >
                  🔮 {funnel.upsell.cta}
                </Button>
              </motion.div>
              <p className="ghibli-text mt-2 text-xs text-amber-700/80">{funnel.upsell.priceNote}</p>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => handleUpsell("DEEP_1")}
                  disabled={busyUpsell !== null}
                  className="text-sm font-medium text-purple-800 underline decoration-purple-300 underline-offset-4 hover:text-purple-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 sm:text-base"
                  data-testid="button-upsell-deep"
                >
                  {funnel.upsell.deepLink}
                </button>
              </div>
            </motion.div>

            {/* 리딩 예시 — 유료 리딩에서 받는 결과의 증거 */}
            <HomepageReadingExample language={lang} />

            {/* 공유 (간결하게, 복사 링크에 ?card=<id> 포함) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="rounded-2xl border border-amber-200 bg-white/70 px-4 py-4"
              data-testid="share-block"
            >
              <ShareReading cardName={reading?.name} path={sharePath} compact />
            </motion.div>

            {/* 다시 뽑기 + 작은 홈 링크 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-3 pb-2 text-center"
            >
              <Button
                onClick={handleRedraw}
                variant="outline"
                className="rounded-full border-amber-400 bg-white font-semibold text-amber-800 hover:bg-amber-50"
                data-testid="button-redraw"
              >
                🔮 {copy.redraw}
              </Button>
              <p>
                <Link
                  href={localeHome(lang)}
                  className="text-sm text-amber-700 underline underline-offset-4 hover:text-amber-950"
                  data-testid="link-daily-result-home"
                >
                  ← {copy.home}
                </Link>
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* 이미지 모달 */}
        {selectedCard && (
          <ImageModal
            isOpen={showImageModal}
            onClose={() => setShowImageModal(false)}
            imageUrl={selectedCard.imageUrl}
            cardName={reading?.name}
            cardMeaning={reading?.keywords}
          />
        )}
      </div>
    </div>
  );
}
