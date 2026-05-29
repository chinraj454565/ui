import { api } from "@/api";
import { StorePlatform } from "@/api/clients/PaymentClient";
import {
  EnabledPaymentProvider,
  EnabledPaymentProvidersResponse,
} from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

/**
 * Backwards-compatible payload returned by `usePaymentMethods`.
 *
 * The pre-migration endpoint returned `{ enabled: string[]; primary: string }`
 * and the existing checkout UI (payment-method.tsx) reads it directly.
 * The new contract is per-provider with nested methods, so we adapt the
 * response: flatten enabled providers' codes into `enabled`, surface the
 * first enabled provider as `primary`, and pass through the full
 * `providers[]` for any new caller that wants the richer shape.
 */
export interface UsePaymentMethodsData {
  enabled: string[];
  primary: string;
  providers: EnabledPaymentProvider[];
}

/**
 * The backend may return any of:
 *   { providers: [...] }
 *   { data: [...] }      (envelope already unwrapped to an array)
 *   [...]                (bare array)
 *
 * Provider rows are tolerated with either `provider` / `code` / `name`
 * as the code field, and `enabled === undefined` is treated as `true`
 * (presence implies enabled — the legacy behaviour).
 */
const normaliseProviders = (
  payload: unknown,
): EnabledPaymentProvider[] => {
  const raw: unknown =
    Array.isArray(payload)
      ? payload
      : (payload as { providers?: unknown })?.providers ??
        (payload as { data?: unknown })?.data ??
        [];

  if (!Array.isArray(raw)) return [];

  return raw
    .filter((p): p is Record<string, unknown> => !!p && typeof p === "object")
    .map((p) => {
      const code =
        (p.provider as string | undefined) ??
        (p.code as string | undefined) ??
        (p.name as string | undefined) ??
        (p.id as string | undefined) ??
        "";
      const label =
        (p.label as string | undefined) ??
        (p.displayName as string | undefined) ??
        code;
      const enabled =
        typeof p.enabled === "boolean"
          ? p.enabled
          : typeof p.isEnabled === "boolean"
            ? p.isEnabled
            : true; // presence implies enabled

      const rawMethods: unknown[] = Array.isArray(p.methods)
        ? (p.methods as unknown[])
        : Array.isArray(p.paymentMethods)
          ? (p.paymentMethods as unknown[])
          : [];

      const methods = rawMethods.map((m) => {
        if (typeof m === "string") {
          return { code: m, label: m, enabled: true };
        }
        const mm = m as Record<string, unknown>;
        const mcode =
          (mm.code as string | undefined) ??
          (mm.method as string | undefined) ??
          (mm.id as string | undefined) ??
          (mm.name as string | undefined) ??
          "";
        const mlabel =
          (mm.label as string | undefined) ??
          (mm.displayName as string | undefined) ??
          mcode;
        const menabled =
          typeof mm.enabled === "boolean"
            ? mm.enabled
            : typeof mm.isEnabled === "boolean"
              ? mm.isEnabled
              : true;
        return { code: mcode, label: mlabel, enabled: menabled };
      });

      return { provider: code, label, enabled, methods };
    })
    .filter((p) => p.provider);
};

/**
 * Providers whose own checkout UI owns the method choice, so the
 * storefront surfaces a single provider-level option instead of one row
 * per method. Razorpay's modal lets the user pick UPI/card/netbanking
 * itself — listing those as separate radios here would be wrong (and,
 * since codes like `upi`/`card` have no entry in PAYMENT_METHOD_CONFIGS,
 * they'd be filtered out and the provider would vanish entirely).
 */
const PROVIDER_LEVEL_SELECTION = new Set(["razorpay"]);

/**
 * Flatten the new EnabledPaymentProvidersResponse to the legacy
 * `{ enabled, primary }` shape the checkout UI was built against.
 *
 * Rules:
 * - SDK providers in PROVIDER_LEVEL_SELECTION collapse to a single
 *   provider-code option (their gateway modal picks the method).
 * - Otherwise, emit each enabled method code (`cod`, `bank-transfer`,
 *   ...) — these are the user-facing options.
 * - If a provider has no nested methods, fall back to the provider code
 *   itself (covers single-method providers like the old `phonepe`/
 *   `ccavenue` shape).
 * - `primary` is the first emitted code, so auto-selecting it actually
 *   picks something the Radio.Group can render.
 */
const toLegacyShape = (
  payload: EnabledPaymentProvidersResponse | unknown | null | undefined,
): UsePaymentMethodsData => {
  const providers = normaliseProviders(payload);
  const enabledProviders = providers.filter((p) => p.enabled);

  const flat: string[] = [];
  for (const p of enabledProviders) {
    if (PROVIDER_LEVEL_SELECTION.has(p.provider.toLowerCase())) {
      flat.push(p.provider);
      continue;
    }
    const enabledMethods = (p.methods ?? []).filter(
      (m) => m.enabled && m.code,
    );
    if (enabledMethods.length > 0) {
      for (const m of enabledMethods) flat.push(m.code);
    } else if (p.provider) {
      flat.push(p.provider);
    }
  }
  const enabled = Array.from(new Set(flat));
  const primary = enabled[0] ?? "";

  return { enabled, primary, providers };
};

/**
 * GET /store/checkout/payment-providers
 *
 * Returns the enabled providers + methods for the caller's platform.
 * `platform` is passed lowercase to keep the legacy callsites unchanged;
 * we uppercase it here because the new API's `x-platform` header is
 * documented as `WEB`/`APP`.
 *
 * The hook returns the adapted legacy shape inside the standard API
 * envelope so existing consumers can keep reading `data.data.enabled` /
 * `data.data.primary` without changes.
 */
export const usePaymentMethods = (platform: "web" | "app" = "web") => {
  const normalized = platform.toUpperCase() as StorePlatform;

  return useQuery({
    queryKey: ["payment-methods", normalized],
    queryFn: async () => {
      const response = await api.payment.getPaymentProviders(normalized);
      const envelope = response.data;
      return {
        ...envelope,
        data: toLegacyShape(envelope.data),
      };
    },
    refetchOnMount: true,
  });
};
