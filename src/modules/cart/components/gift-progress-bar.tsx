"use client";

/**
 * @deprecated The legacy /progress endpoint no longer exists. Free-gift state
 * is now expressed via `cart.pendingGifts` and GIFT-typed lines in
 * `cart.bags[].lines`. Render <PendingGiftPicker /> instead. This component
 * is a no-op kept for legacy imports.
 */
const GiftProgressBar = () => {
  return null;
};

export default GiftProgressBar;
