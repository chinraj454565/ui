import { useCallback, useEffect, useState } from "react";
import { IOrder, OrderStatus } from "@/modules/types/order";
import { IReturnSettings } from "@/modules/types/order";
import dayjs from "dayjs";
import { ReturnEligibility } from "./types";

interface UseReturnEligibilityProps {
  order?: IOrder;
  returnSettings?: IReturnSettings;
}

export const useReturnEligibility = ({
  order,
  returnSettings,
}: UseReturnEligibilityProps) => {
  const [eligibilityError, setEligibilityError] = useState<string | null>(null);

  const checkEligibility = useCallback((): ReturnEligibility => {
    if (!returnSettings?.enabled) {
      return { eligible: false, reason: "Returns are currently disabled" };
    }

    if (!order) {
      return { eligible: false, reason: "Order not found" };
    }

    if (
      order.status !== OrderStatus.COMPLETED &&
      order.status !== OrderStatus.DELIVERED
    ) {
      return {
        eligible: false,
        reason: "Only completed or delivered orders can be returned",
      };
    }

    const referenceDate =
      returnSettings.allowReturnDaysFrom === "delivery_date"
        ? order.deliveredAt
        : order.paidAt || order.createdAt;

    if (!referenceDate) {
      return { eligible: false, reason: "Reference date not available" };
    }

    const daysSinceReference = dayjs().diff(dayjs(referenceDate), "day");
    if (daysSinceReference > returnSettings.allowReturnDays) {
      return {
        eligible: false,
        reason: `Return window has expired. Returns are allowed within ${returnSettings.allowReturnDays} days`,
      };
    }

    return { eligible: true };
  }, [order, returnSettings]);

  useEffect(() => {
    if (order && returnSettings) {
      const eligibility = checkEligibility();
      if (!eligibility.eligible) {
        setEligibilityError(
          eligibility.reason || "Order is not eligible for return",
        );
      } else {
        setEligibilityError(null);
      }
    } else {
      setEligibilityError(null);
    }
  }, [order, returnSettings, checkEligibility]);

  return {
    eligibilityError,
    checkEligibility,
    isEligible: !eligibilityError,
  };
};
