import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import {
  ReturnEligibilityResponse,
  ReturnEligibilityVendor,
} from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

/**
 * GET /store/orders/:id/returns/eligibility
 *
 * Per-sub-order eligibility. The pre-migration hook did client-side date
 * math against the global "return window" setting; that's no longer how
 * the contract works — eligibility, the return window, and the allowed
 * reason codes are vendor-specific and computed server-side.
 *
 * Convenience selectors:
 *   - `vendors`            — raw per-sub-order rows (one entry per
 *                            `orderVendorId`)
 *   - `anyReturnable`      — true if at least one sub-order is currently
 *                            returnable
 *   - `findVendor(id)`     — eligibility for a specific sub-order
 *   - `firstIneligible`    — first non-returnable row (or undefined)
 *   - `firstIneligibleReason` — its stable reason code, surfaced to the
 *                            UI as the "why is the return button greyed
 *                            out" message
 */
export const useReturnEligibility = (
  orderId: string | undefined,
  options: { enabled?: boolean } = {},
) => {
  const enabled = (options.enabled ?? true) && !!orderId;

  const query = useQuery({
    queryKey: ["return-eligibility", orderId],
    queryFn: async () => {
      const response = await returnOrderClient.getEligibility(orderId as string);
      return response.data.data as ReturnEligibilityResponse;
    },
    enabled,
  });

  const vendors: ReturnEligibilityVendor[] = query.data?.vendors ?? [];
  const anyReturnable = vendors.some((v) => v.returnable);
  const firstIneligible = vendors.find((v) => !v.returnable);

  const findVendor = useMemo(
    () => (orderVendorId: string) =>
      vendors.find((v) => v.orderVendorId === orderVendorId),
    [vendors],
  );

  return {
    ...query,
    vendors,
    anyReturnable,
    findVendor,
    firstIneligible,
    firstIneligibleReason: firstIneligible?.reason ?? null,
  };
};

/* -------------------------------------------------------------- *
 * Legacy implementation (pre-migration).                          *
 *                                                                 *
 * The old hook compared `dayjs().diff(referenceDate)` against a    *
 * global `IReturnSettings.allowReturnDays`. With the new contract  *
 * the server already knows window expiry + eligible reasons       *
 * per-vendor, so the client doesn't reproduce that math. Kept     *
 * commented as a migration aid.                                   *
 * -------------------------------------------------------------- */

// import { IOrder, IReturnSettings, OrderStatus } from "@/modules/types/order";
// import dayjs from "dayjs";
//
// interface UseReturnEligibilityPropsLegacy {
//   order?: IOrder;
//   returnSettings?: IReturnSettings;
// }
//
// export const useReturnEligibilityLegacy = ({
//   order,
//   returnSettings,
// }: UseReturnEligibilityPropsLegacy) => {
//   /* client-side date math against returnSettings.allowReturnDays */
// };
