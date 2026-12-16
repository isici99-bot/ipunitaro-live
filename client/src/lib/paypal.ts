import { apiRequest } from "@/lib/queryClient";
import { getEnabledProduct, type ProductCode } from "@shared/products";

export interface PayPalOrder {
  orderId: string;
  productCode: ProductCode;
  amount: number;
  currency: "USD";
  orderName: string;
  clientKey: string;
  variantKey: "ipuni-paypal";
  customerKey: string;
}

export interface AgreementWidget {
  on(event: "agreementStatusChange", callback: (status: { agreedRequiredTerms: boolean }) => void): void;
  destroy(): Promise<void>;
}

export interface PayPalWidgets {
  setAmount(amount: { currency: "USD"; value: number }): Promise<void>;
  renderPaymentMethods(options: { selector: string; variantKey: string }): Promise<{ destroy(): Promise<void> }>;
  renderAgreement(options: { selector: string; variantKey: string }): Promise<AgreementWidget>;
  requestPayment(options: {
    orderId: string;
    orderName: string;
    successUrl: string;
    failUrl: string;
    foreignEasyPay: {
      country: string;
      products: { name: string; quantity: number; unitAmount: number; currency: "USD"; description: string }[];
    };
  }): Promise<void>;
}

type StandardFactory = (key: string) => { widgets(options: { customerKey: string }): PayPalWidgets };
let sdkPromise: Promise<StandardFactory> | undefined;

// Keep this separate from any domestic SDK loader and never substitute a mock.
export function loadPayPalSdk(): Promise<StandardFactory> {
  if (sdkPromise) return sdkPromise;
  sdkPromise = new Promise<StandardFactory>((resolve, reject) => {
    const src = "https://js.tosspayments.com/v2/standard";
    let script = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    const existing = !!script;
    if (!script) {
      script = document.createElement("script");
      script.src = src;
      script.async = true;
    }
    const element = script;
    const cleanup = () => {
      clearTimeout(timeout);
      element.removeEventListener("load", loaded);
      element.removeEventListener("error", failed);
    };
    const failed = () => {
      cleanup();
      if (!existing) element.remove();
      reject(new Error("The secure payment service could not load. Please reload this page."));
    };
    const loaded = () => {
      cleanup();
      // The site already loads v1 for domestic payments. With both versions
      // present, Toss deliberately makes the unversioned factory throw.
      const factory = (window as unknown as { TossPaymentsV2?: StandardFactory }).TossPaymentsV2;
      if (factory) resolve(factory);
      else failed();
    };
    const timeout = window.setTimeout(failed, 20000);
    element.addEventListener("load", loaded);
    element.addEventListener("error", failed);
    if (!existing) document.head.appendChild(element);
    else if ((window as unknown as { TossPaymentsV2?: StandardFactory }).TossPaymentsV2) loaded();
  }).catch(error => {
    sdkPromise = undefined;
    throw error;
  });
  return sdkPromise;
}

export function paymentError(error: unknown, fallback: string): string {
  if (!(error instanceof Error)) return fallback;
  // apiRequest includes the HTTP status before the server's JSON error.
  try {
    const json = JSON.parse(error.message.slice(error.message.indexOf("{")));
    if (typeof json.message === "string") return json.message.slice(0, 400);
  } catch { /* SDK/network errors are plain text. */ }
  return error.message.slice(0, 400) || fallback;
}

export async function createPayPalOrder(productCode: ProductCode): Promise<PayPalOrder> {
  const product = getEnabledProduct(productCode);
  if (!product) throw new Error("This product is not available for purchase.");
  const response = await apiRequest("POST", "/api/paypal/order", { productCode });
  const order: PayPalOrder = await response.json();
  if (order.productCode !== productCode || order.amount !== product.priceUsd ||
      order.currency !== "USD" || order.variantKey !== "ipuni-paypal" ||
      !order.orderId || !order.orderName || !order.clientKey || !order.customerKey) {
    throw new Error("The payment configuration is unavailable. Please reload to try again.");
  }
  return order;
}

interface Confirmation { success: true; productCode: ProductCode; creditsAdded: number; balance: number }
const confirmations = new Map<string, Promise<Confirmation>>();

// A single request survives StrictMode's effect replay and route remounts.
// Reloading the same URL deliberately retries; the server must be idempotent.
export function confirmPayPalPayment(paymentKey: string, orderId: string, amount: number, productCode: ProductCode) {
  const key = JSON.stringify([paymentKey, orderId, amount, productCode]);
  let request = confirmations.get(key);
  if (!request) {
    request = apiRequest("POST", "/api/paypal/confirm", { paymentKey, orderId, amount, productCode })
      .then(async response => {
        const result = await response.json();
        if (result.success !== true || result.creditsAdded !== 1 || !Number.isFinite(result.balance) ||
            (result.productCode !== undefined && result.productCode !== productCode)) {
          throw new Error(result.message || "We could not verify this payment.");
        }
        window.dispatchEvent(new Event("reading-account-updated"));
        return result as Confirmation;
      });
    confirmations.set(key, request);
  }
  return request;
}
