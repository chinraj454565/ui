/**
 * Multi-vendor checkout workaround.
 *
 * Backend constraint: `POST /store/cart/prepare-checkout` rejects carts
 * whose lines span more than one vendor with
 * "Reservation items must belong to a single vendor". To still let users
 * place orders across multiple vendors in a single session, we check out
 * one vendor at a time and stash the other vendors' lines here. After
 * the active vendor's order is placed (cart converts and empties), we
 * re-add the stashed lines so the user can immediately check out the
 * next vendor.
 */

export const RESTORE_LINES_KEY = "cart_restore_lines_v1";

export interface RestoreLine {
  variantId: string;
  quantity: number;
}

export const saveRestoreLines = (lines: RestoreLine[]): void => {
  if (typeof window === "undefined") return;
  if (lines.length === 0) {
    window.localStorage.removeItem(RESTORE_LINES_KEY);
    return;
  }
  window.localStorage.setItem(RESTORE_LINES_KEY, JSON.stringify(lines));
};

export const readRestoreLines = (): RestoreLine[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RESTORE_LINES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is RestoreLine =>
        !!l &&
        typeof (l as RestoreLine).variantId === "string" &&
        typeof (l as RestoreLine).quantity === "number" &&
        (l as RestoreLine).quantity > 0,
    );
  } catch {
    return [];
  }
};

export const clearRestoreLines = (): void => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(RESTORE_LINES_KEY);
};
