export interface ReturnFormData {
  /** Sub-order (order_vendor) the return is opened against. */
  orderVendorId: string;
  /** One of the vendor's `eligibleReasons`. */
  reasonCode: string;
  /** Free-text notes (maps to the API's `reasonNotes`). */
  reasonNotes?: string;
  /** Lines being returned — keyed by order line id. */
  items: { orderLineId: string; quantity: number }[];
  /** Storage keys from POST /store/returns/photos (presigned upload). */
  photoKeys: string[];
  // Retained so the (not-yet-rewired) attachments uploader keeps
  // compiling. Photo upload should move to `usePresignReturnPhoto`
  // (presign -> S3 PUT -> storageKey -> photoKeys) as a follow-up.
  invoiceImages?: string[];
  productImages?: string[];
}

export interface ReturnEligibility {
  eligible: boolean;
  reason?: string;
}
