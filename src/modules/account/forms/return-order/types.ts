export interface ReturnFormData {
  orderId: string;
  reason: string;
  reasonCategory?: string;
  comments?: string;
  items: {
    orderItemId: string;
    quantity: number;
    reason?: string;
  }[];
  attachments?: string[];
}

export interface ReturnEligibility {
  eligible: boolean;
  reason?: string;
}
