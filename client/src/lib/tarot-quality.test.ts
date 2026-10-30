// Bundled with image imports stubbed by scripts/test-tarot-quality.mjs.
// No server import, database access, AI requests or payment requests.
import assert from "node:assert/strict";
import { TAROT_CARDS, COMPLETE_TAROT_DECK, generateRandomPosition, shuffleCards } from "./tarot-cards";
import { CARD_TRANSLATIONS, getCardTranslation } from "../../../shared/tarot-translations";
import { DAILY_GUIDANCE } from "./daily-card-guidance";
import { generateDailyFortuneMessage, getDailyCardContent } from "./daily-fortune-message";
import { DAILY_GUIDANCE_ASIAN } from "./daily-card-guidance-asian";
import { DAILY_COPY, DAILY_LANGUAGES } from "./daily-fortune-copy";
import { DAILY_FOOTER_COPY } from "./daily-footer-copy";
import { translations } from "../i18n/translations";

assert.equal(TAROT_CARDS.length, 78);
assert.equal(new Set(TAROT_CARDS.map(card => card.name)).size, 78);
assert.deepEqual(TAROT_CARDS.map(card => card.id), Array.from({ length: 78 }, (_, i) => i));
assert.equal(TAROT_CARDS.some(card => card.name === "Ipuni"), false);
assert.ok(COMPLETE_TAROT_DECK.find(card => card.name === "Ipuni")?.imageUrl);
assert.equal(DAILY_GUIDANCE.length, 78);
assert.equal(DAILY_GUIDANCE_ASIAN.length, 78);
for (let column = 0; column < 4; column++) {
  assert.equal(new Set(DAILY_GUIDANCE_ASIAN.map(row => row[column])).size, 78);
}
assert.equal(new Set(DAILY_GUIDANCE.map(row => row[0])).size, 78);
assert.equal(new Set(DAILY_GUIDANCE.map(row => row[1])).size, 78);
for (let i = 0; i < 1000; i++) assert.equal(generateRandomPosition(), "upright");
assert.deepEqual(shuffleCards(TAROT_CARDS).map(card => card.id).sort((a, b) => a - b), TAROT_CARDS.map(card => card.id));

for (const card of TAROT_CARDS) {
  // The server's AI prompt uses this exact dictionary lookup.
  assert.ok(CARD_TRANSLATIONS[card.name], `Missing AI meaning: ${card.name}`);
  for (const lang of ["ko", "en", "ja", "zh"] as const) {
    const meaning = CARD_TRANSLATIONS[card.name][lang].meaning;
    assert.ok(meaning && meaning !== "카드의 에너지");
    assert.equal(getCardTranslation(card.name, lang).meaning, meaning);
    assert.equal(generateDailyFortuneMessage(card, lang), generateDailyFortuneMessage(card, lang));
    const content = getDailyCardContent(card, lang);
    assert.ok(content, `${card.name}/${lang}: missing content`);
    for (const [field, value] of Object.entries(content)) {
      assert.ok(typeof value === "string" && value.trim().length > 0, `${card.name}/${lang}/${field}`);
    }
    const visible = content.name + "\n" + generateDailyFortuneMessage(card, lang);
    if (lang !== "ko") assert.doesNotMatch(visible, /\p{Script=Hangul}/u);
    if (lang === "ja" || lang === "zh") assert.doesNotMatch(visible, /[a-zA-Z]/);
    if (lang === "en") assert.doesNotMatch(visible, /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u);
    if (lang === "zh") assert.doesNotMatch(visible, /[\p{Script=Hiragana}\p{Script=Katakana}]/u);
    if (lang !== "ko") {
      assert.equal(content.meaning, getCardTranslation(card.name, lang).meaning);
      assert.equal(content.keywords, getCardTranslation(card.name, lang).keywords.join(" · "));
    }
  }
  const text = generateDailyFortuneMessage(card, "ko");
  assert.ok(text.includes(card.uprightMeaning));
  assert.ok(text.includes(card.uprightInterpretation));
  assert.ok(text.includes(DAILY_GUIDANCE[card.id][0]));
  assert.ok(text.includes(DAILY_GUIDANCE[card.id][1]));
  assert.ok(!text.includes(card.reversedMeaning));
}
const knight = TAROT_CARDS.find(card => card.name === "Knight of Pentacles")!;
assert.equal(knight.uprightMeaning, "근면, 신뢰성, 책임감, 인내");
assert.doesNotMatch(generateDailyFortuneMessage(knight, "ko"), /게으름|무책임|고집|정체/);
assert.equal(CARD_TRANSLATIONS["The High Priestess"], CARD_TRANSLATIONS["High Priestess"]);
assert.equal(CARD_TRANSLATIONS["The High Priestess"].ko.meaning, "직관과 내면의 지혜, 신비로운 힘");

for (const lang of DAILY_LANGUAGES) {
  const pageText = [
    ...Object.values(DAILY_COPY[lang]),
    ...["singleCardReading", "mysticalCardWaiting", "dailyFortuneButton", "todaysMessage"]
      .map(key => translations[lang][key as keyof typeof translations.ko]),
  ].join("\n");
  if (lang !== "ko") {
    assert.doesNotMatch(pageText, /\p{Script=Hangul}/u);
    assert.doesNotMatch(Object.values(DAILY_FOOTER_COPY[lang]).join("\n"), /\p{Script=Hangul}/u);
  }
  if (lang === "ja" || lang === "zh") assert.doesNotMatch(pageText, /[a-zA-Z]/);
}

// Rendering the message must not consume random values or send any request.
const originalRandom = Math.random;
const originalFetch = globalThis.fetch;
try {
  Math.random = () => { throw new Error("Random message generation is forbidden"); };
  globalThis.fetch = () => { throw new Error("Network calls are forbidden"); };
  for (const card of TAROT_CARDS) {
    for (const lang of DAILY_LANGUAGES) {
      const first = generateDailyFortuneMessage(card, lang);
      for (let i = 0; i < 10; i++) assert.equal(generateDailyFortuneMessage(card, lang), first);
    }
  }
} finally {
  Math.random = originalRandom;
  globalThis.fetch = originalFetch;
}
console.log("PASS: 78 standard cards, stable IDs/order, Ipuni asset retained, upright-only selection");
console.log("PASS: all 78 meanings resolve in 4 languages, High Priestess alias, Knight of Pentacles upright content");
console.log("PASS: 78 distinct actions/cautions, existing upright meanings retained, deterministic repeat rendering, no network");
console.log("PASS: 312 localized readings have all fields; no foreign-script mixing in reading text or page labels");
console.log("PASS: all localized footer copies omit Korean except the Korean locale; legal proper names may use Latin script");
