import * as React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { TermsAndRefund } from "@/components/TermsAndRefund";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { localeHome, withLocale } from "@/lib/locale";
import { createPayPalOrder, loadPayPalSdk, paymentError, type PayPalOrder, type PayPalWidgets, type AgreementWidget } from "@/lib/paypal";
import { FOUR_CARD_READING, DEEP_READING, getEnabledProduct, isProductCode, type ProductCode } from "@shared/products";

type CheckoutCopy = {
  title: string;
  subtitle: string;
  orderSummary: string;
  fourTitle: string;
  fourDesc: string;
  deepTitle: string;
  deepDesc: string;
  fourFeatures: [string, string];
  deepFeatures: [string, string, string];
  onePayment: string;
  noMembership: string;
  detailsLabel: string;
  usageNote: string;
  paypalHeading: string;
  countryLabel: string;
  countryPlaceholder: string;
  preparing: string;
  payButton: string;
  opening: string;
  reload: string;
  agreePrefix: string;
  agreeLink: string;
  agreeSuffix: string;
  cardNote: string;
  guidancePreparing: string;
  guidanceChooseCountry: string;
  guidanceAcceptTerms: string;
  guidanceReady: string;
  cancelHome: string;
  errorPrepare: string;
  errorOpen: string;
};

const COPY: Record<"ko" | "en" | "ja" | "zh", CheckoutCopy> = {
  ko: {
    title: "결제 완료하기",
    subtitle: "당신만을 위한 작은 리딩. PayPal로 안전하게 결제하세요.",
    orderSummary: "주문 요약",
    fourTitle: "이푸니타로 - 4장 리딩 1회",
    fourDesc: "4장 디지털 타로 리딩 1회",
    deepTitle: "이푸니타로 - 심층 리딩 (7장)",
    deepDesc: "핵심 답변, 카드 흐름 분석, 실천 행동 가이드가 포함된 7장 심층 타로 리딩 1회",
    fourFeatures: ["4장 카드와 맞춤 해석", "과거·현재·미래·결론과 전체 요약"],
    deepFeatures: ["7장: 현재 핵심, 숨은 영향, 외부 흐름, 장애물, 권장 행동, 피해야 할 것, 전체 결과", "핵심 답변, 카드 흐름·충돌 분석, 실천 행동 가이드", "전체 리딩 복사·텍스트 저장·공유"],
    onePayment: "1회 결제, 1회 리딩. 정기결제 없음.",
    noMembership: "회원가입 불필요. 이 사이트에서 제공됩니다.",
    detailsLabel: "포함 내용 보기",
    usageNote: "구매한 브라우저와 기기에서 리딩을 이용해 주세요. 쿠키를 삭제하거나 시크릿 브라우징을 사용하지 마세요. 접근이 불가능하면 다시 결제하지 말고 주문번호와 함께 고객센터에 문의해 주세요.",
    paypalHeading: "PayPal 결제",
    countryLabel: "현재 국가 또는 지역",
    countryPlaceholder: "국가 또는 지역 선택",
    preparing: "안전한 결제를 준비하는 중…",
    payButton: "PayPal로 USD $${price} 결제",
    opening: "PayPal 여는 중…",
    reload: "결제 페이지 새로고침",
    agreePrefix: "결제하면 ",
    agreeLink: "이용약관 및 환불규정",
    agreeSuffix: "에 동의하는 것으로 간주됩니다.",
    cardNote: "카드 또는 PayPal로 결제 — PayPal 계정 없이도 가능합니다.",
    guidancePreparing: "안전한 결제 수단을 불러오는 중입니다. 잠시만 기다려 주세요.",
    guidanceChooseCountry: "계속하려면 국가 또는 지역을 선택해 주세요.",
    guidanceAcceptTerms: "계속하려면 필수 약관에 동의해 주세요.",
    guidanceReady: "PayPal로 이동해 결제를 완료합니다. 결제가 확인되면 리딩을 이용할 수 있습니다.",
    cancelHome: "취소하고 홈으로 돌아가기",
    errorPrepare: "PayPal 결제를 준비할 수 없습니다.",
    errorOpen: "PayPal을 열지 못했습니다. 다시 시도해 주세요.",
  },
  en: {
    title: "Complete Your Purchase",
    subtitle: "One little reading, just for you. Pay securely with PayPal.",
    orderSummary: "Order Summary",
    fourTitle: "Ipuni Tarot - One Reading",
    fourDesc: "One four-card digital tarot reading",
    deepTitle: "Ipuni Tarot - Deep Reading (7 cards)",
    deepDesc: "One seven-card deep tarot reading with Executive Verdict, card flow analysis and an action guide",
    fourFeatures: ["Four cards and your personal interpretation", "Past, present, future and conclusion with an overall summary"],
    deepFeatures: ["Seven cards: Core Situation, Hidden Influence, External Flow, Obstacle, Recommended Action, What to Avoid, Overall Outcome", "Executive Verdict, card flow and conflict analysis, and a practical action guide", "Copy, save as text, or share your full reading"],
    onePayment: "One payment, one reading. No subscription.",
    noMembership: "No membership required. Delivered on this site.",
    detailsLabel: "What's included",
    usageNote: "Use your reading in the same browser and device used for purchase. Do not clear cookies or use private browsing. If access is lost, contact support with your order number instead of paying again.",
    paypalHeading: "PayPal Checkout",
    countryLabel: "Your current country or region",
    countryPlaceholder: "Choose your country or region",
    preparing: "Preparing secure checkout…",
    payButton: "Pay USD $${price} with PayPal",
    opening: "Opening PayPal…",
    reload: "Reload checkout",
    agreePrefix: "By paying you agree to our Terms of Service and ",
    agreeLink: "Refund Policy",
    agreeSuffix: ".",
    cardNote: "Pay with card or PayPal — no PayPal account needed",
    guidancePreparing: "Loading secure payment options. Please wait a moment.",
    guidanceChooseCountry: "Choose your country or region to continue.",
    guidanceAcceptTerms: "Accept the required terms to continue.",
    guidanceReady: "You'll be taken to PayPal to complete payment. Your reading is available after payment is confirmed.",
    cancelHome: "Cancel and return to home",
    errorPrepare: "Unable to prepare PayPal checkout.",
    errorOpen: "PayPal could not open. Please try again.",
  },
  ja: {
    title: "ご購入を完了する",
    subtitle: "あなただけの小さなリーディング。PayPalで安全に決済できます。",
    orderSummary: "ご注文内容",
    fourTitle: "イプニタロ - 4枚リーディング1回",
    fourDesc: "4枚のデジタルタロットリーディング1回",
    deepTitle: "イプニタロ - 深掘りリーディング（7枚）",
    deepDesc: "核心の答え、カードの流れ分析、実践アクションガイド付きの7枚深掘りタロットリーディング1回",
    fourFeatures: ["4枚のカードとあなた専用の解釈", "過去・現在・未来・結論と全体のまとめ"],
    deepFeatures: ["7枚：現在の核心、隠れた影響、外部の流れ、障害、推奨される行動、避けるべきこと、全体的な結果", "核心の答え、カードの流れと葛藤の分析、実践アクションガイド", "全文をコピー・テキスト保存・共有"],
    onePayment: "1回の決済で1回のリーディング。定期購読なし。",
    noMembership: "会員登録不要。このサイトで提供されます。",
    detailsLabel: "内容を見る",
    usageNote: "購入したブラウザと端末でリーディングをご利用ください。Cookieを削除したり、プライベートブラウジングを使用したりしないでください。アクセスできなくなった場合は、再度支払う前に注文番号を添えてサポートへご連絡ください。",
    paypalHeading: "PayPal チェックアウト",
    countryLabel: "現在の国または地域",
    countryPlaceholder: "国または地域を選択",
    preparing: "安全な決済を準備しています…",
    payButton: "PayPalで USD $${price} を支払う",
    opening: "PayPalを開いています…",
    reload: "チェックアウトを再読み込み",
    agreePrefix: "お支払いにより",
    agreeLink: "利用規約・返金規定",
    agreeSuffix: "に同意したものとみなされます。",
    cardNote: "クレジットカードまたはPayPalで支払い可能 — PayPalアカウント不要",
    guidancePreparing: "安全な支払い方法を読み込んでいます。しばらくお待ちください。",
    guidanceChooseCountry: "続行するには国または地域を選択してください。",
    guidanceAcceptTerms: "続行するには必須の規約に同意してください。",
    guidanceReady: "PayPalの決済ページへ移動します。決済が確認されるとリーディングが利用可能になります。",
    cancelHome: "キャンセルしてホームに戻る",
    errorPrepare: "PayPal決済を準備できませんでした。",
    errorOpen: "PayPalを開けませんでした。もう一度お試しください。",
  },
  zh: {
    title: "完成购买",
    subtitle: "专属于你的一次小小解读。使用 PayPal 安全支付。",
    orderSummary: "订单摘要",
    fourTitle: "伊普尼塔罗 - 四张牌解读一次",
    fourDesc: "一次四张牌数字塔罗解读",
    deepTitle: "伊普尼塔罗 - 深度解读（7张）",
    deepDesc: "一次七张牌深度塔罗解读，包含核心答案、牌面流向分析与行动指南",
    fourFeatures: ["四张牌与专属解读", "过去、现在、未来、结论及整体总结"],
    deepFeatures: ["七张牌：当前核心、隐藏影响、外部流向、障碍、建议行动、应避免之事、整体结果", "核心答案、牌面流向与冲突分析、实用行动指南", "复制、保存为文本或分享完整解读"],
    onePayment: "一次支付，一次解读。无订阅。",
    noMembership: "无需注册会员，在本网站即可使用。",
    detailsLabel: "查看包含内容",
    usageNote: "请使用购买时的同一浏览器和设备查看解读。请勿清除 Cookie 或使用隐私浏览。如无法访问，请联系客服并提供订单号，不要重复付款。",
    paypalHeading: "PayPal 结账",
    countryLabel: "你当前所在的国家或地区",
    countryPlaceholder: "选择国家或地区",
    preparing: "正在准备安全结账…",
    payButton: "使用 PayPal 支付 USD $${price}",
    opening: "正在打开 PayPal…",
    reload: "重新加载结账",
    agreePrefix: "付款即表示你同意我们的",
    agreeLink: "服务条款与退款政策",
    agreeSuffix: "。",
    cardNote: "可使用银行卡或 PayPal 付款 — 无需 PayPal 账户",
    guidancePreparing: "正在加载安全的付款方式，请稍候。",
    guidanceChooseCountry: "请选择国家或地区以继续。",
    guidanceAcceptTerms: "请同意必需条款以继续。",
    guidanceReady: "你将前往 PayPal 完成付款。付款确认后即可使用解读。",
    cancelHome: "取消并返回首页",
    errorPrepare: "无法准备 PayPal 结账。",
    errorOpen: "无法打开 PayPal，请重试。",
  },
};

function selectedProductCode(): ProductCode {
  try {
    const stored = localStorage.getItem("checkout_package");
    const parsed = stored ? JSON.parse(stored) : null;
    const raw = parsed?.productCode ?? parsed?.code;
    if (raw && isProductCode(raw) && getEnabledProduct(raw)) return raw;
  } catch { /* fall back to the four-card reading */ }
  return FOUR_CARD_READING.code;
}

// ISO-3166 country choices: the buyer supplies their actual location, never
// inferred from language or replaced with a fabricated shipping address.
const countryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const regionNames = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
const countries = countryCodes.map(code => ({ code, name: regionNames?.of(code) || code })).sort((a, b) => a.name.localeCompare(b.name));

export default function GlobalCheckout() {
  const { language } = useLanguage();
  const copy = COPY[language] ?? COPY.en;
  const [productCode] = React.useState<ProductCode>(() => selectedProductCode());
  const product = getEnabledProduct(productCode) ?? FOUR_CARD_READING;
  const deep = product.code === DEEP_READING.code;
  const productTitle = deep ? copy.deepTitle : copy.fourTitle;
  const productDescription = deep ? copy.deepDesc : copy.fourDesc;
  const policyHref = withLocale("/refund-policy", language);
  const homeHref = localeHome(language);
  const [ready, setReady] = React.useState(false);
  // V2 emits changes only, not the initially rendered agreement status.
  // Until a change arrives, let requestPayment validate the widget's own
  // required terms. Treating "unknown" as false traps pre-checked widgets.
  const [agreed, setAgreed] = React.useState<boolean | null>(null);
  const [country, setCountry] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [setupFailed, setSetupFailed] = React.useState(false);
  const instance = React.useRef<{ widgets: PayPalWidgets; agreement: AgreementWidget; order: PayPalOrder } | null>(null);
  const orderRequest = React.useRef<Promise<PayPalOrder> | null>(null);
  const teardown = React.useRef<Promise<void>>(Promise.resolve());
  const paying = React.useRef(false);
  const mounted = React.useRef(false);
  const uniqueId = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const methodsId = `paypal-methods-${uniqueId}`;
  const agreementId = `paypal-agreement-${uniqueId}`;

  // Toss SDK errors can arrive in Korean (e.g. "알 수 없는 에러가 발생했습니다.").
  // On non-Korean pages show the page's own localized message instead.
  const errorText = React.useCallback((err: unknown, fallback: string) => {
    const message = paymentError(err, fallback);
    if (language !== "ko" && /[\uac00-\ud7a3]/.test(message)) return fallback;
    return message;
  }, [language]);

  React.useEffect(() => {
    mounted.current = true;
    let cancelled = false;
    let methods: { destroy(): Promise<void> } | undefined;
    let agreement: AgreementWidget | undefined;
    const previousTeardown = teardown.current;
    const setup = (async () => {
      await previousTeardown;
      if (cancelled) return;
      orderRequest.current ??= createPayPalOrder(product.code);
      const [order, factory] = await Promise.all([orderRequest.current, loadPayPalSdk()]);
      if (cancelled) return;
      const widgets = factory(order.clientKey).widgets({ customerKey: order.customerKey });
      await widgets.setAmount({ currency: "USD", value: product.priceUsd });
      if (cancelled) return;
      methods = await widgets.renderPaymentMethods({ selector: `#${methodsId}`, variantKey: order.variantKey });
      if (cancelled) return;
      // Toss renders the required agreement in the language configured for
      // this variantKey in the Toss admin. Do not invent an unknown variant.
      agreement = await widgets.renderAgreement({ selector: `#${agreementId}`, variantKey: "AGREEMENT" });
      if (cancelled) return;
      agreement.on("agreementStatusChange", status => {
        if (!cancelled) setAgreed(status.agreedRequiredTerms);
      });
      instance.current = { widgets, agreement, order };
      setReady(true);
    })().catch(err => {
      if (!cancelled) {
        instance.current = null;
        setReady(false);
        setSetupFailed(true);
        setError(errorText(err, copy.errorPrepare));
      }
    });
    return () => {
      cancelled = true;
      mounted.current = false;
      instance.current = null;
      // Wait for pending renders before destruction; a replay waits for this
      // teardown before rendering, avoiding overlapping SDK widget instances.
      teardown.current = setup.then(async () => {
        await Promise.allSettled([methods?.destroy(), agreement?.destroy()]);
      });
    };
  }, [methodsId, agreementId, product.code, product.priceUsd, copy.errorPrepare, errorText]);

  const pay = async () => {
    if (paying.current || !ready || agreed === false || !country || !instance.current) return;
    paying.current = true;
    setBusy(true);
    setError("");
    try {
      const { widgets, order } = instance.current;
      await widgets.requestPayment({
        orderId: order.orderId,
        orderName: order.orderName,
        successUrl: `${window.location.origin}${withLocale("/paypal-success", language)}`,
        failUrl: `${window.location.origin}${withLocale("/paypal-fail", language)}`,
        foreignEasyPay: {
          country,
          products: [{ name: order.orderName, quantity: 1, unitAmount: product.priceUsd, currency: "USD", description: productDescription }],
          // PayPal STC Gaming/Digital Goods pack exempts sender profile fields
          // for guest checkout. No account identity or shipping is invented.
        },
      });
      // A resolved redirect request is NOT a confirmed purchase. Keep locked
      // until navigation; never award credits or synthesize a success.
    } catch (err) {
      paying.current = false;
      if (mounted.current) {
        setBusy(false);
        setError(errorText(err, copy.errorOpen));
      }
    } finally {
      if (!paying.current && mounted.current) setBusy(false);
    }
  };

  const guidance = !ready
    ? copy.guidancePreparing
    : !country
      ? copy.guidanceChooseCountry
      : agreed === false
        ? copy.guidanceAcceptTerms
        : copy.guidanceReady;
  const priceText = product.priceUsd.toFixed(2);

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 p-4 pb-12">
      <div className="max-w-4xl mx-auto pt-2 sm:pt-8">
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-3 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1 sm:mb-2 ghibli-title">{copy.title}</h1>
          <p className="text-sm sm:text-base text-gray-600 ghibli-text">{copy.subtitle}</p>
        </motion.header>
        <div className="grid md:grid-cols-2 gap-4 sm:gap-8 items-start">
          <section className="bg-white rounded-2xl shadow-lg p-4 sm:p-6" data-testid="order-summary">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-4 ghibli-title">{copy.orderSummary}</h2>
            <div className={`p-3 sm:p-4 rounded-xl mb-2 sm:mb-4 bg-gradient-to-r ${deep ? "from-purple-100 to-indigo-100" : "from-green-100 to-emerald-100"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-800 ghibli-text text-base sm:text-lg">{productTitle}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">{productDescription}</p>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-gray-800 whitespace-nowrap" data-testid="paypal-price">USD ${priceText}</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <ul className="space-y-2 text-sm text-gray-600">
                {(deep ? copy.deepFeatures : copy.fourFeatures).map((feature) => <li key={feature}>{feature}</li>)}
                <li>{copy.onePayment}</li>
                <li>{copy.noMembership}</li>
              </ul>
              <p className="text-xs text-gray-600 mt-4">{copy.usageNote}</p>
            </div>
            <details className="mt-2 text-xs text-gray-600 sm:hidden">
              <summary className="cursor-pointer font-medium text-amber-800">{copy.detailsLabel}</summary>
              <ul className="mt-2 space-y-1">
                {(deep ? copy.deepFeatures : copy.fourFeatures).map((feature) => <li key={feature}>{feature}</li>)}
                <li>{copy.onePayment}</li>
                <li>{copy.noMembership}</li>
              </ul>
              <p className="mt-2">{copy.usageNote}</p>
            </details>
          </section>
          <section className="bg-white rounded-2xl shadow-lg p-4 sm:p-6" aria-busy={!ready && !setupFailed}>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 ghibli-title flex items-center gap-2"><Globe className="w-5 h-5" />{copy.paypalHeading}</h2>
            <label htmlFor="paypal-country" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">{copy.countryLabel}</label>
            <select id="paypal-country" value={country} onChange={event => setCountry(event.target.value)} disabled={busy} className="w-full border border-amber-200 rounded-lg p-2.5 sm:p-3 bg-amber-50 text-gray-800 mb-2 sm:mb-3">
              <option value="">{copy.countryPlaceholder}</option>
              {countries.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}
            </select>
            {!ready && !setupFailed && <div role="status" className="space-y-3 py-4"><div className="h-16 rounded-xl bg-amber-100 animate-pulse" /><div className="h-8 rounded-lg bg-amber-50 animate-pulse" /><p className="text-sm text-gray-600">{copy.preparing}</p></div>}
            <div id={methodsId} />
            <p className="text-xs text-gray-600 mt-2 sm:mt-3 mb-1">
              {copy.agreePrefix}
              <Link href={policyHref} className="text-amber-700 underline hover:text-amber-900">{copy.agreeLink}</Link>
              {copy.agreeSuffix}
            </p>
            <div id={agreementId} />
            {error && <div role="alert" className="my-4 rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800 break-words">{error}</div>}
            {setupFailed ? <Button onClick={() => window.location.reload()} variant="outline" className="w-full">{copy.reload}</Button> : <>
              <Button onClick={pay} disabled={!ready || agreed === false || !country || busy} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white mt-4" data-testid="button-paypal-pay">
                {busy ? copy.opening : copy.payButton.replace("${price}", priceText)}
              </Button>
              <p className="text-xs font-medium text-amber-800 mt-2 text-center" data-testid="text-card-payment-note">{copy.cardNote}</p>
              <p className="text-xs text-gray-500 mt-2" data-testid="text-checkout-guidance">{guidance}</p>
            </>}
          </section>
        </div>
        <div className="mt-6 sm:mt-8">
          <TermsAndRefund compact />
        </div>
        {!busy && <div className="text-center mt-6"><Link href={homeHref} className="text-gray-600 hover:text-gray-800">{copy.cancelHome}</Link></div>}
      </div>
    </main>
  );
}
