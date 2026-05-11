"use client";
import { useCart } from "@/modules/cart/providers/CartProvider";
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations";
import { useUmami } from "@/modules/common/hooks/use-umami";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextInput } from "@mantine/core";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { applyCouponSchema, ApplyCouponDto } from "../schema/apply-coupon.schema";
import { formatMoney } from "../utils/money";

const DiscountForm = () => {
  const { cart } = useCart();
  const { applyCouponMutation, removeCouponMutation } = useCartMutations(
    cart.cartId,
  );
  const { trackEvent } = useUmami();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ApplyCouponDto>({
    resolver: zodResolver(applyCouponSchema),
  });

  const onSubmit = async (data: ApplyCouponDto) => {
    try {
      await applyCouponMutation.mutateAsync({ code: data.code });
      reset();
      trackEvent("Coupon Applied", {
        coupon_code: data.code,
        cart_id: cart.cartId,
        discount_count: cart.appliedCoupons.length,
        currency: "INR",
      });
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Failed to apply coupon";
      setError("code", { message });
      trackEvent("Coupon Apply Failed", {
        coupon_code: data.code,
        error_message: message,
        cart_id: cart.cartId,
      });
    }
  };

  const handleRemoveCoupon = async (code: string) => {
    try {
      await removeCouponMutation.mutateAsync(code);
      trackEvent("Coupon Removed", {
        coupon_code: code,
        cart_id: cart.cartId,
        currency: "INR",
      });
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to remove coupon");
    }
  };

  return (
    <div className="space-y-2 w-full px-3 pt-2">
      <div className="flex items-center">
        <h2 className="text-sm font-semibold whitespace-nowrap">Coupon code</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
        <TextInput
          {...register("code")}
          placeholder="Coupon code"
          error={errors.code?.message}
          styles={{ input: { backgroundColor: "#F4F4F4" } }}
          className="flex-1"
        />
        <Button
          type="submit"
          loading={applyCouponMutation.isPending}
          disabled={applyCouponMutation.isPending}
        >
          Apply
        </Button>
      </form>

      {cart.appliedCoupons.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">Applied Coupons:</p>
          {cart.appliedCoupons.map((coupon) => {
            const allocated = coupon.allocations.reduce(
              (sum, a) => sum + a.amount,
              0,
            );
            return (
              <div
                key={coupon.code}
                className="flex items-center justify-between bg-gray-50 p-2 rounded"
              >
                <div>
                  <p className="text-sm font-medium">{coupon.code}</p>
                  <p className="text-xs text-gray-500">
                    −{formatMoney(allocated)}
                    {coupon.freeShipping && " · Free shipping"}
                    {coupon.individualUse && " · Single-use only"}
                  </p>
                </div>
                <Button
                  variant="subtle"
                  color="red"
                  size="xs"
                  onClick={() => handleRemoveCoupon(coupon.code)}
                  loading={removeCouponMutation.isPending}
                  disabled={removeCouponMutation.isPending}
                >
                  Remove
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DiscountForm;
