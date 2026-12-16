import * as React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { TermsAndRefund } from "@/components/TermsAndRefund";
import { Button } from "@/components/ui/button";
import { createPayPalOrder, loadPayPalSdk, paymentError, type PayPalOrder, type PayPalWidgets, type AgreementWidget } from "@/lib/paypal";
import { FOUR_CARD_READING, DEEP_READING, getEnabledProduct, isProductCode, type ProductCode } from "@shared/products";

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
  const [productCode] = React.useState<ProductCode>(() => selectedProductCode());
  const product = getEnabledProduct(productCode) ?? FOUR_CARD_READING;
  const deep = product.code === DEEP_READING.code;
  const productTitle = deep ? "Ipuni Tarot - Deep Reading (7 cards)" : "Ipuni Tarot - One Reading";
  const productDescription = deep
    ? "One seven-card deep tarot reading with Executive Verdict, card flow analysis and an action guide"
    : "One four-card digital tarot reading";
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
        setError(paymentError(err, "Unable to prepare PayPal checkout."));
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
  }, [methodsId, agreementId, product.code, product.priceUsd]);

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
        successUrl: `${window.location.origin}/paypal-success`,
        failUrl: `${window.location.origin}/paypal-fail`,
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
        setError(paymentError(err, "PayPal could not open. Please try again."));
      }
    } finally {
      if (!paying.current && mounted.current) setBusy(false);
    }
  };

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 p-4 pb-12">
      <div className="max-w-4xl mx-auto pt-8">
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 ghibli-title">Complete Your Purchase</h1>
          <p className="text-gray-600 ghibli-text">One little reading, just for you. Pay securely with PayPal.</p>
        </motion.header>
        <div className="mb-8"><TermsAndRefund /></div>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 ghibli-title">Order Summary</h2>
            <div className={`p-4 rounded-xl mb-4 bg-gradient-to-r ${deep ? "from-purple-100 to-indigo-100" : "from-green-100 to-emerald-100"}`}>
              <h3 className="font-semibold text-gray-800 ghibli-text">{productTitle}</h3>
              <p className="text-sm text-gray-600 mt-1">{productDescription}</p>
              <p className="text-2xl font-bold text-gray-800 mt-2" data-testid="paypal-price">USD ${product.priceUsd.toFixed(2)}</p>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              {deep ? (
                <>
                  <li>Seven cards: Core Situation, Hidden Influence, External Flow, Obstacle, Recommended Action, What to Avoid, Overall Outcome</li>
                  <li>Executive Verdict, card flow and conflict analysis, and a practical action guide</li>
                  <li>Copy, save as text, or share your full reading</li>
                </>
              ) : (
                <>
                  <li>Four cards and your personal interpretation</li>
                  <li>Past, present, future and conclusion with an overall summary</li>
                  <li>Gallery access</li>
                </>
              )}
              <li>One payment, one reading. No subscription.</li>
              <li>No membership required. Delivered on this site.</li>
            </ul>
            <p className="text-xs text-gray-600 mt-4">Use your reading in the same browser and device used for purchase. Do not clear cookies or use private browsing. If access is lost, contact support with your order number instead of paying again.</p>
          </section>
          <section className="bg-white rounded-2xl shadow-lg p-6" aria-busy={!ready && !setupFailed}>
            <h2 className="text-xl font-semibold text-gray-800 mb-4 ghibli-title flex items-center gap-2"><Globe className="w-5 h-5" />PayPal Checkout</h2>
            <label htmlFor="paypal-country" className="block text-sm font-medium text-gray-700 mb-2">Your current country or region</label>
            <select id="paypal-country" value={country} onChange={event => setCountry(event.target.value)} disabled={busy} className="w-full border border-amber-200 rounded-lg p-3 bg-amber-50 text-gray-800 mb-3">
              <option value="">Choose your country or region</option>
              {countries.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}
            </select>
            {!ready && !setupFailed && <div role="status" className="space-y-3 py-4"><div className="h-16 rounded-xl bg-amber-100 animate-pulse" /><div className="h-8 rounded-lg bg-amber-50 animate-pulse" /><p className="text-sm text-gray-600">Preparing secure checkout…</p></div>}
            <div id={methodsId} />
            <div id={agreementId} />
            {error && <div role="alert" className="my-4 rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800 break-words">{error}</div>}
            {setupFailed ? <Button onClick={() => window.location.reload()} variant="outline" className="w-full">Reload checkout</Button> : <>
              <Button onClick={pay} disabled={!ready || agreed === false || !country || busy} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white mt-4" data-testid="button-paypal-pay">
                {busy ? "Opening PayPal…" : `Pay USD $${product.priceUsd.toFixed(2)} with PayPal`}
              </Button>
              <p className="text-xs text-gray-500 mt-3">Choose your country and accept the required terms to continue. Your reading is available after payment is confirmed.</p>
            </>}
          </section>
        </div>
        {!busy && <div className="text-center mt-8"><Link href="/" className="text-gray-600 hover:text-gray-800">Cancel and return to home</Link></div>}
      </div>
    </main>
  );
}
