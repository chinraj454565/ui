/**
 * Razorpay Checkout SDK glue.
 *
 * The storefront never holds a Razorpay key of its own — the public
 * `key` and the Razorpay `order_id` arrive on the order's
 * `pendingClientAction.payload` (see OrderPendingClientAction). This
 * module loads the hosted checkout script on demand and opens the modal
 * with whatever the backend handed us, only overriding the `handler` /
 * dismiss callbacks so the caller can verify the payment server-side.
 */

const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

/** The three fields Razorpay passes to the success `handler`. */
export interface RazorpayHandlerResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (response: unknown) => void) => void;
}

type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

let scriptPromise: Promise<boolean> | null = null;

/**
 * Inject the hosted checkout script once and resolve when it is ready.
 * Repeated calls share the same in-flight/settled promise. Resolves
 * `false` (rather than rejecting) when the script cannot be loaded so
 * callers can show a friendly message.
 */
export function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<boolean>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_SCRIPT_SRC}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => {
        scriptPromise = null;
        resolve(false);
      });
      if (window.Razorpay) resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      scriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

/** Prefill the checkout form so the customer doesn't retype contact info. */
export interface RazorpayPrefill {
  name?: string;
  email?: string;
  contact?: string;
}

export interface OpenRazorpayArgs {
  /** `order.pendingClientAction.payload` — the Razorpay bootstrap data. */
  payload: Record<string, unknown>;
  prefill?: RazorpayPrefill;
  onSuccess: (response: RazorpayHandlerResponse) => void;
  /** User closed the modal without completing payment. */
  onDismiss?: () => void;
  /** Razorpay reported `payment.failed`. */
  onFailure?: (error: unknown) => void;
}

/**
 * Thrown when the backend payload is missing the fields the SDK needs
 * (public key or Razorpay order id), so the caller can surface a clear
 * error instead of opening a broken modal.
 */
export class RazorpayPayloadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RazorpayPayloadError";
  }
}

const firstString = (
  source: Record<string, unknown>,
  keys: string[],
): string | undefined => {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.length > 0) return value;
  }
  return undefined;
};

/**
 * Open the Razorpay modal for an order's pending payload.
 *
 * The backend payload is treated as already Razorpay-shaped (its keys
 * are spread through verbatim), but the two load-bearing fields — the
 * public key and the Razorpay order id — are normalised across the
 * common naming conventions in case the backend uses camelCase.
 *
 * Must run in the browser after {@link loadRazorpayScript} has resolved.
 */
export function openRazorpayCheckout({
  payload,
  prefill,
  onSuccess,
  onDismiss,
  onFailure,
}: OpenRazorpayArgs): void {
  if (typeof window === "undefined" || !window.Razorpay) {
    throw new RazorpayPayloadError("Razorpay checkout is not available.");
  }

  const key = firstString(payload, ["key", "keyId", "key_id"]);
  const orderId = firstString(payload, [
    "order_id",
    "orderId",
    "razorpayOrderId",
    "razorpay_order_id",
  ]);

  if (!key || !orderId) {
    throw new RazorpayPayloadError(
      "Payment could not be started: the gateway did not return a key or order id.",
    );
  }

  const payloadPrefill = (payload.prefill as RazorpayPrefill | undefined) ?? {};

  const options: Record<string, unknown> = {
    ...payload,
    key,
    order_id: orderId,
    prefill: {
      ...payloadPrefill,
      ...(prefill?.name ? { name: prefill.name } : {}),
      ...(prefill?.email ? { email: prefill.email } : {}),
      ...(prefill?.contact ? { contact: prefill.contact } : {}),
    },
    handler: (response: RazorpayHandlerResponse) => onSuccess(response),
    modal: {
      ...((payload.modal as Record<string, unknown> | undefined) ?? {}),
      ondismiss: () => onDismiss?.(),
    },
  };

  const instance = new window.Razorpay(options);
  if (onFailure) {
    instance.on("payment.failed", (response) => onFailure(response));
  }
  instance.open();
}
